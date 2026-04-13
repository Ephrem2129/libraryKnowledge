'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '../../lib/context/AppContext';
import {
    LayoutDashboard, BookOpen, Lightbulb, Search, Users, Settings,
    MessageSquare, X, ChevronRight, Star, BookMarked, BarChart3, LogIn
} from 'lucide-react';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
    const pathname = usePathname();
    const { t, user, logout } = useApp();
    const role = user?.role || 'staff';

    const navItems = [
        { href: '/dashboard', label: t('dashboard'), icon: LayoutDashboard },
        { href: '/repository', label: t('knowledgeRepository'), icon: BookOpen },
        { href: '/lessons', label: t('lessonsLearned'), icon: Lightbulb },
        { href: '/discovery', label: t('knowledgeDiscovery'), icon: Search },
        { href: '/experts', label: t('expertLocator'), icon: Users },
        ...(role === 'admin' ? [
            { href: '/analytics', label: t('intelligence'), icon: BarChart3 },
            { href: '/admin', label: t('adminPanel'), icon: Settings }
        ] : []),
    ];

    return (
        <>
            {/* Overlay for mobile */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 h-full z-50
        w-64 flex flex-col
        bg-gradient-to-b from-[#2C1810] to-[#1A0F08]
        text-amber-50 shadow-2xl
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:relative lg:z-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>
                {/* Logo */}
                <div className="flex items-center justify-between px-5 py-5 border-b border-amber-900/40">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg">
                            <BookMarked className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="font-bold text-amber-200 text-sm leading-none font-serif">AKH</p>
                            <p className="text-[10px] text-amber-400/80 leading-tight mt-0.5">Abrehot Knowledge Hub</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="lg:hidden text-amber-400 hover:text-amber-200 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Role badge */}
                <div className="px-5 py-3">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium w-fit ${role === 'admin'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        }`}>
                        <Star className="w-3 h-3" />
                        {role === 'admin' ? t('admin') : t('staff')}
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
                    {navItems.map(({ href, label, icon: Icon }) => {
                        const isActive = pathname === href || pathname.startsWith(href + '/');
                        return (
                            <Link
                                key={href}
                                href={href}
                                onClick={onClose}
                                className={`
                  flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-200 group relative
                  ${isActive
                                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                        : 'text-amber-100/70 hover:bg-white/5 hover:text-amber-200'
                                    }
                `}
                            >
                                <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-amber-400' : ''}`} />
                                <span className="truncate">{label}</span>
                                {isActive && <ChevronRight className="w-3 h-3 ml-auto text-amber-500" />}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout and Profile */}
                <div className="p-4 border-t border-amber-900/40 space-y-4">
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-amber-100/60 hover:text-red-400 hover:bg-white/5 transition-all font-bold text-[10px] uppercase tracking-[0.2em] group"
                    >
                        <LogIn className="w-4 h-4 transform rotate-180 group-hover:-translate-x-1 transition-transform" />
                        Sign Out
                    </button>

                    <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white text-[10px] font-black shrink-0">
                            {user?.initials || '??'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] font-black text-amber-100 truncate uppercase tracking-wider">{user?.name || 'Guest User'}</p>
                            <p className="text-[9px] text-amber-100/40 truncate font-bold uppercase tracking-widest">{user?.department || 'Visitor'}</p>
                        </div>
                    </div>
                </div>

                {/* Bottom info */}
                <div className="px-5 py-2">
                    <p className="text-[8px] text-amber-100/20 text-center uppercase tracking-widest">
                        Abrehot Knowledge Hub v2.0
                    </p>
                </div>
            </aside>
        </>
    );
}
