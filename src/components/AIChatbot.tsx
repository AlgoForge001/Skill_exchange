"use client";

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Card, Button, Badge } from "@/components/ui";
import Link from "next/link";

export default function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<any[]>([
        { role: 'bot', text: 'Hi! I am your Skill-Exchange Assistant. What would you like to learn today?' }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setMessages([...messages, { role: 'user', text: userMsg }]);
        setInput("");
        setLoading(true);

        try {
            const resp = await axios.post("http://localhost:5001/tutor/chatbot", { message: userMsg });
            setMessages(prev => [...prev, {
                role: 'bot',
                text: resp.data.response,
                suggestions: resp.data.suggestions
            }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I'm having trouble connecting to the brain. Try again?" }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-10 right-10 z-[100] print:hidden">
            {/* Chat Window */}
            {isOpen && (
                <Card className="mb-6 w-[400px] h-[550px] flex flex-col shadow-2xl shadow-indigo-200 border-0 rounded-[2.5rem] bg-white overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-500">
                    {/* Header */}
                    <div className="p-8 bg-indigo-600 text-white flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-xl">AI</div>
                            <div>
                                <h3 className="font-black uppercase tracking-widest text-xs">Skill Guide</h3>
                                <p className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest">Always Active</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Messages */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide bg-slate-50/50">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] p-5 rounded-2xl text-sm font-medium leading-relaxed ${m.role === 'user'
                                        ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg'
                                        : 'bg-white text-gray-700 rounded-tl-none shadow-sm border border-gray-100'
                                    }`}>
                                    {m.text}

                                    {m.suggestions && m.suggestions.length > 0 && (
                                        <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                                            {m.suggestions.map((s: any) => (
                                                <Link href={`/course/${s._id}`} key={s._id} onClick={() => setIsOpen(false)}>
                                                    <div className="bg-slate-50 p-4 rounded-xl border border-gray-100 hover:border-indigo-200 hover:bg-white transition-all group">
                                                        <p className="text-[10px] font-black text-indigo-600 uppercase mb-1">{s.category}</p>
                                                        <p className="text-xs font-black text-gray-900 group-hover:underline uppercase tracking-tight">{s.courseName}</p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-white p-5 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex gap-2">
                                    <div className="h-2 w-2 bg-indigo-200 rounded-full animate-bounce"></div>
                                    <div className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                    <div className="h-2 w-2 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="p-6 bg-white border-t border-gray-50 flex gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type interest (e.g. coding)"
                            className="flex-1 bg-slate-50 px-5 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-sm"
                        />
                        <button type="submit" className="h-12 w-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg hover:rotate-12 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                            </svg>
                        </button>
                    </form>
                </Card>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="h-20 w-20 bg-indigo-600 text-white rounded-[2rem] shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
            >
                {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 transition-transform group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <div className="relative">
                        <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full border-2 border-indigo-600 animate-ping"></span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                    </div>
                )}
            </button>
        </div>
    );
}
