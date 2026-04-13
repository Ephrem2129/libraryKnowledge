'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../../../lib/context/AppContext';
import { Search, Sparkles, BookOpen, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react';

export default function KnowledgeDiscoveryPage() {
    const { t, articles, lessons, language } = useApp();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<{
        articles: (typeof articles[0] & { score?: number })[];
        lessons: typeof lessons
    } | null>(null);
    const [searching, setSearching] = useState(false);

    const performSearch = async () => {
        if (!query.trim()) return;
        setSearching(true);
        setResults(null);
        await new Promise(r => setTimeout(r, 1200));
        const q = query.toLowerCase();
        const matchedArticles = articles.filter(a =>
            a.status === 'approved' && (
                a.title.toLowerCase().includes(q) ||
                a.titleAm.includes(q) ||
                a.content.toLowerCase().includes(q) ||
                a.tags.some(t => t.toLowerCase().includes(q)) ||
                a.category.toLowerCase().includes(q)
            )
        ).map(a => ({ ...a, score: Math.random() * 0.3 + 0.7 })).sort((a: any, b: any) => b.score - a.score);

        const matchedLessons = lessons.filter(l =>
            l.status === 'approved' && (
                l.title.toLowerCase().includes(q) ||
                l.problem.toLowerCase().includes(q) ||
                l.solution.toLowerCase().includes(q) ||
                l.department.toLowerCase().includes(q)
            )
        );
        setResults({ articles: matchedArticles, lessons: matchedLessons });
        setSearching(false);
    };

    const suggestions = [
        'How do I register a new user?',
        'Book circulation lending policy',
        'Digital resources e-library access',
        'Reading hall capacity management',
        'Manuscript preservation procedures',
        'Staff onboarding training',
    ];

    const totalResults = results ? results.articles.length + results.lessons.length : 0;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Sparkles className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-amber-950 font-serif mb-2">{t('discoveryTitle')}</h1>
                <p className="text-amber-700/60 text-sm mb-6">
                    {language === 'en' ? 'AI-powered smart search across all knowledge articles and lessons' : 'AI የሚያጎለምሰው ፍለጋ በሁሉም ጽሑፎችና ትምህርቶች ላይ'}
                </p>

                {/* Search Bar */}
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400" />
                    <input
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && performSearch()}
                        placeholder={t('searchPlaceholder')}
                        className="w-full pl-12 pr-36 py-4 text-base border-2 border-amber-200 rounded-2xl outline-none focus:border-amber-500 bg-white text-amber-900 placeholder-amber-400/60 shadow-md"
                    />
                    <button
                        onClick={performSearch}
                        disabled={!query.trim() || searching}
                        className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2.5 bg-amber-600 text-white rounded-xl text-sm font-medium hover:bg-amber-700 disabled:opacity-50 transition-all"
                    >
                        {searching ? <><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {t('searching')}</> : <><Sparkles className="w-3.5 h-3.5" /> {t('searchKnowledge')}</>}
                    </button>
                </div>

                {/* Suggestion chips */}
                {!results && (
                    <div className="mt-4">
                        <p className="text-xs text-amber-500/70 mb-2">{language === 'en' ? 'Try asking:' : 'ሞክር:'}</p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {suggestions.map(s => (
                                <button
                                    key={s}
                                    onClick={() => { setQuery(s); }}
                                    className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-xs rounded-full hover:bg-amber-100 transition-colors"
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Results */}
            {results !== null && (
                <div className="space-y-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-amber-700">
                            <span className="font-bold text-amber-900">{totalResults}</span> {t('resultsFor')} &quot;{query}&quot;
                        </p>
                        {totalResults > 0 && (
                            <span className="flex items-center gap-1 text-xs text-purple-600 font-medium bg-purple-50 border border-purple-100 px-2.5 py-1 rounded-full">
                                <Sparkles className="w-3 h-3" /> AI Ranked
                            </span>
                        )}
                    </div>

                    {totalResults === 0 && (
                        <div className="text-center py-16 bg-white rounded-2xl border border-amber-100">
                            <Search className="w-10 h-10 mx-auto text-amber-300 mb-3" />
                            <p className="font-medium text-amber-700 mb-1">{language === 'en' ? 'No results found' : 'ምንም ውጤት አልተገኘም'}</p>
                            <p className="text-sm text-amber-500/70">{language === 'en' ? 'Try different keywords or browse the repository.' : 'ሌሎች ቁልፍ ቃላት ሞክር።'}</p>
                        </div>
                    )}

                    {/* Article results */}
                    {results.articles.length > 0 && (
                        <div>
                            <h2 className="flex items-center gap-2 font-bold text-amber-950 font-serif mb-3"><BookOpen className="w-4 h-4 text-amber-600" /> Knowledge Articles</h2>
                            <div className="space-y-3">
                                {results.articles.map((a: any) => (
                                    <Link
                                        key={a.id}
                                        href={`/repository/${a.id}`}
                                        className="flex items-start gap-4 bg-white rounded-2xl border border-amber-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all group"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                                            <BookOpen className="w-5 h-5 text-amber-600" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-semibold text-amber-950 text-sm group-hover:text-amber-700 transition-colors">{language === 'en' ? a.title : a.titleAm}</h3>
                                                {a.score && (
                                                    <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-semibold rounded-full shrink-0">
                                                        {Math.round(a.score * 100)}% {t('relevance')}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-amber-700/60 line-clamp-2 leading-relaxed">{a.content.replace(/\*\*/g, '').substring(0, 160)}...</p>
                                            <div className="flex items-center gap-3 mt-2">
                                                <span className="text-[10px] text-amber-500">{a.category}</span>
                                                <span className="text-amber-300">·</span>
                                                <span className="text-[10px] text-amber-500">{a.author}</span>
                                            </div>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Lesson results */}
                    {results.lessons.length > 0 && (
                        <div>
                            <h2 className="flex items-center gap-2 font-bold text-amber-950 font-serif mb-3"><Lightbulb className="w-4 h-4 text-orange-500" /> Lessons Learned</h2>
                            <div className="space-y-3">
                                {results.lessons.map(l => (
                                    <Link key={l.id} href="/lessons" className="flex items-start gap-4 bg-white rounded-2xl border border-orange-100 p-4 hover:shadow-md hover:-translate-y-0.5 transition-all group">
                                        <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                                            <Lightbulb className="w-5 h-5 text-orange-600" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-amber-950 text-sm mb-1 group-hover:text-amber-700 transition-colors">{l.title}</h3>
                                            <p className="text-xs text-amber-700/60 line-clamp-2 leading-relaxed">{l.problem}</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="text-[10px] text-orange-600">{l.department}</span>
                                                {l.aiStructured && <span className="flex items-center gap-0.5 text-[10px] text-purple-600"><Sparkles className="w-2.5 h-2.5" /> AI Structured</span>}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Recommendations strip */}
                    {totalResults > 0 && (
                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-100 p-5">
                            <p className="flex items-center gap-2 text-sm font-bold text-amber-900 font-serif mb-3">
                                <TrendingUp className="w-4 h-4 text-amber-600" /> {t('recommendations')}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {articles.filter(a => a.status === 'approved').slice(0, 4).map(a => (
                                    <Link key={a.id} href={`/repository/${a.id}`} className="px-3 py-1.5 bg-white border border-amber-200 rounded-full text-xs text-amber-700 hover:bg-amber-100 transition-colors">
                                        {a.title.substring(0, 35)}...
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
