"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Badge, Card, Button } from "@/components/ui";

export default function LeaderboardPage() {
    const [data, setData] = useState<any>({ topTutors: [], topLearners: [] });
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("tutors");

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const resp = await axios.get("http://localhost:5001/tutor/leaderboard/data");
                setData(resp.data);
            } catch (error) {
                console.error("Failed to fetch leaderboard", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaderboard();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/30">
            <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50/30 pt-44 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-2 leading-none">
                        Campus <span className="text-indigo-600 italic">Prestige</span>
                    </h1>
                    <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs">Celebrating our top minds and mentors</p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center gap-4 mb-16">
                    <button
                        onClick={() => setActiveTab("tutors")}
                        className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all ${activeTab === 'tutors' ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-200' : 'bg-white text-gray-400 border border-gray-100'}`}
                    >
                        Top Tutors
                    </button>
                    <button
                        onClick={() => setActiveTab("learners")}
                        className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all ${activeTab === 'learners' ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-200' : 'bg-white text-gray-400 border border-gray-100'}`}
                    >
                        Top Learners
                    </button>
                </div>

                {/* Leaderboard List */}
                <div className="space-y-6">
                    {activeTab === 'tutors' ? (
                        data.topTutors.map((tutor: any, index: number) => (
                            <Card key={index} className="p-8 border-0 shadow-xl bg-white rounded-[2.5rem] flex items-center gap-8 group hover:-translate-x-2 transition-all duration-500">
                                <div className={`h-16 w-16 rounded-[1.5rem] flex items-center justify-center font-black text-2xl ${index === 0 ? 'bg-amber-100 text-amber-600 ring-4 ring-amber-50' :
                                    index === 1 ? 'bg-slate-100 text-slate-600 ring-4 ring-slate-50' :
                                        index === 2 ? 'bg-orange-100 text-orange-600 ring-4 ring-orange-50' :
                                            'bg-indigo-50 text-indigo-400'
                                    }`}>
                                    #{index + 1}
                                </div>

                                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black text-2xl shadow-lg">
                                    {tutor.name.charAt(0)}
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-2xl font-black text-gray-900 tracking-tight uppercase group-hover:text-indigo-600 transition-colors">{tutor.name}</h3>
                                    <div className="flex gap-4">
                                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{tutor.courses} Skills Offered</p>
                                        <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{tutor.students} Students Taught</p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-2xl font-black text-gray-900">{tutor.avgRating} <span className="text-amber-400 text-xl">★</span></p>
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Global Rating</p>
                                </div>
                            </Card>
                        ))
                    ) : (
                        data.topLearners.map((learner: any, index: number) => (
                            <Card key={index} className="p-8 border-0 shadow-xl bg-white rounded-[2.5rem] flex items-center gap-8 group hover:-translate-x-2 transition-all duration-500">
                                <div className={`h-16 w-16 rounded-[1.5rem] flex items-center justify-center font-black text-2xl ${index === 0 ? 'bg-amber-100 text-amber-600 ring-4 ring-amber-50' :
                                    index === 1 ? 'bg-slate-100 text-slate-600 ring-4 ring-slate-50' :
                                        index === 2 ? 'bg-orange-100 text-orange-600 ring-4 ring-orange-50' :
                                            'bg-indigo-50 text-indigo-400'
                                    }`}>
                                    #{index + 1}
                                </div>

                                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white font-black text-2xl shadow-lg">
                                    {learner.name.charAt(0)}
                                </div>

                                <div className="flex-1">
                                    <h3 className="text-2xl font-black text-gray-900 tracking-tight uppercase group-hover:text-teal-600 transition-colors">{learner.name}</h3>
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{learner.completedCourses?.length || 0} Certificates Earned</p>
                                </div>

                                <div className="text-right">
                                    <p className="text-2xl font-black text-indigo-600 italic">+{learner.learningScore || 0}</p>
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Impact Score</p>
                                </div>
                            </Card>
                        ))
                    )}
                </div>

                <div className="mt-20 text-center">
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-8">Want to climb the ranks?</p>
                    <div className="flex justify-center gap-6">
                        <Link href="/">
                            <Button variant="secondary" className="rounded-xl px-10 py-4 font-black text-[10px] tracking-widest uppercase border-gray-100">
                                Start Learning
                            </Button>
                        </Link>
                        <Link href="/add-course">
                            <Button className="rounded-xl px-10 py-4 font-black text-[10px] tracking-widest uppercase shadow-xl">
                                Start Teaching
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
