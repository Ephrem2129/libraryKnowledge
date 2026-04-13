'use client';
import { useApp } from '../../../lib/context/AppContext';
import {
    BarChart3, PieChart, TrendingUp, Users, BookOpen, Lightbulb,
    Award, ArrowUpRight, ArrowDownRight, Activity, Shield
} from 'lucide-react';
import { Department } from '../../../lib/data/staff';

export default function AnalyticsPage() {
    const { articles, lessons, staff, language, role, t } = useApp();

    // Check if user has admin access
    if (role !== 'admin') {
        return (
            <div className="text-center py-20">
                <Shield className="w-16 h-16 mx-auto text-amber-300 mb-4" />
                <h2 className="text-2xl font-bold text-amber-950 font-serif mb-2">
                    {t('adminAccessRequired')}
                </h2>
                <p className="text-amber-700/70 text-sm max-w-sm mx-auto">
                    {t('adminAccessMessage')}
                </p>
            </div>
        );
    }

    // Derived Stats
    const totalKnowledge = articles.length + lessons.length;
    const departments: Department[] = ['IT Department', 'User Services', 'Circulation', 'Administration', 'External Community User'];

    const deptStats = departments.map(dept => {
        const deptArticles = articles.filter(a => a.department === dept);
        const deptLessons = lessons.filter(l => l.department === dept);
        const score = (deptArticles.length * 10) + (deptLessons.length * 15);
        return {
            name: dept,
            articles: deptArticles.length,
            lessons: deptLessons.length,
            score
        };
    }).sort((a, b) => b.score - a.score);

    const topContributors = [...staff]
        .sort((a, b) => (b.articlesContributed + b.lessonsShared) - (a.articlesContributed + a.lessonsShared))
        .slice(0, 5);

    const completenessPercentage = Math.round((lessons.filter(l => l.aiStructured).length / (lessons.length || 1)) * 100);

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-amber-950 font-serif">
                        {t('kmsIntelligence')}
                    </h1>
                    <p className="text-amber-700/60 mt-1 text-sm">
                        {t('departmentalMetrics')}
                    </p>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-amber-100 shadow-sm">
                    <Activity className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-semibold text-amber-900">
                        {t('systemLive')}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
            </div>

            {/* High Level Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: t('totalKnowledgeAssets'), value: totalKnowledge, icon: BookOpen, trend: '+12%', up: true },
                    { label: t('activeContributors'), value: staff.length, icon: Users, trend: 'stable', up: true },
                    { label: t('aiStructuringRate'), value: `${completenessPercentage}%`, icon: Activity, trend: '+5%', up: true },
                    { label: t('avgArticleRating'), value: '4.8', icon: Award, trend: '+0.2', up: true },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-amber-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <stat.icon className="w-20 h-20" />
                        </div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                                <stat.icon className="w-5 h-5 text-amber-600" />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${stat.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {stat.trend}
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-amber-950 font-serif">{stat.value}</p>
                        <p className="text-xs text-amber-600/60 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Department Health Bar Chart Simulation */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-amber-100 shadow-sm p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-lg font-bold text-amber-950 font-serif">{t('departmentKnowledgeHealth')}</h2>
                            <p className="text-xs text-amber-500/60 mt-0.5">{t('weightedScore')}</p>
                        </div>
                        <BarChart3 className="w-5 h-5 text-amber-400" />
                    </div>

                    <div className="space-y-6">
                        {deptStats.map((dept, i) => (
                            <div key={dept.name} className="space-y-2">
                                <div className="flex items-center justify-between text-xs transition-transform hover:translate-x-1 duration-200">
                                    <span className="font-bold text-amber-900">{dept.name}</span>
                                    <span className="text-amber-500 font-mono">{dept.score} {t('points')}</span>
                                </div>
                                <div className="h-3 w-full bg-amber-50 rounded-full overflow-hidden flex">
                                    <div
                                        className="h-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-1000 ease-out"
                                        style={{ width: `${(dept.score / deptStats[0].score) * 100}%` }}
                                    />
                                </div>
                                <div className="flex gap-4 text-[10px] text-amber-600/60">
                                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {dept.articles} {t('articles')}</span>
                                    <span className="flex items-center gap-1"><Lightbulb className="w-3 h-3" /> {dept.lessons} {t('lessons')}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Expert Contribution Leaderboard */}
                <div className="bg-[#2C1810] rounded-3xl shadow-xl p-8 text-amber-50">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-lg font-bold font-serif text-amber-200">{t('topContributors')}</h2>
                            <p className="text-xs text-amber-400/50 mt-0.5">{t('mostActiveSharing')}</p>
                        </div>
                        <Award className="w-5 h-5 text-amber-400" />
                    </div>

                    <div className="space-y-5">
                        {topContributors.map((s, i) => (
                            <div key={s.id} className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ring-2 ring-amber-500/30" style={{ backgroundColor: s.avatarColor }}>
                                        {s.initials}
                                    </div>
                                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center text-[10px] text-[#2C1810] font-bold shadow-lg">
                                        {i + 1}
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold truncate group-hover:text-amber-200 transition-colors">{s.name}</p>
                                    <p className="text-[10px] text-amber-400/50 truncate uppercase tracking-wider">{s.department}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-black text-amber-400">{s.articlesContributed + s.lessonsShared}</p>
                                    <p className="text-[9px] text-amber-400/30 font-bold uppercase">{t('assets')}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-8 py-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs font-bold text-amber-400 hover:bg-amber-500 hover:text-[#2C1810] transition-all uppercase tracking-widest">
                        {t('viewFullRankings')}
                    </button>
                </div>
            </div>

            {/* Secondary Insights Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-3xl border border-amber-100 shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                            <PieChart className="w-4 h-4 text-emerald-600" />
                        </div>
                        <h3 className="font-bold text-amber-950 font-serif">{t('knowledgeDistribution')}</h3>
                    </div>
                    <div className="h-4 w-full bg-amber-100 rounded-full flex overflow-hidden mb-6">
                        <div className="h-full bg-amber-600" style={{ width: '45%' }} />
                        <div className="h-full bg-amber-400" style={{ width: '30%' }} />
                        <div className="h-full bg-emerald-500" style={{ width: '25%' }} />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { label: t('technical'), val: '45%', color: 'bg-amber-600' },
                            { label: t('procedural'), val: '30%', color: 'bg-amber-400' },
                            { label: t('strategic'), val: '25%', color: 'bg-emerald-500' },
                        ].map(l => (
                            <div key={l.label} className="text-center">
                                <div className="flex items-center justify-center gap-1.5 mb-1">
                                    <span className={`w-2 h-2 rounded-full ${l.color}`} />
                                    <span className="text-[10px] font-bold text-amber-900">{l.val}</span>
                                </div>
                                <p className="text-[10px] text-amber-600/60 uppercase">{l.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-amber-100 shadow-sm p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                            <TrendingUp className="w-4 h-4 text-blue-600" />
                        </div>
                        <h3 className="font-bold text-amber-950 font-serif">Collaboration Pulse</h3>
                    </div>
                    <div className="flex items-end gap-2 h-24 mb-4">
                        {[20, 35, 25, 45, 60, 40, 55, 70, 65, 80].map((h, i) => (
                            <div
                                key={i}
                                className="flex-1 bg-amber-100 rounded-t-md relative group transition-all hover:bg-amber-300"
                                style={{ height: `${h}%` }}
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#2C1810] text-white text-[10px] px-2 py-1 rounded hidden group-hover:block whitespace-nowrap z-10">
                                    {h} interactions
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-[10px] text-amber-600/60 text-center uppercase tracking-widest">Chat Activity Trend (Last 10 Days)</p>
                </div>
            </div>
        </div>
    );
}
