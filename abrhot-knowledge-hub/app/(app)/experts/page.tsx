'use client';
import { useState } from 'react';
import { useApp } from '../../../lib/context/AppContext';
import { Users, Search, Mail, Phone, BookOpen, Lightbulb, Tag, Award, Activity, ChevronRight, Zap, MessageSquare } from 'lucide-react';

export default function ExpertLocatorPage() {
    const { t, staff, articles, lessons, language, startConversationWith } = useApp();
    const [search, setSearch] = useState('');
    const [selectedExpertise, setSelectedExpertise] = useState('All');

    // Collect all unique expertise tags
    const allExpertise = ['All', ...Array.from(new Set(staff.flatMap(s => s.expertise))).sort()];

    const filtered = staff.filter(s => {
        const q = search.toLowerCase();
        const matchesSearch = !q || s.name.toLowerCase().includes(q) || s.expertise.some(e => e.toLowerCase().includes(q)) || s.department.toLowerCase().includes(q);
        const matchesExpertise = selectedExpertise === 'All' || s.expertise.includes(selectedExpertise);
        return matchesSearch && matchesExpertise;
    });

    const getStaffArticles = (id: string) => articles.filter(a => a.authorId === id).length;
    const getStaffLessons = (id: string) => lessons.filter(l => l.authorId === id).length;

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-amber-950 font-serif">{t('expertLocatorTitle')}</h1>
                <p className="text-amber-700/60 mt-1 text-sm">
                    {language === 'en' ? `${staff.length} staff members — connect with the right expert` : `${staff.length} ሠራተኞች — ከትክክለኛው ባለሙያ ጋር ይገናኙ`}
                </p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-4 space-y-3">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder={t('searchExperts')}
                        className="w-full pl-9 pr-4 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 placeholder-amber-400/60"
                    />
                </div>
                <div className="flex flex-wrap gap-2">
                    {allExpertise.slice(0, 15).map(exp => (
                        <button
                            key={exp}
                            onClick={() => setSelectedExpertise(exp)}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${selectedExpertise === exp ? 'bg-amber-600 text-white shadow-sm' : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                                }`}
                        >
                            {exp}
                        </button>
                    ))}
                </div>
            </div>

            {/* Staff Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 stagger">
                {filtered.map(s => {
                    const articleCount = getStaffArticles(s.id);
                    const lessonCount = getStaffLessons(s.id);
                    return (
                        <div
                            key={s.id}
                            className="animate-fade-in bg-white rounded-2xl border border-amber-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col"
                        >
                            {/* Card Header */}
                            <div className="p-5 pb-4">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex gap-3 min-w-0">
                                        <div
                                            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-base shrink-0 shadow-md transition-transform hover:scale-110"
                                            style={{ backgroundColor: s.avatarColor }}
                                        >
                                            {s.initials}
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-bold text-amber-950 font-serif text-base leading-snug truncate">{s.name}</h3>
                                            <p className="text-[11px] text-amber-700/70 mt-0.5 font-medium">{s.title}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1 shrink-0">
                                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-tighter ${s.role === 'admin' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'}`}>
                                            {s.role}
                                        </span>
                                        <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 border border-amber-100 rounded-full text-[10px] font-black text-amber-600">
                                            <Award className="w-3 h-3" /> {s.contributionScore}
                                        </div>
                                    </div>
                                </div>

                                {/* Department */}
                                <div className="flex items-center gap-1.5 mb-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                    <span className="text-xs text-amber-700 font-bold uppercase tracking-wider">{s.department}</span>
                                </div>

                                {/* Bio */}
                                <p className="text-xs text-amber-700/60 leading-relaxed line-clamp-2 italic">"{s.bio}"</p>
                            </div>

                            {/* Expertise Tags */}
                            <div className="px-5 pb-4 flex-1">
                                <p className="text-[10px] font-bold text-amber-900/40 uppercase mb-2 tracking-widest">Expertise</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {s.expertise.slice(0, 5).map(exp => (
                                        <span key={exp} className="flex items-center gap-1 px-2 py-0.5 bg-gradient-to-br from-amber-50 to-white border border-amber-100 rounded-lg text-[10px] text-amber-800 font-medium">
                                            <Zap className="w-2.5 h-2.5 text-amber-500" /> {exp}
                                        </span>
                                    ))}
                                    {s.expertise.length > 5 && (
                                        <span className="px-2 py-0.5 bg-amber-50 border border-amber-100 rounded-lg text-[10px] text-amber-500">+{s.expertise.length - 5}</span>
                                    )}
                                </div>
                            </div>

                            {/* Recent Activity Mini-Log */}
                            {s.activityLog && s.activityLog.length > 0 && (
                                <div className="px-5 pb-4">
                                    <div className="bg-amber-50/50 rounded-xl border border-amber-100/50 p-2.5">
                                        <p className="text-[9px] font-black text-amber-800/30 uppercase mb-2 flex items-center gap-1">
                                            <Activity className="w-2.5 h-2.5" /> Recent Activity
                                        </p>
                                        <div className="space-y-1.5">
                                            {s.activityLog.slice(0, 2).map((act, i) => (
                                                <div key={i} className="flex items-center justify-between text-[10px]">
                                                    <span className="text-amber-900/80 truncate pr-2">
                                                        {act.type === 'article_created' ? '📝 Published article' :
                                                            act.type === 'lesson_shared' ? '💡 Shared a lesson' :
                                                                act.type === 'knowledge_approved' ? '✅ Moderated content' : '🤝 Collaborated'}
                                                    </span>
                                                    <span className="text-amber-500/50 shrink-0 font-mono italic">{act.date}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Footer Stats & Contact */}
                            <div className="mt-auto border-t border-amber-50 px-5 py-4 flex items-center justify-between bg-amber-50/20">
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black text-amber-900 leading-none">{articleCount}</span>
                                        <span className="text-[9px] text-amber-500/70 font-bold uppercase">{t('articles')}</span>
                                    </div>
                                    <div className="w-px h-6 bg-amber-100" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black text-orange-600 leading-none">{lessonCount}</span>
                                        <span className="text-[9px] text-amber-500/70 font-bold uppercase">{t('lessons')}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <a href={`mailto:${s.email}`} className="w-8 h-8 rounded-xl bg-white border border-amber-100 flex items-center justify-center text-amber-600 hover:bg-amber-600 hover:text-white transition-all shadow-sm" title={s.email}>
                                        <Mail className="w-3.5 h-3.5" />
                                    </a>
                                    <button
                                        onClick={() => startConversationWith(s.id)}
                                        className="w-8 h-8 rounded-xl bg-white border border-amber-100 flex items-center justify-center text-amber-600 hover:bg-amber-600 hover:text-white transition-all shadow-sm"
                                        title={language === 'en' ? 'Chat with Expert' : 'ከባለሙያው ጋር ይወያዩ'}
                                    >
                                        <MessageSquare className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-20 text-amber-400">
                    <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
                    <p className="font-medium">{language === 'en' ? 'No experts found' : 'ምንም ባለሙያ አልተገኘም'}</p>
                </div>
            )}
        </div>
    );
}
