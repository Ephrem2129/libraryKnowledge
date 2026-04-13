'use client';
import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '../../../lib/context/AppContext';
import { Search, Plus, BookOpen, Star, Eye, Tag, Filter, ChevronDown } from 'lucide-react';
import { categories } from '../../../lib/data/articles';

export default function KnowledgeRepositoryPage() {
    const { t, articles, language, user } = useApp();
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState<'date' | 'views' | 'rating'>('date');

    const departments = ['All', 'IT Department', 'User Services', 'Circulation', 'Administration', 'External Community User'];

    const roleConfig = {
        'IT Department': {
            categories: ['Digital Services', 'User Registration'],
            placeholder: language === 'en' ? 'Search for server maintenance, network SOPs...' : 'የሰርቨር ጥገና፣ የኔትወርክ አሰራር ሂደቶችን ፈልግ...',
            samples: ['Server restart', 'IP range update', 'Digital catalog']
        },
        'Circulation': {
            categories: ['Book Circulation', 'User Registration', 'Reading Hall Management'],
            placeholder: language === 'en' ? 'Search for borrowing limits, overdue policies...' : 'የብድር ገደቦችን፣ ያለፈባቸው መጽሐፍትን ፖሊሲዎች ፈልግ...',
            samples: ['Overdue fees', 'Guest passes', 'Damaged books']
        },
        'User Services': {
            categories: ['User Registration', 'Community Programs', 'Reference Services'],
            placeholder: language === 'en' ? 'Search for registration forms, community events...' : 'የምዝገባ ቅጾችን፣ የክለብ ዝግጅቶችን ፈልግ...',
            samples: ['Membership form', 'Children programs', 'Research support']
        },
        'Administration': {
            categories: categories,
            placeholder: language === 'en' ? 'Search all knowledge articles and policies...' : 'ሁሉንም የእውቀት ጽሑፎችን እና ፖሊሲዎችን ፈልግ...',
            samples: ['Annual report', 'Budget planning', 'New hire SOP']
        },
        'External Community User': {
            categories: ['Community Programs', 'Book Donation', 'Reference Services'],
            placeholder: language === 'en' ? 'Search for community programs and donation info...' : 'የማህበረሰብ ፕሮግራሞችን እና የልገሳ መረጃዎችን ፈልግ...',
            samples: ['Donate children books', 'Opening hours', 'Volunteering']
        }
    };

    const currentConfig = roleConfig[(user?.department as keyof typeof roleConfig) || 'Administration'];
    const displayedCategories = user?.role === 'admin' ? categories : currentConfig.categories;


    const filtered = useMemo(() => {
        let arr = [...articles];
        if (search.trim()) {
            const q = search.toLowerCase();
            arr = arr.filter(a =>
                a.title.toLowerCase().includes(q) ||
                a.titleAm.includes(q) ||
                a.content.toLowerCase().includes(q) ||
                a.tags.some(tag => tag.toLowerCase().includes(q)) ||
                a.author.toLowerCase().includes(q)
            );
        }
        arr.sort((a, b) => {
            if (sortBy === 'views') return b.views - a.views;
            if (sortBy === 'rating') return b.rating - a.rating;
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        return arr;
    }, [articles, search, sortBy]);

    const statusColors: Record<string, string> = {
        approved: 'bg-emerald-100 text-emerald-700',
        pending: 'bg-amber-100 text-amber-700',
        rejected: 'bg-red-100 text-red-700',
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-amber-950 font-serif">{t('knowledgeRepositoryTitle')}</h1>
                    <p className="text-amber-700/60 mt-1 text-sm">{language === 'en' ? `${articles.length} articles across ${categories.length} categories` : `${articles.length} ጽሑፎች`}</p>
                </div>
                <Link href="/repository/add" className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-medium hover:bg-amber-700 transition-all shadow-sm">
                    <Plus className="w-4 h-4" /> {t('addArticle')}
                </Link>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder={currentConfig.placeholder}
                            className="w-full pl-9 pr-4 py-2.5 text-sm bg-amber-50/50 border border-amber-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white transition-all placeholder-amber-400/60 text-amber-900"
                        />
                    </div>
                    {/* Sort */}
                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value as typeof sortBy)}
                            className="pl-3 pr-8 py-2.5 text-sm bg-amber-50/50 border border-amber-200 rounded-xl outline-none focus:border-amber-400 text-amber-900 appearance-none cursor-pointer"
                        >
                            <option value="date">{language === 'en' ? 'Latest' : 'አዲስ'}</option>
                            <option value="views">{language === 'en' ? 'Most Viewed' : 'ብዙ የታየ'}</option>
                            <option value="rating">{language === 'en' ? 'Top Rated' : 'ከፍተኛ ደረጃ'}</option>
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-amber-400 pointer-events-none" />
                    </div>
                </div>


                {/* Sample Search Pills */}
                {!search && (
                    <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-amber-50">
                        <span className="text-[10px] font-bold text-amber-900/30 uppercase mr-1">Sample Searches:</span>
                        {currentConfig.samples.map(sample => (
                            <button
                                key={sample}
                                onClick={() => setSearch(sample)}
                                className="px-2.5 py-1 bg-amber-50/50 hover:bg-amber-100 text-amber-600 border border-dotted border-amber-200 rounded-lg text-[10px] font-medium transition-all"
                            >
                                + {sample}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Results count */}
            {search && (
                <p className="text-sm text-amber-700">
                    {filtered.length} {language === 'en' ? 'results for' : 'ውጤቶች ለ'} &quot;<span className="font-semibold">{search}</span>&quot;
                </p>
            )}

            {/* Article Grid */}
            {filtered.length === 0 ? (
                <div className="text-center py-20 text-amber-400">
                    <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    <p className="font-medium">{language === 'en' ? 'No articles found' : 'ምንም ጽሑፍ አልተገኘም'}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 stagger">
                    {filtered.map(a => (
                        <Link
                            key={a.id}
                            href={`/repository/${a.id}`}
                            className="animate-fade-in bg-white rounded-2xl border border-amber-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all p-5 flex flex-col group"
                        >
                            {/* Category + Status */}
                            <div className="flex items-center justify-between mb-3">
                                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-[11px] font-medium rounded-full border border-amber-100">
                                    {a.category}
                                </span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[a.status]}`}>
                                    {a.status}
                                </span>
                            </div>
                            {/* Title */}
                            <h3 className="font-bold text-amber-950 font-serif text-base mb-1 line-clamp-2 group-hover:text-amber-700 transition-colors leading-snug">
                                {language === 'en' ? a.title : a.titleAm}
                            </h3>
                            {/* Excerpt */}
                            <p className="text-xs text-amber-700/60 leading-relaxed line-clamp-3 flex-1 mb-3">
                                {a.content.replace(/\*\*/g, '').substring(0, 140)}...
                            </p>
                            {/* Author + Date */}
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-6 h-6 rounded-full bg-amber-600 flex items-center justify-center text-white text-[10px] font-bold">
                                    {a.author.split(' ').map(n => n[0]).join('').substring(0, 2)}
                                </div>
                                <span className="text-xs text-amber-700/70">{a.author}</span>
                                <span className="text-amber-300">·</span>
                                <span className="text-xs text-amber-500/60">{a.date}</span>
                            </div>
                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {a.tags.slice(0, 3).map(tag => (
                                    <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 border border-amber-100 rounded-full text-[10px] text-amber-600">
                                        <Tag className="w-2.5 h-2.5" /> {tag}
                                    </span>
                                ))}
                            </div>
                            {/* Stats */}
                            <div className="flex items-center gap-3 pt-3 border-t border-amber-50">
                                <div className="flex items-center gap-1 text-[11px] text-amber-500">
                                    <Eye className="w-3 h-3" /> {a.views}
                                </div>
                                {a.rating > 0 && (
                                    <div className="flex items-center gap-1 text-[11px] text-amber-500">
                                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {a.rating}
                                    </div>
                                )}
                                <div className="ml-auto flex items-center gap-1 text-xs text-amber-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                    {t('view')} <ChevronDown className="w-3 h-3 rotate-[-90deg]" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
