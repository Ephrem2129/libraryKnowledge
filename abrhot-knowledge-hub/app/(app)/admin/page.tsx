'use client';
import { useState } from 'react';
import { useApp } from '../../../lib/context/AppContext';
import { Settings, Users, Tag, Shield, Check, X, Trash2, Edit, Plus, Database, Upload } from 'lucide-react';
import { categories } from '../../../lib/data/articles';
import IngestionModal from '../../../components/admin/IngestionModal';

type Tab = 'users' | 'categories' | 'moderation' | 'ingestion' | 'published';

export default function AdminPanelPage() {
    const { t, staff, articles, lessons, approveArticle, rejectArticle, deleteArticle, deleteLesson, role, language } = useApp();
    const [activeTab, setActiveTab] = useState<Tab>('moderation');
    const [catList, setCatList] = useState([...categories]);
    const [newCat, setNewCat] = useState('');
    const [showIngest, setShowIngest] = useState(false);

    const saveCategories = async () => {
        try {
            const response = await fetch('/api/save-categories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ categories: catList }),
            });
            if (response.ok) {
                alert('Categories saved successfully!');
            }
        } catch (error) {
            console.error('Failed to save categories:', error);
            alert('Failed to save categories');
        }
    };

    if (role !== 'admin') {
        return (
            <div className="text-center py-20">
                <Shield className="w-16 h-16 mx-auto text-amber-300 mb-4" />
                <h2 className="text-2xl font-bold text-amber-950 font-serif mb-2">Admin Access Required</h2>
                <p className="text-amber-700/70 text-sm max-w-sm mx-auto">
                    You need admin privileges to access this panel. Use the role switcher in the top navigation to switch to Admin mode.
                </p>
            </div>
        );
    }

    const pendingArticles = articles.filter(a => a.status === 'pending');
    const pendingLessons = lessons.filter(l => l.status === 'pending');
    const publishedArticles = articles.filter(a => a.status === 'approved' || a.status === 'published');
    const publishedLessons = lessons.filter(l => l.status === 'approved' || l.status === 'published');
    const admins = staff.filter(s => s.role === 'admin');
    const staffUsers = staff.filter(s => s.role === 'staff');

    const tabs: { id: Tab; label: string; icon: typeof Settings; count?: number }[] = [
        { id: 'moderation', label: t('moderation'), icon: Shield, count: pendingArticles.length + pendingLessons.length },
        { id: 'published', label: 'Published Content', icon: Check, count: publishedArticles.length + publishedLessons.length },
        { id: 'users', label: t('users'), icon: Users },
        { id: 'categories', label: t('categories'), icon: Tag },
        { id: 'ingestion', label: t('bulkIngestion'), icon: Database },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-amber-950 font-serif">{t('adminPanelTitle')}</h1>
                <p className="text-amber-700/60 mt-1 text-sm">
                    {language === 'en' ? 'Manage content, users, and system configuration' : 'ይዘት፣ ተጠቃሚዎች እና የስርዓት ውቅር ያስተዳድሩ'}
                </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-2 border-b border-amber-100">
                {tabs.map(({ id, label, icon: Icon, count }) => (
                    <button
                        key={id}
                        onClick={() => setActiveTab(id)}
                        className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${activeTab === id
                            ? 'border-amber-600 text-amber-800'
                            : 'border-transparent text-amber-600/60 hover:text-amber-700'
                            }`}
                    >
                        <Icon className="w-4 h-4" />
                        {label}
                        {count !== undefined && count > 0 && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded-full">{count}</span>
                        )}
                    </button>
                ))}
            </div>

            {/* Moderation Tab */}
            {activeTab === 'moderation' && (
                <div className="space-y-4">
                    {pendingArticles.length + pendingLessons.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-2xl border border-amber-100">
                            <Check className="w-10 h-10 mx-auto text-emerald-400 mb-3" />
                            <p className="font-medium text-emerald-700">All content is up to date!</p>
                            <p className="text-sm text-amber-500/70 mt-1">No pending moderation items.</p>
                        </div>
                    ) : (
                        <>
                            {pendingArticles.length > 0 && (
                                <div>
                                    <h2 className="font-bold text-amber-900 font-serif mb-3">📚 Pending Articles ({pendingArticles.length})</h2>
                                    <div className="space-y-3">
                                        {pendingArticles.map(a => (
                                            <div key={a.id} className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5 flex items-start gap-4">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-semibold text-amber-950 text-sm font-serif mb-0.5">{a.title}</h3>
                                                    <p className="text-xs text-amber-500/70">{a.author} · {a.category} · {a.date}</p>
                                                    <p className="text-xs text-amber-700/60 mt-2 line-clamp-2 leading-relaxed">
                                                        {a.content.replace(/\*\*/g, '').substring(0, 180)}...
                                                    </p>
                                                </div>
                                                <div className="flex gap-2 shrink-0">
                                                    <button
                                                        onClick={() => approveArticle(a.id)}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-medium hover:bg-emerald-700 transition-colors"
                                                    >
                                                        <Check className="w-3.5 h-3.5" /> {t('approve')}
                                                    </button>
                                                    <button
                                                        onClick={() => rejectArticle(a.id)}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white rounded-xl text-xs font-medium hover:bg-red-700 transition-colors"
                                                    >
                                                        <X className="w-3.5 h-3.5" /> {t('reject')}
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Delete this article permanently?')) {
                                                                deleteArticle(a.id);
                                                            }
                                                        }}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-600 text-white rounded-xl text-xs font-medium hover:bg-gray-700 transition-colors"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {pendingLessons.length > 0 && (
                                <div>
                                    <h2 className="font-bold text-amber-900 font-serif mb-3">💡 Pending Lessons ({pendingLessons.length})</h2>
                                    <div className="space-y-3">
                                        {pendingLessons.map(l => (
                                            <div key={l.id} className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5 flex items-start gap-4">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-semibold text-amber-950 text-sm font-serif mb-0.5">{l.title}</h3>
                                                    <p className="text-xs text-amber-500/70">{l.author} · {l.department} · {l.date}</p>
                                                    <p className="text-xs text-amber-700/60 mt-2 line-clamp-2 leading-relaxed">{l.problem}</p>
                                                </div>
                                                <div className="flex gap-2 shrink-0">
                                                    <button
                                                        onClick={async () => {
                                                            try {
                                                                const response = await fetch('/api/update-status', {
                                                                    method: 'POST',
                                                                    headers: { 'Content-Type': 'application/json' },
                                                                    body: JSON.stringify({ id: l.id, type: 'lesson', status: 'approved' }),
                                                                });
                                                                if (response.ok) window.location.reload();
                                                            } catch (error) {
                                                                console.error('Failed to approve lesson:', error);
                                                            }
                                                        }}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-medium hover:bg-emerald-700 transition-colors"
                                                    >
                                                        <Check className="w-3.5 h-3.5" /> {t('approve')}
                                                    </button>
                                                    <button
                                                        onClick={async () => {
                                                            try {
                                                                const response = await fetch('/api/update-status', {
                                                                    method: 'POST',
                                                                    headers: { 'Content-Type': 'application/json' },
                                                                    body: JSON.stringify({ id: l.id, type: 'lesson', status: 'rejected' }),
                                                                });
                                                                if (response.ok) window.location.reload();
                                                            } catch (error) {
                                                                console.error('Failed to reject lesson:', error);
                                                            }
                                                        }}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white rounded-xl text-xs font-medium hover:bg-red-700 transition-colors"
                                                    >
                                                        <X className="w-3.5 h-3.5" /> {t('reject')}
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Delete this lesson permanently?')) {
                                                                deleteLesson(l.id);
                                                            }
                                                        }}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-600 text-white rounded-xl text-xs font-medium hover:bg-gray-700 transition-colors"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}

            {/* Published Content Tab */}
            {activeTab === 'published' && (
                <div className="space-y-4">
                    {publishedArticles.length + publishedLessons.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-2xl border border-amber-100">
                            <p className="font-medium text-amber-700">No published content yet.</p>
                        </div>
                    ) : (
                        <>
                            {publishedArticles.length > 0 && (
                                <div>
                                    <h2 className="font-bold text-amber-900 font-serif mb-3">📚 Published Articles ({publishedArticles.length})</h2>
                                    <div className="space-y-3">
                                        {publishedArticles.map(a => (
                                            <div key={a.id} className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5 flex items-start gap-4">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-semibold text-amber-950 text-sm font-serif mb-0.5">{a.title}</h3>
                                                    <p className="text-xs text-amber-500/70">{a.author} · {a.category} · {a.date}</p>
                                                    <p className="text-xs text-amber-700/60 mt-2 line-clamp-2 leading-relaxed">
                                                        {a.content.replace(/\*\*/g, '').substring(0, 180)}...
                                                    </p>
                                                </div>
                                                <div className="flex gap-2 shrink-0">
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Delete this article permanently? This cannot be undone.')) {
                                                                deleteArticle(a.id);
                                                            }
                                                        }}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white rounded-xl text-xs font-medium hover:bg-red-700 transition-colors"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" /> Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {publishedLessons.length > 0 && (
                                <div>
                                    <h2 className="font-bold text-amber-900 font-serif mb-3">💡 Published Lessons ({publishedLessons.length})</h2>
                                    <div className="space-y-3">
                                        {publishedLessons.map(l => (
                                            <div key={l.id} className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5 flex items-start gap-4">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-semibold text-amber-950 text-sm font-serif mb-0.5">{l.title}</h3>
                                                    <p className="text-xs text-amber-500/70">{l.author} · {l.department} · {l.date}</p>
                                                    <p className="text-xs text-amber-700/60 mt-2 line-clamp-2 leading-relaxed">{l.problem}</p>
                                                </div>
                                                <div className="flex gap-2 shrink-0">
                                                    <button
                                                        onClick={() => {
                                                            if (confirm('Delete this lesson permanently? This cannot be undone.')) {
                                                                deleteLesson(l.id);
                                                            }
                                                        }}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white rounded-xl text-xs font-medium hover:bg-red-700 transition-colors"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" /> Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
                <div className="space-y-4">
                    {/* Summary stats */}
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { label: 'Total Staff', value: staff.length, color: 'text-amber-700' },
                            { label: 'Admins', value: admins.length, color: 'text-purple-700' },
                            { label: 'Staff', value: staffUsers.length, color: 'text-emerald-700' },
                        ].map(({ label, value, color }) => (
                            <div key={label} className="bg-white rounded-xl border border-amber-100 p-4 text-center shadow-sm">
                                <p className={`text-2xl font-bold font-serif ${color}`}>{value}</p>
                                <p className="text-xs text-amber-600/70 mt-0.5">{label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Users table */}
                    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-amber-50/50 border-b border-amber-100">
                                    <tr>
                                        {['Name', 'Department', 'Title', 'Role', 'Contributions', 'Actions'].map(h => (
                                            <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-amber-800">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-amber-50">
                                    {staff.map(s => (
                                        <tr key={s.id} className="hover:bg-amber-50/30 transition-colors">
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0" style={{ backgroundColor: s.avatarColor }}>
                                                        {s.initials}
                                                    </div>
                                                    <span className="font-medium text-amber-900 text-xs">{s.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-xs text-amber-700/70">{s.department}</td>
                                            <td className="px-4 py-3 text-xs text-amber-700/70 max-w-[150px] truncate">{s.title}</td>
                                            <td className="px-4 py-3">
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${s.role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                                    {s.role}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-xs text-amber-700/70">{s.articlesContributed + s.lessonsShared}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex gap-1">
                                                    <button className="p-1.5 rounded-lg bg-amber-50 border border-amber-100 text-amber-600 hover:bg-amber-100 transition-colors">
                                                        <Edit className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Categories Tab */}
            {activeTab === 'categories' && (
                <div className="space-y-4">
                    <div className="bg-white rounded-2xl border border-amber-100 shadow-sm p-5">
                        <h2 className="font-bold text-amber-950 font-serif mb-4">{t('manageCategories')}</h2>
                        <div className="space-y-2 mb-5">
                            {catList.map((cat, i) => (
                                <div key={cat} className="flex items-center justify-between px-4 py-3 bg-amber-50/40 rounded-xl border border-amber-100">
                                    <div className="flex items-center gap-3">
                                        <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-800 text-[10px] font-bold flex items-center justify-center">
                                            {i + 1}
                                        </span>
                                        <span className="text-sm font-medium text-amber-900">{cat}</span>
                                        <span className="text-xs text-amber-500/60">
                                            ({articles.filter(a => a.category === cat).length} articles)
                                        </span>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="p-1.5 rounded-lg bg-white border border-amber-100 text-amber-600 hover:bg-amber-50 transition-colors">
                                            <Edit className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                            onClick={() => setCatList(prev => prev.filter(c => c !== cat))}
                                            className="p-1.5 rounded-lg bg-white border border-red-100 text-red-500 hover:bg-red-50 transition-colors"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* Add new category */}
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={newCat}
                                onChange={e => setNewCat(e.target.value)}
                                onKeyDown={e => {
                                    if (e.key === 'Enter' && newCat.trim()) {
                                        setCatList(prev => [...prev, newCat.trim()]);
                                        setNewCat('');
                                    }
                                }}
                                placeholder="New category name..."
                                className="flex-1 px-3 py-2 text-sm border border-amber-200 rounded-xl outline-none focus:border-amber-400 bg-amber-50/30"
                            />
                            <button
                                onClick={() => { if (newCat.trim()) { setCatList(prev => [...prev, newCat.trim()]); setNewCat(''); } }}
                                className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-medium hover:bg-amber-700 transition-colors"
                            >
                                <Plus className="w-4 h-4" /> {t('add')}
                            </button>
                        </div>
                        {/* Save categories button */}
                        <button
                            onClick={saveCategories}
                            className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors"
                        >
                            <Check className="w-4 h-4" /> Save Categories to File
                        </button>
                    </div>
                </div>
            )}

            {/* Ingestion Tab */}
            {activeTab === 'ingestion' && (
                <div className="space-y-4">
                    <div className="bg-white rounded-3xl border border-amber-100 shadow-sm p-8 text-center bg-gradient-to-br from-white to-amber-50/30">
                        <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <Database className="w-10 h-10 text-amber-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-amber-950 font-serif mb-3">{t('bulkIngestion')}</h2>
                        <p className="text-amber-700/70 text-sm max-w-md mx-auto mb-8 leading-relaxed">
                            Import large datasets of knowledge articles or lessons learned directly into the AKH repository.
                            Supported formats: JSON and CSV.
                        </p>
                        <button
                            onClick={() => setShowIngest(true)}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-amber-600 text-white rounded-2xl font-bold shadow-lg shadow-amber-900/20 hover:bg-amber-700 transition-all font-serif"
                        >
                            <Upload className="w-5 h-5" /> Launch Ingestion Workbench
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm">
                            <h3 className="font-bold text-amber-900 text-sm mb-3">Recent Imports</h3>
                            <p className="text-xs text-amber-500/60 italic">No recent batch imports detected in this session.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-sm">
                            <h3 className="font-bold text-amber-900 text-sm mb-3">Import Guidelines</h3>
                            <ul className="text-xs text-amber-700/70 space-y-2 list-disc pl-4">
                                <li>Ensure `title` and `content` fields are present.</li>
                                <li>Specify `category` for articles.</li>
                                <li>CSV headers must match KMS schema names.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {showIngest && <IngestionModal onClose={() => setShowIngest(false)} />}
        </div>
    );
}
