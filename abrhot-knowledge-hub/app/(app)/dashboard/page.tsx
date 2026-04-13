'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../../../lib/context/AppContext';
import {
    BookOpen, Lightbulb, Users, Clock, TrendingUp, Plus,
    ArrowRight, Star, AlertCircle, Sparkles, ChevronRight, Heart
} from 'lucide-react';

export default function ChatPanel() {
    const { t, chats, showChat, setShowChat, activeChatId, setActiveChatId, sendChatMessage, addChatConversation, staff, user, articles, lessons, language } = useApp();
    const role = user?.role || 'staff';
    const currentUser = user || staff[0];
    const department = user?.department || 'IT Department';

    const approvedArticles = articles.filter(a => a.status === 'approved');

    // Personalize feeds based on department if not admin
    const deptArticles = role === 'admin'
        ? approvedArticles
        : approvedArticles.filter(a => a.department === department);

    const recentArticles = [...deptArticles]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);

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

    const currentConfig = roleConfig[department] || roleConfig['Administration'];

    const recentLessons = [...lessons]
        .filter(l => role === 'admin' || l.department === department)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 3);

    const pendingContent = [...articles.filter(a => a.status === 'pending'), ...lessons.filter(l => l.status === 'pending')];
    const topRated = [...articles].sort((a, b) => b.rating - a.rating).slice(0, 3);

    const stats = [
        { label: t('totalArticles'), value: articles.length, sub: `${approvedArticles.length} ${language === 'en' ? 'approved' : 'ፈቅዷል'}`, icon: BookOpen, color: 'from-amber-500 to-amber-600', bg: 'bg-amber-50' },
        { label: role === 'external' ? (language === 'en' ? 'Books Donated' : 'የተለገሱ መጽሐፍት') : t('totalLessons'), value: role === 'external' ? 124 : lessons.length, sub: role === 'external' ? (language === 'en' ? 'This month' : 'በዚህ ወር') : `${lessons.filter(l => l.aiStructured).length} ${language === 'en' ? 'AI-structured' : 'AI አዋቅሯል'}`, icon: role === 'external' ? Heart : Lightbulb, color: 'from-orange-500 to-orange-600', bg: 'bg-orange-50' },
        { label: role === 'external' ? (language === 'en' ? 'Active Members' : 'ንቁ አባላት') : t('staffMembers'), value: role === 'external' ? '2.4k' : staff.length, sub: role === 'external' ? (language === 'en' ? 'Community' : 'ማህበረሰብ') : `${staff.filter(s => s.role === 'admin').length} ${language === 'en' ? 'admins' : 'አስተዳዳሪዎች'}`, icon: Users, color: 'from-emerald-500 to-emerald-600', bg: 'bg-emerald-50' },
        { label: role === 'external' ? (language === 'en' ? 'Library Events' : 'የቤተ-መጻሕፍት ዝግጅቶች') : t('pendingReview'), value: role === 'external' ? 8 : pendingContent.length, sub: language === 'en' ? (role === 'external' ? 'Upcoming' : 'awaiting approval') : (role === 'external' ? 'የሚመጡ' : 'ፍቃድ በጠበቅ ላይ'), icon: role === 'external' ? Sparkles : AlertCircle, color: 'from-red-500 to-red-600', bg: 'bg-red-50' },
    ];

    const getCategoryCount = (cat: string) => articles.filter(a => a.category === cat).length;
    const allCategories = [
        { name: 'User Registration', am: 'ተጠቃሚ ምዝገባ' },
        { name: 'Book Circulation', am: 'የመጽሐፍ ዝውውር' },
        { name: 'Digital Services', am: 'ዲጂታል አገልግሎቶች' },
        { name: 'Reading Hall Management', am: 'የንባብ አዳራሽ' },
        { name: 'Reference Services', am: 'የማጣቀሻ አገልግሎቶች' },
        { name: 'Community Programs', am: 'የማህበረሰብ ፕሮግራሞች' },
        { name: 'Book Donation', am: 'የመጽሐፍ ልገሳ' },
    ];

    const deptCategoryMap: Record<string, string[]> = {
        'IT Department': ['Digital Services', 'User Registration'],
        'Circulation': ['Book Circulation', 'User Registration', 'Reading Hall Management'],
        'User Services': ['User Registration', 'Community Programs', 'Reference Services'],
        'External Community User': ['Community Programs', 'Book Donation', 'Reference Services'],
    };

    const categories = role === 'admin'
        ? allCategories
        : allCategories.filter(c => deptCategoryMap[department]?.includes(c.name));

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-amber-950 font-serif">{t('dashboard')}</h1>
                    <p className="text-amber-700/60 mt-1 text-sm">
                        {language === 'en' ? 'Welcome to Abrehot Knowledge Hub, Addis Ababa' : 'እንኳን ደህና መጡ — አብርሆት የእውቀት ማዕከል'}
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link href="/repository/add" className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-medium hover:bg-amber-700 transition-all shadow-sm hover:shadow-amber-200/50">
                        <Plus className="w-4 h-4" /> {t('addArticle')}
                    </Link>
                    <Link href="/lessons/add" className="flex items-center gap-2 px-4 py-2 border border-amber-200 text-amber-800 rounded-xl text-sm font-medium hover:bg-amber-50 transition-all">
                        <Plus className="w-4 h-4" /> {t('addLesson')}
                    </Link>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger">
                {stats.map(({ label, value, sub, icon: Icon, color, bg }) => (
                    <div key={label} className="animate-fade-in bg-white rounded-2xl p-5 border border-amber-100 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-3">
                            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow`}>
                                <Icon className="w-5 h-5 text-white" />
                            </div>
                            <TrendingUp className="w-4 h-4 text-emerald-400" />
                        </div>
                        <p className="text-3xl font-bold text-amber-950 font-serif">{value}</p>
                        <p className="text-sm font-medium text-amber-800 mt-0.5">{label}</p>
                        <p className="text-xs text-amber-500/80 mt-0.5">{sub}</p>
                    </div>
                ))}
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <div className="lg:col-span-2 space-y-5">
                    {/* Recent Articles */}
                    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-amber-50">
                            <h2 className="font-bold text-amber-950 font-serif">{t('recentActivity')}</h2>
                            <Link href="/repository" className="flex items-center gap-1 text-xs text-amber-600 hover:text-amber-800 font-medium transition-colors">
                                {language === 'en' ? 'View all' : 'ሁሉም ይመልከቱ'} <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                        <div className="divide-y divide-amber-50">
                            {recentArticles.map(a => (
                                <Link key={a.id} href={`/repository/${a.id}`} className="flex items-start gap-3 px-5 py-3.5 hover:bg-amber-50/50 transition-colors group">
                                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                                        <BookOpen className="w-4 h-4 text-amber-600" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-amber-900 truncate group-hover:text-amber-700 transition-colors">
                                            {language === 'en' ? a.title : a.titleAm}
                                        </p>
                                        <p className="text-xs text-amber-500/70 mt-0.5">{a.author} · {a.date} · {a.category}</p>
                                    </div>
                                    <span className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-medium ${a.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                                        a.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                        {a.status}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Recent Lessons */}
                    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-amber-50">
                            <h2 className="font-bold text-amber-950 font-serif">{t('lessonsLearned')}</h2>
                            <Link href="/lessons" className="flex items-center gap-1 text-xs text-amber-600 hover:text-amber-800 font-medium transition-colors">
                                {language === 'en' ? 'View all' : 'ሁሉም'} <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                        <div className="divide-y divide-amber-50">
                            {recentLessons.map(l => (
                                <Link key={l.id} href="/lessons" className="flex items-start gap-3 px-5 py-3.5 hover:bg-amber-50/50 transition-colors group">
                                    <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 mt-0.5">
                                        <Lightbulb className="w-4 h-4 text-orange-600" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-amber-900 truncate">{l.title}</p>
                                        <p className="text-xs text-amber-500/70 mt-0.5">{l.author} · {l.department}</p>
                                    </div>
                                    {l.aiStructured && (
                                        <div className="flex items-center gap-1 px-2 py-0.5 bg-purple-50 border border-purple-100 rounded-full shrink-0">
                                            <Sparkles className="w-3 h-3 text-purple-500" />
                                            <span className="text-[10px] text-purple-600 font-medium">AI</span>
                                        </div>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Panel */}
                <div className="space-y-5">
                    {/* Knowledge by Category */}
                    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5">
                        <h2 className="font-bold text-amber-950 font-serif mb-4">Categories</h2>
                        <div className="space-y-3">
                            {categories.map(({ name, am }) => {
                                const count = getCategoryCount(name);
                                const pct = Math.round((count / articles.length) * 100);
                                return (
                                    <div key={name}>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-amber-800 font-medium truncate">{language === 'en' ? name : am}</span>
                                            <span className="text-amber-500 shrink-0 ml-2">{count}</span>
                                        </div>
                                        <div className="h-1.5 bg-amber-50 rounded-full overflow-hidden">
                                            <div className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all" style={{ width: `${pct}%` }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Top Rated */}
                    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5">
                        <h2 className="font-bold text-amber-950 font-serif mb-4">{t('recommendations')}</h2>
                        <div className="space-y-3">
                            {topRated.map(a => (
                                <Link key={a.id} href={`/repository/${a.id}`} className="flex items-start gap-3 group">
                                    <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
                                        <Star className="w-4 h-4 text-amber-500" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs font-medium text-amber-900 line-clamp-2 group-hover:text-amber-700 transition-colors">
                                            {language === 'en' ? a.title : a.titleAm}
                                        </p>
                                        <p className="text-[10px] text-amber-500/70 mt-0.5">★ {a.rating} · {a.views} {t('views')}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Action Cards */}
                    <div className="bg-gradient-to-br from-[#2C1810] to-[#4A2C1A] rounded-2xl p-5 text-white">
                        <h2 className="font-bold text-amber-200 font-serif mb-4">{t('quickActions')}</h2>
                        <div className="space-y-2">
                            {[
                                { href: '/repository/add', label: t('addArticle'), icon: BookOpen },
                                { href: '/lessons/add', label: t('addLesson'), icon: Lightbulb },
                                { href: '/discovery', label: t('knowledgeDiscovery'), icon: Sparkles },
                                { href: '/experts', label: t('expertLocator'), icon: Users },
                            ].map(({ href, label, icon: Icon }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm text-amber-100 group"
                                >
                                    <Icon className="w-4 h-4 text-amber-400" />
                                    <span>{label}</span>
                                    <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
