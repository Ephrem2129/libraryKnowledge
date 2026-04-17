import { NextRequest, NextResponse } from 'next/server';

interface StructureRequest {
  title: string;
  problem: string;
  solution: string;
  recommendation: string;
  prevention?: string;
  // For finding related content
  allArticles?: Array<{ id: string; title: string; category: string; tags: string[]; content: string }>;
  allLessons?: Array<{ id: string; title: string; problem: string; department: string }>;
}

export async function POST(request: NextRequest) {
  try {
    const body: StructureRequest = await request.json();
    const { title, problem, solution, recommendation, prevention, allArticles, allLessons } = body;

    if (!title || !problem || !solution || !recommendation) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get API key from environment
    const apiKey = process.env.GROQ_API_KEY?.trim();
    if (!apiKey) {
      console.error('GROQ_API_KEY not configured');
      return NextResponse.json(
        { error: 'AI service not configured' },
        { status: 500 }
      );
    }

    console.log('AI Lesson Structuring request for:', title);

    // Build prompt for AI with related content suggestions
    const systemPrompt = `You are an AI assistant that analyzes lessons learned and extracts structured insights. Your task is to:
1. Identify the root cause of the problem
2. Extract the best practice or principle that can be applied to similar situations
3. Suggest related articles and lessons that are relevant to this lesson

Be concise, actionable, and focus on transferable knowledge.`;

    const articlesContext = allArticles && allArticles.length > 0
      ? `\n\nAvailable Articles to Link:
${allArticles.map((a, i) => `[${i}] ID: ${a.id}
Title: ${a.title}
Category: ${a.category}
Tags: ${a.tags.join(', ')}
Content Preview: ${a.content.substring(0, 200)}...
---`).join('\n')}`
      : '';

    const lessonsContext = allLessons && allLessons.length > 0
      ? `\n\nAvailable Lessons to Link:
${allLessons.map((l, i) => `[${i}] ID: ${l.id}
Title: ${l.title}
Department: ${l.department}
Problem: ${l.problem.substring(0, 150)}...
---`).join('\n')}`
      : '';

    const userPrompt = `Analyze this lesson learned and extract structured insights:

Title: ${title}

Problem: ${problem}

Solution: ${solution}

Recommendation: ${recommendation}

${prevention ? `Prevention: ${prevention}` : ''}${articlesContext}${lessonsContext}

Respond in JSON format:
{
  "cause": "A concise statement of the root cause (1-2 sentences)",
  "bestPractice": "A clear, actionable best practice that can be applied to similar situations (2-3 sentences)",
  "linkedArticles": ["article_id1", "article_id2"],
  "linkedLessons": ["lesson_id1", "lesson_id2"]
}

Rules:
- Focus on the underlying cause, not just symptoms
- Make the best practice transferable to similar situations
- Be specific and actionable
- Keep it concise
- For linkedArticles: Only include article IDs that are directly relevant to this lesson (max 3)
- For linkedLessons: Only include lesson IDs that deal with similar problems or solutions (max 3)
- If no relevant articles/lessons exist, return empty arrays
- Be selective - only link truly relevant content`;

    // Call Groq API
    console.log('Calling Groq API for lesson structuring...');
    const aiResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.3,
        response_format: { type: 'json_object' },
      }),
    });

    console.log('Groq response status:', aiResponse.status);

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error('Groq API error:', errorText);
      return NextResponse.json(
        { error: 'AI service error', details: errorText },
        { status: 500 }
      );
    }

    const aiData = await aiResponse.json();
    const result = JSON.parse(aiData.choices[0].message.content);
    
    console.log('AI Structuring result:', {
      hasStructure: !!result.cause,
      linkedArticles: result.linkedArticles?.length || 0,
      linkedLessons: result.linkedLessons?.length || 0,
    });

    return NextResponse.json({
      aiStructured: {
        cause: result.cause,
        bestPractice: result.bestPractice,
      },
      linkedArticles: result.linkedArticles || [],
      linkedLessons: result.linkedLessons || [],
    });
  } catch (error) {
    console.error('AI structuring error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal server error', details: errorMessage },
      { status: 500 }
    );
  }
}
