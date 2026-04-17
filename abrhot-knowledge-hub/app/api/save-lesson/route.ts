import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const lesson = await request.json();

    // Read current lessons file
    const lessonsPath = path.join(process.cwd(), 'lib/data/lessons.ts');
    let fileContent = await fs.readFile(lessonsPath, 'utf-8');

    // Find the lessons array
    const arrayMatch = fileContent.match(/export const lessons: Lesson\[\] = \[([\s\S]*?)\];/);
    if (!arrayMatch) {
      throw new Error('Could not find lessons array in file');
    }

    // Generate new lesson object string
    const aiStructuredStr = lesson.aiStructured 
      ? `
        aiStructured: {
            cause: '${lesson.aiStructured.cause.replace(/'/g, "\\'")}',
            bestPractice: '${lesson.aiStructured.bestPractice.replace(/'/g, "\\'")}',
        },`
      : '';

    const preventionStr = lesson.prevention 
      ? `prevention: '${lesson.prevention.replace(/'/g, "\\'")}',`
      : '';

    const newLesson = `
    {
        id: '${lesson.id}',
        title: '${lesson.title.replace(/'/g, "\\'")}',
        problem: '${lesson.problem.replace(/'/g, "\\'")}',
        solution: '${lesson.solution.replace(/'/g, "\\'")}',
        recommendation: '${lesson.recommendation.replace(/'/g, "\\'")}',
        ${preventionStr}
        author: '${lesson.author}',
        authorId: '${lesson.authorId}',
        department: '${lesson.department}',
        date: '${lesson.date}',
        status: '${lesson.status}',
        source: '${lesson.source}',${aiStructuredStr}${lesson.linkedArticles && lesson.linkedArticles.length > 0 ? `
        linkedArticles: [${lesson.linkedArticles.map((a: string) => `'${a}'`).join(', ')}],` : ''}
    },`;

    // Insert new lesson at the end of the array (before the closing bracket)
    const existingLessons = arrayMatch[1];
    const updatedLessons = existingLessons + newLesson;
    
    fileContent = fileContent.replace(
      /export const lessons: Lesson\[\] = \[([\s\S]*?)\];/,
      `export const lessons: Lesson[] = [${updatedLessons}];`
    );

    // Write back to file
    await fs.writeFile(lessonsPath, fileContent, 'utf-8');

    console.log('Lesson saved to file:', lesson.id);

    return NextResponse.json({ success: true, id: lesson.id });
  } catch (error) {
    console.error('Error saving lesson:', error);
    return NextResponse.json(
      { error: 'Failed to save lesson', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
