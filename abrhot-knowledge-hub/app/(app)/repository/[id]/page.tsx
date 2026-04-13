'use client';
import { use } from 'react';
import Link from 'next/link';
import { useApp } from '../../../../lib/context/AppContext';
import { ArrowLeft, Eye, Star, Tag, BookOpen, Check, X, Sparkles, Link as LinkIcon } from 'lucide-react';
import TraceabilityCard from '../../../../components/knowledge/TraceabilityCard';

export default function ArticleDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { articles, lessons, language, t, user, approveArticle, rejectArticle, staff } = useApp();
    const currentUser = user || staff[0];
    const role = user?.role || 'staff';
    const article = articles.find(a => a.id === id);

    if (!article) {
        return (
            <div className="text-center py-20">
                <BookOpen className="w-12 h-12 mx-auto text-amber-300 mb-3" />
                <p className="text-amber-700">Article not found.</p>
                <Link href="/repository" className="text-amber-600 hover:underline text-sm mt-2 block">← Back to Repository</Link>
            </div>
        );
    }

    const related = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            {/* Back */}
            <Link href="/repository" className="inline-flex items-center gap-2 text-sm text-amber-700 hover:text-amber-900 transition-colors">
                <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'Back to Repository' : 'ወደ ማከማቻ ተመለስ'}
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-5">
                    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-6">
                        {/* Category & Status */}
                        <div className="flex items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">{article.category}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${article.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                                article.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                    'bg-red-100 text-red-700'
                                }`}>{article.status}</span>
                            {article.rating > 0 && (
                                <span className="flex items-center gap-1 text-xs text-amber-600">
                                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {article.rating}
                                </span>
                            )}
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl font-bold text-amber-950 font-serif mb-1 leading-tight">
                            {language === 'en' ? article.title : article.titleAm}
                        </h1>
                        {language === 'am' && (
                            <p className="text-sm text-amber-600/70 mb-4 italic">{article.title}</p>
                        )}

                        {/* Author + date */}
                        <div className="flex items-center gap-3 mb-5 pb-5 border-b border-amber-50">
                            <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white text-xs font-bold">
                                {article.author.split(' ').map(n => n[0]).join('').substring(0, 2)}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-amber-900">{article.author}</p>
                                <div className="flex items-center gap-2 text-xs text-amber-500/70">
                                    <span>{article.date}</span>
                                    <span>·</span>
                                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {article.views} views</span>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="prose prose-amber max-w-none text-sm leading-relaxed text-amber-800/90 space-y-3">
                            {article.content.split('\n\n').map((para, i) => {
                                if (para.startsWith('**') && para.endsWith('**') === false && para.includes('**')) {
                                    return <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />;
                                }
                                return <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />;
                            })}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-amber-50">
                            {article.tags.map(tag => (
                                <span key={tag} className="flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-100 rounded-full text-xs text-amber-700">
                                    <Tag className="w-3 h-3" /> {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Admin Actions */}
                    {role === 'admin' && article.status === 'pending' && (
                        <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5">
                            <p className="text-sm font-semibold text-amber-900 mb-3 flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-amber-500" />
                                Admin Moderation
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => approveArticle(article.id)}
                                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors"
                                >
                                    <Check className="w-4 h-4" /> {t('approve')}
                                </button>
                                <button
                                    onClick={() => rejectArticle(article.id)}
                                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors"
                                >
                                    <X className="w-4 h-4" /> {t('reject')}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="space-y-5">
                    {related.length > 0 && (
                        <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5">
                            <h2 className="font-bold text-amber-950 font-serif mb-4 text-sm">Related Articles</h2>
                            <div className="space-y-3">
                                {related.map(r => (
                                    <Link key={r.id} href={`/repository/${r.id}`} className="block group">
                                        <p className="text-xs font-medium text-amber-900 line-clamp-2 group-hover:text-amber-700 transition-colors">{r.title}</p>
                                        <p className="text-[10px] text-amber-500/70 mt-0.5">{r.author}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {article.linkedLessons && article.linkedLessons.length > 0 && (
                        <TraceabilityCard
                            title="Lessons Learned"
                            items={lessons
                                .filter(l => article.linkedLessons?.includes(l.id))
                                .map(l => ({ id: l.id, title: l.title, type: 'lesson', department: l.department }))}
                        />
                    )}

                    <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5">
                        <p className="text-xs font-semibold text-amber-800 mb-1">📚 Knowledge Category</p>
                        <p className="text-sm text-amber-700">{article.category}</p>
                        <p className="text-xs text-amber-500/70 mt-3">
                            {language === 'en' ? 'This article is part of the Abrehot Knowledge Repository, maintained for quality and consistency.' : 'ይህ ጽሑፍ የአብርሆት የእውቀት ማከማቻ አካል ነው።'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
