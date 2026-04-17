import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

interface DeleteRequest {
  type: 'article' | 'lesson';
  id: string;
}

export async function POST(request: NextRequest) {
  try {
    const { type, id }: DeleteRequest = await request.json();

    if (!type || !id) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const filePath = type === 'article' 
      ? path.join(process.cwd(), 'lib/data/articles.ts')
      : path.join(process.cwd(), 'lib/data/lessons.ts');

    let fileContent = await fs.readFile(filePath, 'utf-8');

    // Find and remove the item
    // Match the entire object from { id: 'xxx', ... },
    const itemPattern = new RegExp(`\\s*\\{[\\s\\S]*?id: '${id}',[\\s\\S]*?\\},`, 'g');
    
    if (!itemPattern.test(fileContent)) {
      return NextResponse.json(
        { error: `${type} with id ${id} not found` },
        { status: 404 }
      );
    }

    // Remove the item
    const updatedContent = fileContent.replace(
      new RegExp(`\\s*\\{[\\s\\S]*?id: '${id}',[\\s\\S]*?\\},`),
      ''
    );

    await fs.writeFile(filePath, updatedContent, 'utf-8');

    console.log(`${type} ${id} deleted from file`);

    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('Error deleting item:', error);
    return NextResponse.json(
      { error: 'Failed to delete item', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
