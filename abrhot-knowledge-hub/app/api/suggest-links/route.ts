import { NextRequest, NextResponse } from 'next/server';

interface SuggestRequest {
  type: 'article' | 'lesson';
  title: string;
  content: string;
  category?: string;
  tags?: string[];
  department?: string;
  // For finding related content
  allArticles?: Array<{ id: string; title: string; category: string; tags: string[]; content: string }>;
  allLessons?: Array<{ id: string; title: string; problem: string; solution: string; department: string }>;
}

export async function POST(request: NextRequest) {
  try {
    const body: SuggestRequest = await request.json();
    const { type, title, content, category, tags, department, allArticles, allLessons } = body;

    if (!type || !title || !content) {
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

    console.log(`AI Link Suggestion for ${type}:`, title);

    // Build prompt for AI
    const systemPrompt = `You are an AI assistant that analyzes knowledge articles and lessons to find relevant connections. Your task is to:
1. Identify related articles that cover similar topics or provide complementary information
2. Identify related lessons learned that demonstrate practical applications or related challenges
3. Only suggest truly relevant connections - quality over quantity

Be selective and only link content that adds real value.`;

    const articlesContext = allArticles && allArticles.length > 0
      ? `\n\nAvailable Articles:
${allArticles.map((a, i) => `[${i}] ID: ${a.id}
Title: ${a.title}
Category: ${a.category}
Tags: ${a.tags.join(', ')}
Content Preview: ${a.content.substring(0, 250)}...
---`).join('\n')}`
      : '';

    const lessonsContext = allLessons && allLessons.length > 0
      ? `\n\nAvailable Lessons:
${allLessons.map((l, i) => `[${i}] ID: ${l.id}
Title: ${l.title}
Department: ${l.department}
Problem: ${l.problem.substring(0, 200)}...
Solution: ${l.solution.substring(0, 200)}...
---`).join('\n')}`
      : '';

    const userPrompt = type === 'article'
      ? `Analyze this new article and suggest related content:

Title: ${title}
Category: ${category || 'N/A'}
Tags: ${tags?.join(', ') || 'N/A'}
Content: ${content.substring(0, 500)}...${articlesContext}${lessonsContext}

Respond in JSON format:
{
  "linkedArticles": ["article_id1", "article_id2"],
  "linkedLessons": ["lesson_id1", "lesson_id2"],
  "reasoning": "Brief explanation of why these connections are relevant"
}

Rules:
- Only include IDs of truly relevant content (max 3 articles, max 3 lessons)
- For articles: Look for similar topics, complementary information, or related procedures
- For lessons: Look for practical examples that demonstrate this article's concepts
- If no relevant content exists, return empty arrays
- Be selective - quality over quantity`
      : `Analyze this new lesson and suggest related content:

Title: ${title}
Department: ${department || 'N/A'}
Content: ${content.substring(0, 500)}...${articlesContext}${lessonsContext}

Respond in JSON format:
{
  "linkedArticles": ["article_id1", "article_id2"],
  "linkedLessons": ["lesson_id1", "lesson_id2"],
  "reasoning": "Brief explanation of why these connections are relevant"
}

Rules:
- Only include IDs of truly relevant content (max 3 articles, max 3 lessons)
- For articles: Look for procedures or policies related to this lesson's topic
- For lessons: Look for similar problems, solutions, or departments
- If no relevant content exists, return empty arrays
- Be selective - quality over quantity`;

    // Call Groq API
    console.log('Calling Groq API for link suggestions...');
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
    
    console.log('AI Link Suggestions:', {
      linkedArticles: result.linkedArticles?.length || 0,
      linkedLessons: result.linkedLessons?.length || 0,
      reasoning: result.reasoning,
    });

    return NextResponse.json({
      linkedArticles: result.linkedArticles || [],
      linkedLessons: result.linkedLessons || [],
      reasoning: result.reasoning || 'AI analyzed the content and found these connections',
    });
  } catch (error) {
    console.error('AI link suggestion error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal server error', details: errorMessage },
      { status: 500 }
    );
  }
}
