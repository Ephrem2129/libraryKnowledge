import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const article = await request.json();

    // Read current articles file
    const articlesPath = path.join(process.cwd(), 'lib/data/articles.ts');
    let fileContent = await fs.readFile(articlesPath, 'utf-8');

    // Find the articles array
    const arrayMatch = fileContent.match(/export const articles: Article\[\] = \[([\s\S]*?)\];/);
    if (!arrayMatch) {
      throw new Error('Could not find articles array in file');
    }

    // Generate new article object string
    const newArticle = `
    {
        id: '${article.id}',
        title: '${article.title.replace(/'/g, "\\'")}',
        titleAm: '${article.titleAm.replace(/'/g, "\\'")}',
        category: '${article.category}',
        department: '${article.department}',
        content: \`${article.content.replace(/`/g, '\\`')}\`,
        author: '${article.author}',
        authorId: '${article.authorId}',
        date: '${article.date}',
        tags: [${article.tags.map((t: string) => `'${t}'`).join(', ')}],
        status: '${article.status}',
        source: '${article.source}',
        views: ${article.views || 0},
        rating: ${article.rating || 0},${article.linkedLessons && article.linkedLessons.length > 0 ? `
        linkedLessons: [${article.linkedLessons.map((l: string) => `'${l}'`).join(', ')}],` : ''}
    },`;

    // Insert new article at the end of the array (before the closing bracket)
    const existingArticles = arrayMatch[1];
    const updatedArticles = existingArticles + newArticle;
    
    fileContent = fileContent.replace(
      /export const articles: Article\[\] = \[([\s\S]*?)\];/,
      `export const articles: Article[] = [${updatedArticles}];`
    );

    // Write back to file
    await fs.writeFile(articlesPath, fileContent, 'utf-8');

    console.log('Article saved to file:', article.id);

    return NextResponse.json({ success: true, id: article.id });
  } catch (error) {
    console.error('Error saving article:', error);
    return NextResponse.json(
      { error: 'Failed to save article', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
