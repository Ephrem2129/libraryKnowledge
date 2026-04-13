'use client';
import { useState } from 'react';
import { X, Sparkles, BookOpen, Lightbulb } from 'lucide-react';
import { useApp } from '../../lib/context/AppContext';
import { ChatConversation } from '../../lib/data/chats';
import { useRouter } from 'next/navigation';

interface Props {
    conversation: ChatConversation;
    onClose: () => void;
}

export default function ConvertKnowledgeModal({ conversation, onClose }: Props) {
    const { t, addArticle, addLesson, staff, user } = useApp();
    const router = useRouter();
    const currentUser = user || staff[0];
    const role = user?.role || 'staff';
    const summary = conversation.messages.map(m => `${m.senderName}: ${m.content}`).join('\n');
    const autoTitle = conversation.title;

    // Auto-detect department based on chat title/content
    const detectDept = () => {
        const text = (conversation.title + " " + conversation.messages.map(m => m.content).join(" ")).toLowerCase();
        if (text.includes('it') || text.includes('system') || text.includes('digital') || text.includes('e-library')) return 'IT Department';
        if (text.includes('registration') || text.includes('reference') || text.includes('patron')) return 'User Services';
        if (text.includes('community') || text.includes('outreach') || text.includes('program')) return 'External Community User';
        if (text.includes('circulation') || text.includes('lend') || text.includes('book')) return 'Circulation';
        return currentUser?.department || 'Administration';
    };

    const [type, setType] = useState<'article' | 'lesson'>('article');
    const [saved, setSaved] = useState(false);
    const [selectedDept, setSelectedDept] = useState<any>(detectDept());
    const [selectedAuthorId, setSelectedAuthorId] = useState(currentUser?.id || staff[0].id);

    const handleSave = () => {
        const author = staff.find(s => s.id === selectedAuthorId) || currentUser;

        if (type === 'article') {
            addArticle({
                title: autoTitle,
                titleAm: autoTitle,
                category: 'Reference Services',
                department: selectedDept as any,
                source: 'chat',
                content: `### Objective\nAuto-converted from staff collaboration on ${new Date().toLocaleDateString()}.\n\n### Summary\n${summary}\n\n### Findings\nThis content is pending community verification and administrative approval.`,
                author: author.name,
                authorId: author.id,
                date: new Date().toISOString().split('T')[0],
                tags: ['chat-converted', 'collaboration', selectedDept.toLowerCase()],
            });
        } else {
            addLesson({
                title: autoTitle,
                problem: `Identified during chat: ${conversation.title}`,
                solution: conversation.messages.slice(-2).map(m => m.content).join(' — '),
                recommendation: 'Lesson captured from live collaboration. Review for long-term policy integration.',
                author: author.name,
                authorId: author.id,
                department: selectedDept as any,
                source: 'chat',
                date: new Date().toISOString().split('T')[0],
            });
        }
        setSaved(true);
        setTimeout(() => {
            onClose();
            router.push(type === 'article' ? '/repository' : '/lessons');
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        <span className="font-semibold">{t('convertTitle')}</span>
                    </div>
                    <button onClick={onClose} className="text-amber-200 hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6">
                    {!saved ? (
                        <>
                            <p className="text-sm text-amber-700 mb-4 leading-relaxed">
                                This discussion will be converted into structured knowledge and added to the repository for future reuse.
                            </p>

                            {/* Metadata Selection */}
                            <div className="grid grid-cols-2 gap-3 mb-5">
                                <div>
                                    <label className="text-[10px] font-bold text-amber-900/40 uppercase mb-1 block">Department</label>
                                    <select
                                        value={selectedDept}
                                        onChange={(e) => setSelectedDept(e.target.value)}
                                        className="w-full px-2 py-1.5 text-xs border border-amber-200 rounded-lg outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 font-medium"
                                    >
                                        {['IT Department', 'User Services', 'Circulation', 'Administration', 'External Community User'].map(d => (
                                            <option key={d} value={d}>{d}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-amber-900/40 uppercase mb-1 block">Primary Author</label>
                                    <select
                                        value={selectedAuthorId}
                                        onChange={(e) => setSelectedAuthorId(e.target.value)}
                                        className="w-full px-2 py-1.5 text-xs border border-amber-200 rounded-lg outline-none focus:border-amber-400 bg-amber-50/30 text-amber-900 font-medium"
                                    >
                                        {staff.map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Auto-filled Summary */}
                            <div className="bg-amber-100/50 rounded-xl p-3 mb-5 border border-amber-200/50">
                                <p className="text-[10px] font-black text-amber-800/40 uppercase mb-2 flex items-center gap-1">
                                    <Sparkles className="w-2.5 h-2.5" /> AI-Detected Discussion Summary
                                </p>
                                <p className="text-xs text-amber-900/80 line-clamp-3 leading-relaxed italic">"{summary.slice(0, 150)}..."</p>
                            </div>

                            {/* Type selector */}
                            <p className="text-sm font-semibold text-amber-900 mb-3">Save as:</p>
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <button
                                    onClick={() => setType('article')}
                                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${type === 'article' ? 'border-amber-500 bg-amber-50' : 'border-amber-100 hover:border-amber-300'
                                        }`}
                                >
                                    <BookOpen className={`w-6 h-6 ${type === 'article' ? 'text-amber-600' : 'text-amber-400'}`} />
                                    <span className="text-xs font-medium text-amber-900">{t('saveAsArticle')}</span>
                                </button>
                                <button
                                    onClick={() => setType('lesson')}
                                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${type === 'lesson' ? 'border-amber-500 bg-amber-50' : 'border-amber-100 hover:border-amber-300'
                                        }`}
                                >
                                    <Lightbulb className={`w-6 h-6 ${type === 'lesson' ? 'text-amber-600' : 'text-amber-400'}`} />
                                    <span className="text-xs font-medium text-amber-900">{t('saveAsLesson')}</span>
                                </button>
                            </div>

                            <div className="flex gap-3">
                                <button onClick={onClose} className="flex-1 py-2.5 border border-amber-200 rounded-xl text-sm text-amber-700 hover:bg-amber-50 transition-colors">
                                    {t('cancel')}
                                </button>
                                <button onClick={handleSave} className="flex-1 py-2.5 bg-amber-600 text-white rounded-xl text-sm font-semibold hover:bg-amber-700 transition-colors">
                                    {t('save')} →
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Sparkles className="w-8 h-8 text-emerald-600" />
                            </div>
                            <p className="font-semibold text-emerald-700 text-lg mb-1">Knowledge Preserved! ✨</p>
                            <p className="text-sm text-amber-700">Redirecting to the {type === 'article' ? 'Knowledge Repository' : 'Lessons Learned'} page...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
