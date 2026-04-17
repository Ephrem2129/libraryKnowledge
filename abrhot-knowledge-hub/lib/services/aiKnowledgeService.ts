import { Article } from '../data/articles';
import { StaffMember } from '../data/staff';

export interface AISearchResult {
  articles: (Article & { relevanceScore: number; matchReason: string })[];
  suggestedExperts: (StaffMember & { matchScore: number; matchReason: string })[];
  hasDirectAnswer: boolean;
  aiSummary: string;
}

interface AIRankingResponse {
  rankedArticles: Array<{
    id: string;
    relevanceScore: number;
    matchReason: string;
  }>;
  suggestedExperts: Array<{
    id: string;
    matchScore: number;
    matchReason: string;
  }>;
  hasDirectAnswer: boolean;
  summary: string;
}

/**
 * AI-powered knowledge search service using Groq API
 * Searches existing articles and suggests experts when no answer is found
 */
export class AIKnowledgeService {
  private static readonly API_ENDPOINT = '/api/ai-search-groq'; // Using Groq (FREE)

  /**
   * Search knowledge repository with real AI-powered matching
   */
  static async searchKnowledge(
    query: string,
    articles: Article[],
    experts: StaffMember[]
  ): Promise<AISearchResult> {
    try {
      // Call AI API for intelligent ranking and expert suggestion
      const aiResponse = await this.callAIForRanking(query, articles, experts);

      // Map AI response to articles and experts
      const rankedArticles = aiResponse.rankedArticles
        .map(ranked => {
          const article = articles.find(a => a.id === ranked.id);
          if (!article) return null;
          return {
            ...article,
            relevanceScore: ranked.relevanceScore,
            matchReason: ranked.matchReason,
          };
        })
        .filter((a): a is Article & { relevanceScore: number; matchReason: string } => a !== null);

      const suggestedExperts = aiResponse.suggestedExperts
        .map(suggested => {
          const expert = experts.find(e => e.id === suggested.id);
          if (!expert) return null;
          return {
            ...expert,
            matchScore: suggested.matchScore,
            matchReason: suggested.matchReason,
          };
        })
        .filter((e): e is StaffMember & { matchScore: number; matchReason: string } => e !== null);

      return {
        articles: rankedArticles,
        suggestedExperts,
        hasDirectAnswer: aiResponse.hasDirectAnswer,
        aiSummary: aiResponse.summary,
      };
    } catch (error) {
      console.error('AI search failed, falling back to basic search:', error);
      // Fallback to basic search if AI fails
      return this.fallbackSearch(query, articles, experts);
    }
  }

  /**
   * Call AI API to rank articles and suggest experts
   */
  private static async callAIForRanking(
    query: string,
    articles: Article[],
    experts: StaffMember[]
  ): Promise<AIRankingResponse> {
    try {
      const response = await fetch(this.API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          articles: articles
            .filter(a => a.status === 'approved' || a.status === 'published')
            .map(a => ({
              id: a.id,
              title: a.title,
              titleAm: a.titleAm,
              category: a.category,
              department: a.department,
              content: a.content.substring(0, 500), // Send preview only
              tags: a.tags,
            })),
          experts: experts
            .filter(e => e.role !== 'external')
            .map(e => ({
              id: e.id,
              name: e.name,
              nameAm: e.nameAm,
              department: e.department,
              title: e.title,
              expertise: e.expertise,
              bio: e.bio,
            })),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        console.error('AI API error response:', errorData);
        throw new Error(`AI API failed: ${response.statusText} - ${JSON.stringify(errorData)}`);
      }

      return response.json();
    } catch (error) {
      console.error('AI API call failed:', error);
      throw error;
    }
  }

  /**
   * Fallback to basic keyword search if AI fails
   */
  private static fallbackSearch(
    query: string,
    articles: Article[],
    experts: StaffMember[]
  ): AISearchResult {
    const normalizedQuery = query.toLowerCase().trim();
    const queryWords = normalizedQuery.split(/\s+/);

    // Basic keyword matching for articles
    const matchedArticles = articles
      .filter(a => a.status === 'approved' || a.status === 'published')
      .map(article => {
        let score = 0;
        const reasons: string[] = [];

        const titleLower = article.title.toLowerCase();
        const contentLower = article.content.toLowerCase();

        if (titleLower.includes(normalizedQuery)) {
          score += 0.5;
          reasons.push('Title match');
        }
        if (contentLower.includes(normalizedQuery)) {
          score += 0.3;
          reasons.push('Content match');
        }

        const titleWords = queryWords.filter(w => titleLower.includes(w));
        if (titleWords.length > 0) {
          score += 0.2 * (titleWords.length / queryWords.length);
          reasons.push('Keyword match');
        }

        return {
          ...article,
          relevanceScore: score,
          matchReason: reasons.join('; ') || 'Basic match',
        };
      })
      .filter(a => a.relevanceScore > 0.1)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 5);

    const hasDirectAnswer = matchedArticles.length > 0 && matchedArticles[0].relevanceScore > 0.5;

    // Basic expert matching
    const suggestedExperts = !hasDirectAnswer
      ? experts
          .filter(e => e.role !== 'external')
          .map(expert => {
            let score = 0;
            const matchingExpertise = expert.expertise.filter(exp =>
              queryWords.some(w => exp.toLowerCase().includes(w))
            );
            if (matchingExpertise.length > 0) {
              score = 0.7;
            }
            return {
              ...expert,
              matchScore: score,
              matchReason: matchingExpertise.length > 0
                ? `Expertise: ${matchingExpertise.join(', ')}`
                : 'General knowledge',
            };
          })
          .filter(e => e.matchScore > 0)
          .sort((a, b) => b.matchScore - a.matchScore)
          .slice(0, 3)
      : [];

    return {
      articles: matchedArticles,
      suggestedExperts,
      hasDirectAnswer,
      aiSummary: hasDirectAnswer
        ? `Found ${matchedArticles.length} relevant article(s) (basic search).`
        : suggestedExperts.length > 0
        ? `No direct answer found. Suggested experts: ${suggestedExperts.map(e => e.name).join(', ')}.`
        : 'No results found.',
    };
  }
}
