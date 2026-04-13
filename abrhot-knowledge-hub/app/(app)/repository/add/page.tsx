'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '../../../../lib/context/AppContext';
import { Tag as TagIcon, ArrowLeft, BookOpen, Send, ChevronDown } from 'lucide-react';
import { categories } from '../../../../lib/data/articles';
import { Department } from '../../../../lib/data/staff';

export default function AddArticlePage() {
    const { t, addArticle, user, staff, language } = useApp();
    const router = useRouter();
    const currentUser = user || staff[0];
    const role = user?.role || 'staff';
    const [form, setForm] = useState({ title: '', titleAm: '', category: categories[0], content: '', tags: '' });
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const allDepts: Department[] = ['IT Department', 'User Services', 'Circulation', 'Administration', 'External Community User'];
    const [dept, setDept] = useState<Department>(user?.department || 'IT Department');

    const isAdmin = user?.role === 'admin';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        await new Promise(r => setTimeout(r, 800));
        addArticle({
            title: form.title,
            titleAm: form.titleAm || form.title,
            category: form.category,
            department: dept as any,
            source: 'manual',
            content: form.content,
            author: currentUser.name,
            authorId: currentUser.id,
            date: new Date().toISOString().split('T')[0],
            tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        });
        setSaving(false);
        setSaved(true);
        setTimeout(() => router.push('/repository'), 1500);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            <Link href="/repository" className="inline-flex items-center gap-2 text-sm text-amber-700 hover:text-amber-900 transition-colors">
                <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'Back to Repository' : 'ወደ ማከማቻ'}
            </Link>

            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-amber-50 to-white border-b border-amber-100">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow">
                        <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-amber-950 font-serif">{t('addArticle')}</h1>
                        <p className="text-xs text-amber-600/70">{language === 'en' ? 'Contribute structured knowledge to the repository' : 'ለማከማቻ የተደረጀ እውቀት አስተዋፅኦ ያድርጉ'}</p>
                    </div>
                </div>

                {saved ? (
                    <div className="p-10 text-center">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <BookOpen className="w-8 h-8 text-emerald-600" />
                        </div>
                        <p className="font-bold text-emerald-700 text-lg">Article Submitted!</p>
                        <p className="text-sm text-amber-700 mt-1">{role === 'admin' ? 'Article is now live.' : 'Awaiting admin approval.'}</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-amber-800 mb-1.5">{t('title')} (English) *</label>
                                <input
                                    required
                                    value={form.title}
                                    onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                                    placeholder="e.g. How to Register New Users"
                                    className="w-full px-3 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 placeholder-amber-400/60"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-amber-800 mb-1.5">{t('title')} (Amharic)</label>
                                <input
                                    value={form.titleAm}
                                    onChange={e => setForm(f => ({ ...f, titleAm: e.target.value }))}
                                    placeholder="ርዕስ በአማርኛ"
                                    className="w-full px-3 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 placeholder-amber-400/60"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-amber-800 mb-1.5">{t('category')} *</label>
                            <select
                                required
                                value={form.category}
                                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                                className="w-full px-3 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900"
                            >
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        {/* Department */}
                        <div>
                            <label className="block text-xs font-semibold text-amber-800 mb-1.5">{t('department')} *</label>
                            {isAdmin ? (
                                <div className="relative">
                                    <select
                                        required
                                        value={dept}
                                        onChange={e => setDept(e.target.value as Department)}
                                        className="w-full px-3 py-2.5 pr-10 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 appearance-none"
                                    >
                                        {allDepts.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400 pointer-events-none" />
                                </div>
                            ) : (
                                <div className="w-full px-3 py-2.5 text-sm border border-amber-100 rounded-xl bg-amber-50/50 text-amber-900/60 flex items-center justify-between">
                                    <span>{dept}</span>
                                    <span className="text-[10px] bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">Auto-filled</span>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-amber-800 mb-1.5">{t('content')} *</label>
                            <textarea
                                required
                                value={form.content}
                                onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                                placeholder="Write the full article content here. You can use **bold** text for emphasis."
                                rows={10}
                                className="w-full px-3 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 placeholder-amber-400/60 resize-none leading-relaxed"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-amber-800 mb-1.5">
                                <span className="flex items-center gap-1"><TagIcon className="w-3 h-3" /> {t('tags')} (comma-separated)</span>
                            </label>
                            <input
                                value={form.tags}
                                onChange={e => setForm(f => ({ ...f, tags: e.target.value }))}
                                placeholder="e.g. registration, onboarding, membership"
                                className="w-full px-3 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 placeholder-amber-400/60"
                            />
                        </div>


                        <div className="flex gap-3 pt-2">
                            <Link href="/repository" className="flex-1 py-2.5 text-center border border-amber-200 text-amber-700 rounded-xl text-sm font-medium hover:bg-amber-50 transition-colors">
                                {t('cancel')}
                            </Link>
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-amber-600 text-white rounded-xl text-sm font-semibold hover:bg-amber-700 disabled:opacity-60 transition-all"
                            >
                                {saving ? (
                                    <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</span>
                                ) : (
                                    <><Send className="w-4 h-4" /> {t('submitForReview')}</>
                                )}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
