'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '../../../../lib/context/AppContext';
import { ArrowLeft, Lightbulb, Send, Sparkles } from 'lucide-react';
import { Department } from '../../../../lib/data/staff';

export default function AddLessonPage() {
    const { t, addLesson, user, staff, language } = useApp();
    const router = useRouter();
    const currentUser = user || staff[0];
    const role = user?.role || 'staff';
    const [form, setForm] = useState({ title: '', problem: '', solution: '', recommendation: '' });
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const allDepts: Department[] = ['IT Department', 'User Services', 'Circulation', 'Administration', 'External Community User'];
    const [dept, setDept] = useState<Department>(user?.department || 'IT Department');

    const isAdmin = user?.role === 'admin';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        await new Promise(r => setTimeout(r, 800));
        addLesson({
            title: form.title,
            problem: form.problem,
            solution: form.solution,
            recommendation: form.recommendation,
            author: currentUser.name,
            authorId: currentUser.id,
            department: dept as any,
            source: 'manual',
            date: new Date().toISOString().split('T')[0],
        });
        setSaving(false);
        setSaved(true);
        setTimeout(() => router.push('/lessons'), 1500);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            <Link href="/lessons" className="inline-flex items-center gap-2 text-sm text-amber-700 hover:text-amber-900 transition-colors">
                <ArrowLeft className="w-4 h-4" /> {language === 'en' ? 'Back to Lessons Learned' : 'ወደ ትምህርቶች'}
            </Link>

            <div className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-orange-50 to-white border-b border-amber-100">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow">
                        <Lightbulb className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h1 className="font-bold text-amber-950 font-serif">{t('addLesson')}</h1>
                        <p className="text-xs text-amber-600/70">
                            {language === 'en' ? 'Capture tacit knowledge from your experience' : 'ከልምድዎ ድብቅ እውቀትን ይያዙ'}
                        </p>
                    </div>
                </div>

                {saved ? (
                    <div className="p-10 text-center">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="w-8 h-8 text-emerald-600" />
                        </div>
                        <p className="font-bold text-emerald-700 text-lg">Lesson Captured!</p>
                        <p className="text-sm text-amber-700 mt-1">{role === 'admin' ? 'Now live in the system.' : 'Awaiting admin review.'}</p>
                        <p className="text-xs text-purple-600 mt-2">✨ AI structuring will be available after submission.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        {/* Title */}
                        <div>
                            <label className="block text-xs font-semibold text-amber-800 mb-1.5">{t('title')} *</label>
                            <input
                                required
                                value={form.title}
                                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                                placeholder={language === 'en' ? 'Brief title of the lesson...' : 'ትምህርቱን አጭር ርዕስ...'}
                                className="w-full px-3 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 placeholder-amber-400/60"
                            />
                        </div>

                        {/* Department */}
                        <div>
                            <label className="block text-xs font-semibold text-amber-800 mb-1.5">{t('department')} *</label>
                            {isAdmin ? (
                                <select
                                    required
                                    value={dept}
                                    onChange={e => setDept(e.target.value as Department)}
                                    className="w-full px-3 py-2.5 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900"
                                >
                                    {allDepts.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            ) : (
                                <div className="w-full px-3 py-2.5 text-sm border border-amber-100 rounded-xl bg-amber-50/50 text-amber-900/60 flex items-center justify-between">
                                    <span>{dept}</span>
                                    <span className="text-[10px] bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">Auto-filled</span>
                                </div>
                            )}
                        </div>

                        {/* Problem */}
                        <div>
                            <label className="block text-xs font-semibold text-red-700 mb-1.5">⚠️ {t('problem')} *</label>
                            <textarea
                                required
                                value={form.problem}
                                onChange={e => setForm(f => ({ ...f, problem: e.target.value }))}
                                placeholder={language === 'en' ? 'Describe the problem or challenge you encountered...' : 'ያጋጠምዎትን ችግር ወይም ፈተና ይግለጹ...'}
                                rows={3}
                                className="w-full px-3 py-2.5 text-sm border border-red-200 rounded-xl outline-none focus:border-red-400 bg-red-50/30 text-amber-900 placeholder-amber-400/60 resize-none leading-relaxed"
                            />
                        </div>

                        {/* Solution */}
                        <div>
                            <label className="block text-xs font-semibold text-emerald-700 mb-1.5">✅ {t('solution')} *</label>
                            <textarea
                                required
                                value={form.solution}
                                onChange={e => setForm(f => ({ ...f, solution: e.target.value }))}
                                placeholder={language === 'en' ? 'What solution did you apply? What worked?' : 'ምን መፍትሔ ተጠቀሙ? ምን ሰራ?'}
                                rows={3}
                                className="w-full px-3 py-2.5 text-sm border border-emerald-200 rounded-xl outline-none focus:border-emerald-400 bg-emerald-50/30 text-amber-900 placeholder-amber-400/60 resize-none leading-relaxed"
                            />
                        </div>

                        {/* Recommendation */}
                        <div>
                            <label className="block text-xs font-semibold text-blue-700 mb-1.5">💡 {t('recommendation')} *</label>
                            <textarea
                                required
                                value={form.recommendation}
                                onChange={e => setForm(f => ({ ...f, recommendation: e.target.value }))}
                                placeholder={language === 'en' ? 'What would you recommend to others facing the same situation?' : 'ተመሳሳይ ሁኔታ ለሚያጋጥማቸው ሌሎች ምን ይመክሩ?'}
                                rows={3}
                                className="w-full px-3 py-2.5 text-sm border border-blue-200 rounded-xl outline-none focus:border-blue-400 bg-blue-50/30 text-amber-900 placeholder-amber-400/60 resize-none leading-relaxed"
                            />
                        </div>

                        {/* AI Note */}
                        <div className="flex items-start gap-3 p-4 bg-purple-50 border border-purple-100 rounded-xl">
                            <Sparkles className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                            <p className="text-xs text-purple-700 leading-relaxed">
                                <strong>AI Insight:</strong> After submission, use the &quot;AI Structure&quot; button to automatically extract the root cause and best practice from your lesson.
                            </p>
                        </div>


                        <div className="flex gap-3 pt-1">
                            <Link href="/lessons" className="flex-1 py-2.5 text-center border border-amber-200 text-amber-700 rounded-xl text-sm font-medium hover:bg-amber-50 transition-colors">
                                {t('cancel')}
                            </Link>
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl text-sm font-semibold hover:from-orange-700 hover:to-amber-700 disabled:opacity-60 transition-all shadow"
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
