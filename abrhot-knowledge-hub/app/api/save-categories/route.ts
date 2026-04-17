import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const { categories }: { categories: string[] } = await request.json();

    if (!categories || !Array.isArray(categories)) {
      return NextResponse.json(
        { error: 'Invalid categories data' },
        { status: 400 }
      );
    }

    const articlesPath = path.join(process.cwd(), 'lib/data/articles.ts');
    let fileContent = await fs.readFile(articlesPath, 'utf-8');

    // Update the categories array
    const categoriesStr = categories.map(c => `    '${c.replace(/'/g, "\\'")}',`).join('\n');
    
    fileContent = fileContent.replace(
      /export const categories = \[[^\]]*\];/,
      `export const categories = [\n${categoriesStr}\n];`
    );

    await fs.writeFile(articlesPath, fileContent, 'utf-8');

    console.log('Categories saved:', categories.length);

    return NextResponse.json({ success: true, count: categories.length });
  } catch (error) {
    console.error('Error saving categories:', error);
    return NextResponse.json(
      { error: 'Failed to save categories', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
