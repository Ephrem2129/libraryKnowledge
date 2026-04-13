'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../../components/layout/Sidebar';
import Navbar from '../../components/layout/Navbar';
import ChatPanel from '../../components/chat/ChatPanel';
import { useApp } from '../../lib/context/AppContext';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { user } = useApp();
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        if (!user) {
            router.push('/');
        }
    }, [user, router]);

    if (!user) return null;

    return (
        <div className="flex h-screen overflow-hidden bg-[#FFFBF5]">
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 overflow-y-auto ethiopian-pattern">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                        {children}
                    </div>
                </main>
            </div>
            <ChatPanel />
        </div>
    );
}
