'use client';
import { useState, useRef, useEffect } from 'react';
import { Bell, Menu, MessageSquare, Languages, Shield, User, ChevronDown, Check, BookMarked } from 'lucide-react';
import { useApp } from '../../lib/context/AppContext';

interface NavbarProps {
    onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
    const { t, language, toggleLanguage, role, notifications, unreadCount, markNotificationRead, markAllNotificationsRead, showChat, setShowChat, unreadChatCount } = useApp();
    const [showNotifications, setShowNotifications] = useState(false);
    const notifRef = useRef<HTMLDivElement>(null);
    const roleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const typeIcon: Record<string, string> = {
        article_added: '📚', lesson_shared: '💡', content_approved: '✅',
        new_message: '💬', mention: '@', recommendation: '🔮', content_rejected: '⚠️',
    };

    return (
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-amber-100 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30 shadow-sm">
            {/* Left */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-lg text-amber-800 hover:bg-amber-50 transition-colors"
                >
                    <Menu className="w-5 h-5" />
                </button>
                <div className="hidden lg:flex items-center gap-2">
                    <BookMarked className="w-5 h-5 text-amber-700" />
                    <span className="font-serif font-bold text-amber-900 text-lg">Abrehot Knowledge Hub</span>
                </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
                {/* Language Toggle */}
                <button
                    onClick={toggleLanguage}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-amber-700 hover:bg-amber-50 border border-amber-200 transition-all"
                    title="Toggle Language / ቋንቋ ቀይር"
                >
                    <Languages className="w-4 h-4" />
                    <span className="hidden sm:inline">{language === 'en' ? 'አማርኛ' : 'English'}</span>
                </button>

                {/* Chat Button */}
                <button
                    onClick={() => setShowChat(!showChat)}
                    className={`relative p-2.5 rounded-xl transition-all ${showChat ? 'bg-amber-100 text-amber-700' : 'text-amber-600 hover:bg-amber-50'
                        }`}
                    title={t('chat')}
                >
                    <MessageSquare className="w-5 h-5" />
                    {unreadChatCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                            {unreadChatCount}
                        </span>
                    )}
                </button>

                {/* Notifications Bell */}
                <div className="relative" ref={notifRef}>
                    <button
                        onClick={() => setShowNotifications(v => !v)}
                        className={`relative p-2.5 rounded-xl transition-all ${showNotifications ? 'bg-amber-100 text-amber-700' : 'text-amber-600 hover:bg-amber-50'
                            }`}
                    >
                        <Bell className="w-5 h-5" />
                        {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-0.5">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border border-amber-100 overflow-hidden z-50">
                            <div className="flex items-center justify-between px-4 py-3 border-b border-amber-50 bg-amber-50/50">
                                <span className="font-semibold text-amber-900 text-sm">{t('notifications')}</span>
                                <button onClick={markAllNotificationsRead} className="text-xs text-amber-600 hover:text-amber-800 transition-colors">
                                    {t('markAllRead')}
                                </button>
                            </div>
                            <div className="max-h-80 overflow-y-auto divide-y divide-amber-50">
                                {notifications.slice(0, 8).map(n => (
                                    <div
                                        key={n.id}
                                        onClick={() => markNotificationRead(n.id)}
                                        className={`flex gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-amber-50/50 ${!n.read ? 'bg-amber-50/30' : ''}`}
                                    >
                                        <span className="text-lg shrink-0 mt-0.5">{typeIcon[n.type] || '🔔'}</span>
                                        <div className="min-w-0">
                                            <p className="text-xs font-semibold text-amber-900 truncate">{n.title}</p>
                                            <p className="text-[11px] text-amber-700/70 mt-0.5 leading-relaxed line-clamp-2">{n.message}</p>
                                            <p className="text-[10px] text-amber-400 mt-1">{n.time}</p>
                                        </div>
                                        {!n.read && <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0 mt-1.5" />}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Role Indicator (non-clickable) */}
                <div className="relative">
                    <div
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium border transition-all ${role === 'admin'
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : role === 'external'
                                ? 'bg-purple-50 text-purple-800 border-purple-200'
                                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            }`}
                    >
                        {role === 'admin' ? <Shield className="w-4 h-4" /> : role === 'external' ? <User className="w-4 h-4" /> : <User className="w-4 h-4" />}
                        <span className="hidden sm:inline capitalize">{role === 'admin' ? t('admin') : role === 'external' ? (language === 'en' ? 'Community' : 'ማህበረሰብ') : t('staff')}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
