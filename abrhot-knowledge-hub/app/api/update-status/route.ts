import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

interface UpdateRequest {
  type: 'article' | 'lesson';
  id: string;
  status: 'approved' | 'published' | 'rejected';
}

export async function POST(request: NextRequest) {
  try {
    const { type, id, status }: UpdateRequest = await request.json();

    if (!type || !id || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const filePath = type === 'article' 
      ? path.join(process.cwd(), 'lib/data/articles.ts')
      : path.join(process.cwd(), 'lib/data/lessons.ts');

    let fileContent = await fs.readFile(filePath, 'utf-8');

    // Find and update the status for the specific item
    // Match pattern: id: 'xxx', ... status: 'yyy',
    const idPattern = new RegExp(`(id: '${id}',[\\s\\S]*?status: )'[^']*'`, 'g');
    
    if (!idPattern.test(fileContent)) {
      return NextResponse.json(
        { error: `${type} with id ${id} not found` },
        { status: 404 }
      );
    }

    // Reset regex lastIndex
    const updatedContent = fileContent.replace(
      new RegExp(`(id: '${id}',[\\s\\S]*?status: )'[^']*'`),
      `$1'${status}'`
    );

    await fs.writeFile(filePath, updatedContent, 'utf-8');

    console.log(`${type} ${id} status updated to:`, status);

    return NextResponse.json({ success: true, id, status });
  } catch (error) {
    console.error('Error updating status:', error);
    return NextResponse.json(
      { error: 'Failed to update status', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
