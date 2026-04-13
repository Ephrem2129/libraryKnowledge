'use client';
import Link from 'next/link';
import { Link as LinkIcon, BookOpen, Lightbulb, ArrowRight, ExternalLink } from 'lucide-react';

interface Props {
    title: string;
    items: {
        id: string;
        title: string;
        type: 'article' | 'lesson';
        department?: string;
    }[];
}

export default function TraceabilityCard({ title, items }: Props) {
    if (!items || items.length === 0) return null;

    return (
        <div className="bg-white rounded-3xl border border-amber-100 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="px-6 py-4 bg-amber-50/50 border-b border-amber-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-amber-600" />
                    <h3 className="font-bold text-amber-950 text-sm font-serif">{title}</h3>
                </div>
                <span className="text-[10px] font-black text-amber-600/40 uppercase tracking-widest">{items.length} links</span>
            </div>

            <div className="p-4 space-y-3 flex-1">
                {items.map((item) => (
                    <Link
                        key={item.id}
                        href={item.type === 'article' ? `/repository/${item.id}` : `/lessons#${item.id}`}
                        className="group block p-3 rounded-2xl border border-amber-50 hover:border-amber-200 hover:bg-amber-50/50 transition-all"
                    >
                        <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${item.type === 'article' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                                }`}>
                                {item.type === 'article' ? <BookOpen className="w-4 h-4" /> : <Lightbulb className="w-4 h-4" />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-amber-900 group-hover:text-amber-700 transition-colors line-clamp-2 leading-tight">
                                    {item.title}
                                </p>
                                {item.department && (
                                    <p className="text-[10px] text-amber-500/60 mt-0.5">{item.department}</p>
                                )}
                            </div>
                            <ExternalLink className="w-3 h-3 text-amber-300 group-hover:text-amber-500 transition-colors shrink-0" />
                        </div>
                    </Link>
                ))}
            </div>

            <div className="px-6 py-4 bg-amber-50/30 border-t border-amber-100/50">
                <button className="w-full flex items-center justify-center gap-2 text-[10px] font-bold text-amber-700/60 uppercase tracking-widest hover:text-amber-900 transition-colors">
                    Exploration Graph <ArrowRight className="w-3 h-3" />
                </button>
            </div>
        </div>
    );
}
