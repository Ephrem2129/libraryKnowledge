'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '../../../lib/context/AppContext';
import { Lightbulb, Plus, Sparkles, ChevronDown, ChevronUp, Filter, BookOpen } from 'lucide-react';
import TraceabilityCard from '../../../components/knowledge/TraceabilityCard';

export default function LessonsLearnedPage() {
    const { t, lessons, articles, addAiStructure, language, user } = useApp();
    const [search, setSearch] = useState('');
    const [selectedDept, setSelectedDept] = useState('All');
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [processingId, setProcessingId] = useState<string | null>(null);

    const roleConfig: Record<string, { placeholder: string, samples: string[] }> = {
        'IT Department': {
            placeholder: language === 'en' ? 'Search IT lessons, network issues...' : 'የIT ትምህርቶችን፣ የኔትወርክ ችግሮችን ፈልግ...',
            samples: ['Server downtime', 'Software update', 'Network failure']
        },
        'Circulation': {
            placeholder: language === 'en' ? 'Search circulation lessons, borrower disputes...' : 'የዝውውር ትምህርቶችን፣ የተበዳሪ ክርክሮችን ፈልግ...',
            samples: ['Book damage', 'Overdue fine dispute', 'ID card issues']
        },
        'User Services': {
            placeholder: language === 'en' ? 'Search user service lessons, program feedback...' : 'የተጠቃሚ አገልግሎት ትምህርቶችን፣ ግብረመልሶችን ፈልግ...',
            samples: ['Event logistics', 'Reference success', 'Registration bottleneck']
        },
        'Administration': {
            placeholder: language === 'en' ? 'Search all staff lessons and insights...' : 'ሁሉንም የሰራተኞች ትምህርቶች እና ግንዛቤዎችን ፈልግ...',
            samples: ['Policy change', 'Staff training', 'Facility management']
        }
    };

    const currentConfig = roleConfig[user?.department || 'Administration'] || roleConfig['Administration'];

    useEffect(() => {
        if (user && user.role !== 'admin') {
            setSelectedDept(user.department);
        } else {
            setSelectedDept('All');
        }
    }, [user]);

    const departments = ['All', ...Array.from(new Set(lessons.map(l => l.department)))];

    const filtered = lessons.filter(l => {
        const matchesDept = selectedDept === 'All' || l.department === selectedDept;
        const q = search.toLowerCase();
        const matchesSearch = !q || l.title.toLowerCase().includes(q) || l.problem.toLowerCase().includes(q) || l.author.toLowerCase().includes(q);
        return matchesDept && matchesSearch;
    });

    const handleAiStructure = async (id: string) => {
        setProcessingId(id);
        await new Promise(r => setTimeout(r, 1800));
        addAiStructure(id);
        setProcessingId(null);
        setExpandedId(id);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-amber-950 font-serif">{t('lessonsLearnedTitle')}</h1>
                    <p className="text-amber-700/60 mt-1 text-sm">
                        {language === 'en' ? `${lessons.length} tacit knowledge entries captured from staff experience` : `${lessons.length} ከሠራተኞች ልምድ የተያዙ ትምህርቶች`}
                    </p>
                </div>
                <Link href="/lessons/add" className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-medium hover:bg-amber-700 transition-all shadow-sm">
                    <Plus className="w-4 h-4" /> {t('addLesson')}
                </Link>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-4 flex flex-wrap gap-3">
                <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder={currentConfig.placeholder}
                    className="flex-1 min-w-48 px-3 py-2 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 placeholder-amber-400/60"
                />
                <div className="flex flex-wrap gap-2">
                    {departments.map(dept => (
                        <button
                            key={dept}
                            onClick={() => setSelectedDept(dept)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${selectedDept === dept ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                                }`}
                        >
                            {dept}
                        </button>
                    ))}
                </div>

                {/* Sample Search Pills */}
                {!search && (
                    <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-amber-50">
                        <span className="text-[10px] font-bold text-amber-950/30 uppercase mr-1">Sample Searches:</span>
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

            {/* Lessons list */}
            <div className="space-y-4">
                {filtered.map(l => (
                    <div key={l.id} className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
                        {/* Header */}
                        <div className="flex items-start justify-between p-5">
                            <div className="flex items-start gap-3 flex-1 min-w-0">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shrink-0 shadow">
                                    <Lightbulb className="w-5 h-5 text-white" />
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                        <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-medium rounded-full">{l.department}</span>
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${l.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                            {l.status}
                                        </span>
                                        {l.aiStructured && (
                                            <div className="flex items-center gap-1 px-2 py-0.5 bg-purple-50 border border-purple-100 rounded-full">
                                                <Sparkles className="w-3 h-3 text-purple-500" />
                                                <span className="text-[10px] text-purple-700 font-medium">{t('aiStructured')}</span>
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-amber-950 font-serif text-base leading-snug">{l.title}</h3>
                                    <p className="text-xs text-amber-500/70 mt-0.5">{l.author} · {l.date}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setExpandedId(expandedId === l.id ? null : l.id)}
                                className="p-2 rounded-xl text-amber-500 hover:bg-amber-50 transition-colors shrink-0"
                            >
                                {expandedId === l.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                        </div>

                        {/* Expanded Content */}
                        {expandedId === l.id && (
                            <div className="border-t border-amber-50 p-5 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {[
                                        { label: t('problem'), content: l.problem, color: 'border-red-200 bg-red-50', labelColor: 'text-red-700', icon: '⚠️' },
                                        { label: t('solution'), content: l.solution, color: 'border-emerald-200 bg-emerald-50', labelColor: 'text-emerald-700', icon: '✅' },
                                        { label: t('recommendation'), content: l.recommendation, color: 'border-blue-200 bg-blue-50', labelColor: 'text-blue-700', icon: '💡' },
                                    ].map(({ label, content, color, labelColor, icon }) => (
                                        <div key={label} className={`rounded-xl border p-4 ${color}`}>
                                            <p className={`text-xs font-bold mb-2 flex items-center gap-1 ${labelColor}`}>{icon} {label}</p>
                                            <p className="text-xs text-amber-800/80 leading-relaxed">{content}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* AI Structured Content */}
                                {l.aiStructured ? (
                                    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 rounded-xl p-4">
                                        <div className="flex items-center gap-2 mb-3">
                                            <Sparkles className="w-4 h-4 text-purple-600" />
                                            <p className="text-xs font-bold text-purple-800">AI-Structured Knowledge</p>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div>
                                                <p className="text-[10px] font-semibold text-purple-700 mb-1">🔍 {t('cause')}</p>
                                                <p className="text-xs text-purple-800/80 leading-relaxed">{l.aiStructured.cause}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-semibold text-purple-700 mb-1">⭐ {t('bestPractice')}</p>
                                                <p className="text-xs text-purple-800/80 leading-relaxed">{l.aiStructured.bestPractice}</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => handleAiStructure(l.id)}
                                        disabled={processingId === l.id}
                                        className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl text-sm font-medium hover:from-purple-700 hover:to-indigo-700 disabled:opacity-70 transition-all shadow-md"
                                    >
                                        {processingId === l.id ? (
                                            <>
                                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                {t('structuringWithAI')}
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="w-4 h-4" />
                                                {t('aiStructure')}
                                            </>
                                        )}
                                    </button>
                                )}

                                {/* Traceability Links */}
                                {l.linkedArticles && l.linkedArticles.length > 0 && (
                                    <div className="max-w-md bg-white rounded-3xl overflow-hidden border border-amber-50">
                                        <TraceabilityCard
                                            title="Related Documentation"
                                            items={articles
                                                .filter(a => l.linkedArticles?.includes(a.id))
                                                .map(a => ({ id: a.id, title: a.title, type: 'article', department: a.department }))}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}

                {filtered.length === 0 && (
                    <div className="text-center py-20 text-amber-400">
                        <Lightbulb className="w-12 h-12 mx-auto mb-3 opacity-40" />
                        <p className="font-medium">{language === 'en' ? 'No lessons found' : 'ምንም ትምህርት አልተገኘም'}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
