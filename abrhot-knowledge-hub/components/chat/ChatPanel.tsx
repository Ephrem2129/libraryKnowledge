'use client';
import { useState } from 'react';
import { X, Send, MessageSquare, Plus, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../../lib/context/AppContext';
import ConvertKnowledgeModal from './ConvertKnowledgeModal';

export default function ChatPanel() {
    const { t, chats, showChat, setShowChat, activeChatId, setActiveChatId, sendChatMessage, addChatConversation, staff, user, language } = useApp();
    const [input, setInput] = useState('');
    const [showConvert, setShowConvert] = useState(false);
    const [showNewConv, setShowNewConv] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [chatType, setChatType] = useState<'inter' | 'cross'>('inter');
    const isExternal = user?.role === 'external';
    const currentUser = user || staff[0];

    const filteredChats = isExternal
        ? chats.filter(c => c.participants.includes(currentUser.id))
        : chats.filter(c => c.type === chatType);
    const activeChat = chats.find(c => c.id === activeChatId);

    const handleSend = () => {
        if (!input.trim() || !activeChatId) return;
        sendChatMessage(activeChatId, input.trim(), currentUser.id);
        setInput('');
    };

    const handleNewConv = () => {
        if (!newTitle.trim()) return;
        addChatConversation(newTitle.trim(), 'Conversation started.', chatType);
        setNewTitle('');
        setShowNewConv(false);
    };

    if (!showChat) return null;

    return (
        <>
            {/* Chat Panel */}
            <div className="fixed bottom-4 right-4 w-[340px] h-[520px] bg-white rounded-2xl shadow-2xl border border-amber-100 flex flex-col z-40 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#2C1810] to-[#4A2C1A] text-amber-50">
                    <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-amber-400" />
                        <span className="font-semibold text-sm">{isExternal ? (language === 'en' ? 'Support Chat' : 'የድጋፍ ውይይት') : t('chatTitle')}</span>
                    </div>
                    <button onClick={() => setShowChat(false)} className="text-amber-300 hover:text-white transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 overflow-hidden">
                    {/* Chat Tabs - Hidden for external users */}
                    {!isExternal && (
                        <div className="flex border-b border-amber-50">
                            <button
                                onClick={() => setChatType('inter')}
                                className={`flex-1 py-2 text-[10px] font-bold transition-all ${chatType === 'inter'
                                    ? 'text-amber-700 bg-white border-b-2 border-amber-600'
                                    : 'text-amber-400 bg-amber-50/50 hover:bg-amber-50'
                                    }`}
                            >
                                Inter-department
                            </button>
                            <button
                                onClick={() => setChatType('cross')}
                                className={`flex-1 py-2 text-[10px] font-bold transition-all ${chatType === 'cross'
                                    ? 'text-amber-700 bg-white border-b-2 border-amber-600'
                                    : 'text-amber-400 bg-amber-50/50 hover:bg-amber-50'
                                    }`}
                            >
                                Cross-department
                            </button>
                        </div>
                    )}

                    <div className="flex flex-1 overflow-hidden">
                        {/* Conversation List */}
                        <div className="w-32 border-r border-amber-50 flex flex-col bg-amber-50/30">
                            {!isExternal && (
                                <button
                                    onClick={() => setShowNewConv(true)}
                                    className="flex items-center justify-center gap-1 mx-2 my-2 px-2 py-1.5 bg-amber-600 text-white rounded-lg text-[9px] font-bold hover:bg-amber-700 transition-colors shadow-sm"
                                >
                                    <Plus className="w-2.5 h-2.5" /> Start {chatType === 'inter' ? 'Inter' : 'Cross'}
                                </button>
                            )}
                            {isExternal && (
                                <div className="px-2 py-3 text-[9px] font-black text-amber-800/40 uppercase tracking-widest text-center border-b border-amber-100">
                                    Conversations
                                </div>
                            )}
                            <div className="flex-1 overflow-y-auto">
                                {filteredChats.length === 0 ? (
                                    <div className="px-2 py-4 text-center text-[9px] text-amber-400/60 font-medium leading-relaxed">
                                        {isExternal
                                            ? (language === 'en' ? 'Start a chat from the Expert Locator' : 'ባለሙያ ፈልገው ውይይት ይጀምሩ')
                                            : `No ${chatType} chats`}
                                    </div>
                                ) : (
                                    filteredChats.map(c => (
                                        <button
                                            key={c.id}
                                            onClick={() => setActiveChatId(c.id)}
                                            className={`w-full px-2 py-2 text-left border-b border-amber-50 transition-colors ${activeChatId === c.id ? 'bg-amber-100/80' : 'hover:bg-amber-50'
                                                }`}
                                        >
                                            <p className="text-[10px] font-bold text-amber-900 line-clamp-2 leading-tight">{c.title}</p>
                                            <p className="text-[9px] text-amber-600/70 mt-1">{c.lastTime}</p>
                                            {c.unread > 0 && (
                                                <span className="inline-flex items-center justify-center w-4 h-4 bg-red-500 text-white text-[9px] rounded-full mt-1">
                                                    {c.unread}
                                                </span>
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 flex flex-col overflow-hidden">
                            {activeChat ? (
                                <>
                                    {/* Chat title */}
                                    <div className="px-3 py-2 border-b border-amber-50 bg-amber-50/30">
                                        <p className="text-[11px] font-semibold text-amber-800 line-clamp-1">{activeChat.title}</p>
                                    </div>

                                    {/* Messages list */}
                                    <div className="flex-1 overflow-y-auto p-3 space-y-3">
                                        {activeChat.messages.map((msg) => {
                                            const isMe = msg.senderId === currentUser.id;
                                            return (
                                                <div key={msg.id} className={`flex gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
                                                    <div
                                                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                                                        style={{ backgroundColor: msg.senderColor }}
                                                    >
                                                        {msg.senderInitials}
                                                    </div>
                                                    <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                                                        {!isMe && <p className="text-[9px] text-amber-600 font-medium">{msg.senderName}</p>}
                                                        <div className={`rounded-2xl px-3 py-2 text-xs leading-relaxed ${isMe
                                                            ? 'bg-amber-600 text-white rounded-tr-sm'
                                                            : 'bg-amber-50 text-amber-900 border border-amber-100 rounded-tl-sm'
                                                            }`}>
                                                            {msg.content}
                                                        </div>
                                                        <p className="text-[9px] text-amber-400">{msg.time}</p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Convert to Knowledge CTA - Hide for external */}
                                    {!isExternal && (
                                        <div className="px-3 py-2 border-t border-amber-50">
                                            <button
                                                onClick={() => setShowConvert(true)}
                                                className="w-full flex items-center justify-center gap-1.5 py-1.5 text-[11px] font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors"
                                            >
                                                <Sparkles className="w-3 h-3" />
                                                {t('convertToKnowledge')}
                                            </button>
                                        </div>
                                    )}

                                    {/* Input */}
                                    <div className="flex items-center gap-2 px-3 py-2.5 border-t border-amber-100">
                                        <input
                                            type="text"
                                            value={input}
                                            onChange={e => setInput(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && handleSend()}
                                            placeholder={t('typeMessage')}
                                            className="flex-1 text-[12px] bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 outline-none focus:border-amber-400 placeholder-amber-400/60"
                                        />
                                        <button
                                            onClick={handleSend}
                                            disabled={!input.trim()}
                                            className="p-2 bg-amber-600 text-white rounded-xl hover:bg-amber-700 disabled:opacity-40 transition-all"
                                        >
                                            <Send className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="flex-1 flex items-center justify-center text-amber-400 text-xs">
                                    Select a conversation
                                </div>
                            )}
                        </div>
                    </div>

                    {/* New Conversation Modal */}
                    {showNewConv && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 rounded-2xl">
                            <div className="bg-white rounded-xl p-4 w-full shadow-xl">
                                <p className="text-sm font-semibold text-amber-900 mb-3">{t('newConversation')}</p>
                                <input
                                    type="text"
                                    value={newTitle}
                                    onChange={e => setNewTitle(e.target.value)}
                                    placeholder="Conversation topic..."
                                    className="w-full text-xs border border-amber-200 rounded-lg px-3 py-2 mb-3 outline-none focus:border-amber-400"
                                    autoFocus
                                />
                                <div className="flex gap-2">
                                    <button onClick={() => setShowNewConv(false)} className="flex-1 py-2 text-xs border border-amber-200 rounded-lg text-amber-700 hover:bg-amber-50">
                                        {t('cancel')}
                                    </button>
                                    <button onClick={handleNewConv} className="flex-1 py-2 text-xs bg-amber-600 text-white rounded-lg hover:bg-amber-700">
                                        Create
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Convert Modal */}
            {showConvert && activeChat && (
                <ConvertKnowledgeModal
                    conversation={activeChat}
                    onClose={() => setShowConvert(false)}
                />
            )}
        </>
    );
}
