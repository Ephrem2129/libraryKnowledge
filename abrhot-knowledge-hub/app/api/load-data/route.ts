import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    // Read all data files
    const articlesPath = path.join(process.cwd(), 'lib/data/articles.ts');
    const lessonsPath = path.join(process.cwd(), 'lib/data/lessons.ts');
    const staffPath = path.join(process.cwd(), 'lib/data/staff.ts');

    const articlesContent = await fs.readFile(articlesPath, 'utf-8');
    const lessonsContent = await fs.readFile(lessonsPath, 'utf-8');
    const staffContent = await fs.readFile(staffPath, 'utf-8');

    // Extract arrays using regex
    const articlesMatch = articlesContent.match(/export const articles: Article\[\] = (\[[\s\S]*?\]);/);
    const lessonsMatch = lessonsContent.match(/export const lessons: Lesson\[\] = (\[[\s\S]*?\]);/);
    const staffMatch = staffContent.match(/export const staff: StaffMember\[\] = (\[[\s\S]*?\]);/);

    if (!articlesMatch || !lessonsMatch || !staffMatch) {
      throw new Error('Could not parse data files');
    }

    // Use eval to parse the arrays (safe since we control the files)
    // Note: In production, consider using a proper parser
    const articles = eval(articlesMatch[1]);
    const lessons = eval(lessonsMatch[1]);
    const staff = eval(staffMatch[1]);

    return NextResponse.json({
      articles,
      lessons,
      staff,
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('Error loading data:', error);
    return NextResponse.json(
      { error: 'Failed to load data', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
