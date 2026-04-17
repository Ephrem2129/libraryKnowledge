'use client';
import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { translations, Language, TranslationKey } from '../i18n/translations';
import { Article } from '../data/articles';
import { Lesson } from '../data/lessons';
import { staff as initialStaff, StaffMember } from '../data/staff';
import { initialNotifications, Notification } from '../data/notifications';
import { initialChats, ChatConversation, ChatMessage } from '../data/chats';
import { Department } from '../data/staff';

export type Role = 'admin' | 'staff' | 'external';

export interface User {
    id: string;
    email: string;
    name: string;
    role: Role;
    department: Department;
    initials: string;
    avatarColor: string;
}

interface AppContextType {
    // Auth & Identity
    user: User | null;
    login: (email: string, department: Department, role: Role) => void;
    logout: () => void;
    language: Language;
    toggleLanguage: () => void;
    t: (key: TranslationKey) => string;
    // Data
    articles: Article[];
    lessons: Lesson[];
    staff: StaffMember[];
    notifications: Notification[];
    chats: ChatConversation[];
    // Actions
    approveArticle: (id: string) => void;
    rejectArticle: (id: string) => void;
    deleteArticle: (id: string) => void;
    deleteLesson: (id: string) => void;
    addArticle: (article: Omit<Article, 'id' | 'views' | 'rating' | 'status'>) => void;
    addLesson: (lesson: Omit<Lesson, 'id' | 'status'>) => void;
    ingestKnowledge: (items: any[], type: 'article' | 'lesson') => void;
    addAiStructure: (id: string) => void;
    refreshData: () => Promise<void>;
    markNotificationRead: (id: string) => void;
    markAllNotificationsRead: () => void;
    sendChatMessage: (conversationId: string, content: string, senderId: string) => void;
    addChatConversation: (title: string, firstMessage: string, type: 'inter' | 'cross') => void;
    unreadCount: number;
    unreadChatCount: number;
    role: Role | null;
    // UI
    showChat: boolean;
    setShowChat: (show: boolean) => void;
    activeChatId: string | null;
    setActiveChatId: (id: string | null) => void;
    startConversationWith: (staffId: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [language, setLanguage] = useState<Language>('en');
    const [articles, setArticles] = useState<Article[]>([]);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [staff] = useState<StaffMember[]>(initialStaff);
    const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
    const [chats, setChats] = useState<ChatConversation[]>(initialChats);
    const [showChat, setShowChat] = useState(false);
    const [activeChatId, setActiveChatId] = useState<string | null>('c1');
    const [dataLoaded, setDataLoaded] = useState(false);

    // Load data from files on mount
    const refreshData = useCallback(async () => {
        try {
            const response = await fetch('/api/load-data');
            if (response.ok) {
                const data = await response.json();
                setArticles(data.articles || []);
                setLessons(data.lessons || []);
                setDataLoaded(true);
            }
        } catch (error) {
            console.error('Failed to load data:', error);
            setDataLoaded(true);
        }
    }, []);

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    const login = (email: string, department: Department, role: Role) => {
        const found = staff.find(s => s.email === email) || staff[0];
        setUser({
            id: found.id,
            email: email,
            name: found.name,
            role: role,
            department: department,
            initials: found.initials,
            avatarColor: found.avatarColor
        });
    };

    const logout = () => {
        setUser(null);
    };

    const t = useCallback((key: TranslationKey): string => {
        return translations[language][key] as string;
    }, [language]);

    const toggleLanguage = () => setLanguage(l => l === 'en' ? 'am' : 'en');

    const approveArticle = async (id: string) => {
        const article = articles.find(a => a.id === id);
        try {
            const response = await fetch('/api/update-status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, type: 'article', status: 'approved' }),
            });
            if (response.ok) {
                await refreshData();
                setNotifications(prev => [{
                    id: `n_${Date.now()}`,
                    type: 'content_approved',
                    category: 'knowledge',
                    priority: 'high',
                    title: 'Content Approved',
                    message: `"${article?.title}" has been approved and is now live in the Knowledge Repository.`,
                    time: 'Just now',
                    read: false,
                    actor: 'Admin',
                }, ...prev]);
            }
        } catch (error) {
            console.error('Failed to approve article:', error);
        }
    };

