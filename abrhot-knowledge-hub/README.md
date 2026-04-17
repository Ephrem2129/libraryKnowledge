# Abrehot Knowledge Hub

A Next.js-based knowledge management system for Abrehot Library with **AI-powered features**.

## 🤖 AI Features

This system uses **Groq API (FREE)** for intelligent knowledge management:
- ✅ **AI Search** - Semantic search with expert recommendations
- ✅ **AI Lesson Structuring** - Extracts root cause & best practices
- ✅ **AI Content Linking** - Automatically suggests related articles/lessons
- ✅ **Admin Workflow** - Approval system with file-based storage

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Groq API (FREE!)
```bash
# Copy environment template
cp .env.example .env.local

# Get FREE API key from: https://console.groq.com/
# Add to .env.local:
GROQ_API_KEY=gsk-your-key-here
```

### 3. Run Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Features

### AI-Powered Knowledge Discovery
- Semantic search across all articles and lessons
- Expert recommendations when no direct answer exists
- Natural language summaries

### AI Lesson Structuring
- Automatically extracts root causes
- Identifies best practices
- Suggests related content

### Admin Workflow
- Submission → Pending → Approval → Published
- File-based storage (TypeScript files)
- One-click approve/reject

## Documentation

- **[AI_WORKFLOW_SYSTEM.md](./AI_WORKFLOW_SYSTEM.md)** - Complete workflow documentation
- **[AI_KNOWLEDGE_DISCOVERY.md](./AI_KNOWLEDGE_DISCOVERY.md)** - AI search setup

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: Groq API (llama-3.3-70b-versatile)
- **Storage**: File-based (TypeScript data files)

## Project Structure

```
app/
  ├── (app)/              # Main application routes
  │   ├── admin/          # Admin dashboard
  │   ├── discovery/      # AI-powered search
  │   ├── lessons/        # Lessons learned
  │   └── repository/     # Knowledge articles
  ├── api/                # API routes
  │   ├── ai-search-groq/ # AI search endpoint
  │   ├── structure-lesson/ # AI lesson structuring
  │   ├── suggest-links/  # AI content linking
  │   ├── save-article/   # Save articles to file
  │   ├── save-lesson/    # Save lessons to file
  │   └── update-status/  # Approval workflow
lib/
  ├── data/               # Data files (articles, lessons, staff)
  ├── services/           # AI services
  └── context/            # React context
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Groq API Documentation](https://console.groq.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Deploy

Deploy on [Vercel](https://vercel.com/new):
1. Push to GitHub
2. Import to Vercel
3. Add `GROQ_API_KEY` environment variable
4. Deploy!
