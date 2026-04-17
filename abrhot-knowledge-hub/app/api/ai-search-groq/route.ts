import { NextRequest, NextResponse } from 'next/server';

interface ArticlePreview {
  id: string;
  title: string;
  titleAm: string;
  category: string;
  department: string;
  content: string;
  tags: string[];
}

interface ExpertPreview {
  id: string;
  name: string;
  nameAm: string;
  department: string;
  title: string;
  expertise: string[];
  bio: string;
}

interface SearchRequest {
  query: string;
  articles: ArticlePreview[];
  experts: ExpertPreview[];
}

export async function POST(request: NextRequest) {
  try {
    const body: SearchRequest = await request.json();
    const { query, articles, experts } = body;

    console.log('AI Search (Groq) request:', { 
      query, 
      articlesCount: articles?.length, 
      expertsCount: experts?.length 
    });

    if (!query || !articles || !experts) {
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
    
    console.log('API Key configured:', apiKey.substring(0, 20) + '...');

    // Build prompt for AI
    const systemPrompt = `You are an AI assistant for Abrehot Library's knowledge management system. Your task is to:
1. Analyze the user's question
2. Rank articles by relevance (0.0 to 1.0 score)
3. If no highly relevant articles exist (score < 0.6), suggest experts who can help
4. Provide a natural language summary

Be precise and honest. Don't hallucinate - only rank articles that genuinely match the query.`;

    const userPrompt = `User Question: "${query}"

Available Articles:
${articles.map((a, i) => `[${i}] ID: ${a.id}
Title: ${a.title}
Category: ${a.category}
Department: ${a.department}
Tags: ${a.tags.join(', ')}
Content Preview: ${a.content}
---`).join('\n')}

Available Experts:
${experts.map((e, i) => `[${i}] ID: ${e.id}
Name: ${e.name}
Title: ${e.title}
Department: ${e.department}
Expertise: ${e.expertise.join(', ')}
Bio: ${e.bio}
---`).join('\n')}

Respond in JSON format:
{
  "rankedArticles": [
    {"id": "article_id", "relevanceScore": 0.95, "matchReason": "Direct answer to user registration process"}
  ],
  "suggestedExperts": [
    {"id": "expert_id", "matchScore": 0.85, "matchReason": "Expert in user registration with 12 years experience"}
  ],
  "hasDirectAnswer": true,
  "summary": "Natural language explanation of findings"
}

Rules:
- Only include articles with relevanceScore > 0.3
- Rank top 5 articles maximum
- If best article score < 0.6, set hasDirectAnswer=false and suggest 2-3 experts
- If hasDirectAnswer=true, suggestedExperts should be empty
- Be honest about relevance - don't inflate scores`;

    // Call Groq API
    console.log('Calling Groq API...');
    const aiResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // Fast and powerful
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
      console.error('Groq API error:', {
        status: aiResponse.status,
        statusText: aiResponse.statusText,
        error: errorText
      });
      return NextResponse.json(
        { error: 'AI service error', details: errorText },
        { status: 500 }
      );
    }

    const aiData = await aiResponse.json();
    console.log('Groq response received');
    
    const result = JSON.parse(aiData.choices[0].message.content);
    console.log('AI Search result:', {
      articlesFound: result.rankedArticles?.length,
      expertsFound: result.suggestedExperts?.length,
      hasDirectAnswer: result.hasDirectAnswer
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error('AI search error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal server error', details: errorMessage },
      { status: 500 }
    );
  }
}