    const rejectArticle = async (id: string) => {
        const article = articles.find(a => a.id === id);
        try {
            const response = await fetch('/api/update-status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, type: 'article', status: 'rejected' }),
            });
            if (response.ok) {
                await refreshData();
                setNotifications(prev => [{
                    id: `n_${Date.now()}`,
                    type: 'content_rejected',
                    category: 'knowledge',
                    priority: 'high',
                    title: 'Content Rejected',
                    message: `"${article?.title}" was rejected and needs revision. Please check feedback.`,
                    time: 'Just now',
                    read: false,
                    actor: 'Admin',
                }, ...prev]);
            }
        } catch (error) {
            console.error('Failed to reject article:', error);
        }
    };

    const deleteArticle = async (id: string) => {
        const article = articles.find(a => a.id === id);
        try {
            const response = await fetch('/api/delete-item', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, type: 'article' }),
            });
            if (response.ok) {
                await refreshData();
                setNotifications(prev => [{
                    id: `n_${Date.now()}`,
                    type: 'content_approved',
                    category: 'knowledge',
                    priority: 'medium',
                    title: 'Article Deleted',
                    message: `"${article?.title}" has been permanently removed.`,
                    time: 'Just now',
                    read: false,
                    actor: 'Admin',
                }, ...prev]);
            }
        } catch (error) {
            console.error('Failed to delete article:', error);
        }
    };

    const deleteLesson = async (id: string) => {
        const lesson = lessons.find(l => l.id === id);
        try {
            const response = await fetch('/api/delete-item', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, type: 'lesson' }),
            });
            if (response.ok) {
                await refreshData();
                setNotifications(prev => [{
                    id: `n_${Date.now()}`,
                    type: 'content_approved',
                    category: 'knowledge',
                    priority: 'medium',
                    title: 'Lesson Deleted',
                    message: `"${lesson?.title}" has been permanently removed.`,
                    time: 'Just now',
                    read: false,
                    actor: 'Admin',
                }, ...prev]);
            }
        } catch (error) {
            console.error('Failed to delete lesson:', error);
        }
    };

    const addArticle = async (articleData: Omit<Article, 'id' | 'views' | 'rating' | 'status'>) => {
        const newArticle: Article = {
            ...articleData,
            id: `a_${Date.now()}`,
            views: 0,
            rating: 0,
            status: user?.role === 'admin' ? 'approved' : 'pending',
        };
        try {
            const response = await fetch('/api/save-article', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newArticle),
            });
            if (response.ok) {
                await refreshData();
                setNotifications(prev => [{
                    id: `n_${Date.now()}`,
                    type: 'article_added',
                    category: 'knowledge',
                    priority: 'medium',
                    title: 'New Article Submitted',
                    message: `"${articleData.title}" has been submitted${user?.role === 'admin' ? ' and is now live.' : ' for review.'}`,
                    time: 'Just now',
                    read: false,
                    actor: articleData.author,
                }, ...prev]);
            }
        } catch (error) {
            console.error('Failed to add article:', error);
        }
    };

    const addLesson = async (lessonData: Omit<Lesson, 'id' | 'status'>) => {
        const newLesson: Lesson = {
            ...lessonData,
            id: `l_${Date.now()}`,
            status: user?.role === 'admin' ? 'approved' : 'pending',
        };
        try {
            const response = await fetch('/api/save-lesson', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newLesson),
            });
            if (response.ok) {
                await refreshData();
                setNotifications(prev => [{
                    id: `n_${Date.now()}`,
                    type: 'lesson_shared',
                    category: 'knowledge',
                    priority: 'medium',
                    title: 'New Lesson Shared',
                    message: `"${lessonData.title}" has been shared${user?.role === 'admin' ? ' and is now live.' : ' for review.'}`,
                    time: 'Just now',
                    read: false,
                    actor: lessonData.author,
                }, ...prev]);
            }
        } catch (error) {
            console.error('Failed to add lesson:', error);
        }
    };

    const ingestKnowledge = (items: any[], type: 'article' | 'lesson') => {
        if (type === 'article') {
            const newArticles = items.map(item => ({
                ...item,
                id: `a_ingest_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                status: 'published',
                source: 'dataset',
                views: Math.floor(Math.random() * 50),
                rating: 0,
            })) as Article[];
            setArticles(prev => [...newArticles, ...prev]);
        } else {
            const newLessons = items.map(item => ({
                ...item,
                id: `l_ingest_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
                status: 'published',
                source: 'dataset',
            })) as Lesson[];
            setLessons(prev => [...newLessons, ...prev]);
        }
        setNotifications(prev => [{
            id: `n_${Date.now()}`,
            type: 'article_added',
            category: 'system',
            priority: 'high',
            title: 'Bulk Ingestion Complete',
            message: `Successfully imported ${items.length} ${type}s into the repository.`,
            time: 'Just now',
            read: false,
        }, ...prev]);
    };

    const addAiStructure = (id: string) => {
        setLessons(prev => prev.map(l => {
            if (l.id === id && !l.aiStructured) {
                return {
                    ...l,
                    aiStructured: {
                        cause: `Analysis suggests the root cause was: ${l.problem.substring(0, 80)}... This typically stems from inadequate process design or lack of preventative protocols.`,
                        bestPractice: `Based on the solution applied: ${l.solution.substring(0, 80)}... The best practice is to institutionalize this approach into standard operating procedures and share across all departments.`,
                    },
                };
            }
            return l;
        }));
    };

    const markNotificationRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllNotificationsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const sendChatMessage = (conversationId: string, content: string, senderId: string) => {
        const sender = staff.find(s => s.id === senderId) || staff[0];
        const newMessage: ChatMessage = {
            id: `msg_${Date.now()}`,
            senderId: sender.id,
            senderName: sender.name,
            senderInitials: sender.initials,
            senderColor: sender.avatarColor,
            content,
            time: new Date().toLocaleTimeString('en-ET', { hour: '2-digit', minute: '2-digit' }),
            timestamp: Date.now(),
        };
        setChats(prev => prev.map(c => c.id === conversationId
            ? { ...c, messages: [...c.messages, newMessage], lastMessage: content, lastTime: 'Just now' }
            : c
        ));
        setNotifications(prev => [{
            id: `n_${Date.now()}`,
            type: 'new_message',
            category: 'collaboration',
            priority: 'medium',
            title: 'Message Sent',
            message: `Your message was sent to the conversation.`,
            time: 'Just now',
            read: false,
            actor: sender.name,
        }, ...prev]);
    };

    const addChatConversation = (title: string, firstMessage: string, type: 'inter' | 'cross') => {
        if (!user) return;
        const newConv: ChatConversation = {
            id: `c_${Date.now()}`,
            title,
            type,
            participants: [user.id],
            lastMessage: firstMessage,
            lastTime: 'Just now',
            unread: 0,
            messages: [{
                id: `msg_${Date.now()}`,
                senderId: user.id,
                senderName: user.name,
                senderInitials: user.initials,
                senderColor: user.avatarColor,
                content: firstMessage,
                time: new Date().toLocaleTimeString('en-ET', { hour: '2-digit', minute: '2-digit' }),
                timestamp: Date.now(),
            }],
        };
        setChats(prev => [newConv, ...prev]);
        setActiveChatId(newConv.id);
    };

    const startConversationWith = (targetStaffId: string) => {
        if (!user) return;
        const targetStaff = staff.find(s => s.id === targetStaffId);
        if (!targetStaff) return;

        // Find existing conversation
        const existing = chats.find(c =>
            c.participants.includes(user.id) &&
            c.participants.includes(targetStaffId) &&
            c.participants.length === 2
        );

        if (existing) {
            setActiveChatId(existing.id);
            setShowChat(true);
        } else {
            // Create new conversation
            const type = (user.role === 'external' || targetStaff.role === 'admin') ? 'cross' : 'inter';
            const newConv: ChatConversation = {
                id: `c_${Date.now()}`,
                title: targetStaff.name,
                type,
                participants: [user.id, targetStaffId],
                lastMessage: '',
                lastTime: 'Just now',
                unread: 0,
                messages: [],
            };
            setChats(prev => [newConv, ...prev]);
            setActiveChatId(newConv.id);
            setShowChat(true);
        }
    };

    const unreadCount = notifications.filter(n => !n.read).length;
    const unreadChatCount = chats.reduce((sum, c) => sum + c.unread, 0);

    return (
        <AppContext.Provider value={{
            user, login, logout, language, toggleLanguage, t,
            articles, lessons, staff, notifications, chats,
            approveArticle, rejectArticle, deleteArticle, deleteLesson, addArticle, addLesson, ingestKnowledge, addAiStructure,
            markNotificationRead, markAllNotificationsRead,
            sendChatMessage, addChatConversation,
            unreadCount, unreadChatCount,
            role: user?.role || null,
            showChat, setShowChat, activeChatId, setActiveChatId,
            startConversationWith,
            refreshData,
        }}>
            {dataLoaded ? children : <div className="flex items-center justify-center min-h-screen"><div className="text-amber-600">Loading...</div></div>}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}
