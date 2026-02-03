"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Badge, Card, Button } from "@/components/ui";

export default function LearnerDashboard() {
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
                return;
            }

            try {
                const resp = await axios.get("http://localhost:5001/tutor/learner-dashboard/data", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setData(resp.data);
            } catch (error) {
                console.error("Failed to fetch learner dashboard", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/30">
            <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (!data) return null;

    return (
        <div className="min-h-screen bg-slate-50/10 pt-32 pb-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Welcome Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <Badge color="bg-indigo-600 text-white rounded-lg px-3 py-1 font-black text-[9px] uppercase tracking-widest mb-3 inline-block">Student Hub</Badge>
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase mb-1">
                            Welcome back, <span className="text-indigo-600 italic">{data.user.name}</span>
                        </h1>
                        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[9px]">Your learning journey is in full swing</p>
                    </div>

                    <div className="flex gap-4">
                        <Card className="p-6 border-0 shadow-xl bg-white rounded-3xl text-center min-w-[150px]">
                            <p className="text-3xl font-black text-indigo-600 italic">+{data.user.learningScore}</p>
                            <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-1">Impact Score</p>
                        </Card>
                        <Card className="p-6 border-0 shadow-xl bg-white rounded-3xl text-center min-w-[150px]">
                            <p className="text-3xl font-black text-gray-900">{data.totalCompleted}</p>
                            <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-1">Skills Mastered</p>
                        </Card>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column: Learning Progress */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-black text-gray-900 tracking-tighter uppercase italic">Current Skills</h2>
                                <Link href="/">
                                    <Button variant="outline" className="rounded-xl px-5 py-2 font-black text-[9px] tracking-widest border-gray-100 uppercase h-auto">Explore More</Button>
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.enrolledCourses.length > 0 ? data.enrolledCourses.map((course: any) => (
                                    <Link href={`/course/${course._id}`} key={course._id}>
                                        <Card className="p-8 border-0 shadow-xl bg-white rounded-[2.5rem] group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden ring-1 ring-gray-50/50">
                                            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/30 rounded-bl-[60px] -z-0"></div>
                                            <Badge color="bg-indigo-50 text-indigo-500 text-[10px] px-3 py-1 mb-4 rounded-lg font-black uppercase tracking-widest relative z-10">{course.category}</Badge>
                                            <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight group-hover:text-indigo-600 transition-colors relative z-10 leading-tight">{course.courseName}</h3>
                                            <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest relative z-10">Taught by {course.tutorId?.name}</p>

                                            <div className="mt-8 flex items-center justify-between relative z-10">
                                                <div className="h-1.5 flex-1 bg-gray-100 rounded-full mr-4 overflow-hidden">
                                                    <div className="h-full bg-indigo-500 rounded-full w-1/3 animate-pulse"></div>
                                                </div>
                                                <span className="text-[10px] font-black text-indigo-600 uppercase">IN PROGRESS</span>
                                            </div>
                                        </Card>
                                    </Link>
                                )) : (
                                    <div className="col-span-full py-20 bg-white rounded-[3rem] text-center border-2 border-dashed border-gray-100">
                                        <p className="text-gray-300 font-black uppercase tracking-widest text-sm mb-4">No active skills found</p>
                                        <Link href="/">
                                            <Button className="rounded-xl px-10 py-4 font-black text-[10px] tracking-widest uppercase shadow-xl">Start Learning</Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </section>

                        <section>
                            <h2 className="text-xl font-black text-gray-900 tracking-tighter uppercase italic mb-6">Completed & Mastered</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.completedCourses.map((course: any) => (
                                    <Card key={course._id} className="p-8 border-0 shadow-xl bg-slate-900 rounded-[2.5rem] relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-[60px] -z-0"></div>
                                        <Badge color="bg-green-500/20 text-green-400 text-[10px] px-3 py-1 mb-4 rounded-lg font-black uppercase tracking-widest">Mastered ✓</Badge>
                                        <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight leading-tight">{course.courseName}</h3>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Taught by {course.tutorId?.name}</p>

                                        <Link href={`/certificate/${course._id}`}>
                                            <Button className="w-full py-4 rounded-2xl bg-white text-slate-900 hover:bg-gray-100 text-[10px] font-black uppercase tracking-widest">
                                                View Certificate 🎓
                                            </Button>
                                        </Link>
                                    </Card>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Certificates & Stats */}
                    <div className="space-y-12">
                        <section>
                            <h2 className="text-xl font-black text-gray-900 tracking-tighter uppercase italic mb-6">Recent Achievements</h2>
                            <div className="space-y-4">
                                {data.user.certificates.slice(0, 3).map((cert: any, i: number) => (
                                    <Card key={i} className="p-6 border-0 shadow-lg bg-white rounded-3xl flex items-center gap-4 group hover:bg-indigo-50 transition-colors">
                                        <div className="h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 font-black text-lg">🎓</div>
                                        <div>
                                            <p className="text-xs font-black text-gray-900 uppercase tracking-tighter m-0">{cert.certId.split('-')[0]}-{cert.certId.split('-')[1]}</p>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{new Date(cert.issueDate).toLocaleDateString()}</p>
                                        </div>
                                    </Card>
                                ))}
                                {data.user.certificates.length === 0 && (
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest text-center py-10">No certificates yet</p>
                                )}
                            </div>
                        </section>

                        <Card className="p-8 border-0 shadow-2xl shadow-indigo-100 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[3rem] text-white">
                            <h3 className="font-black uppercase tracking-widest text-xs mb-8">Platform Tip</h3>
                            <p className="text-lg font-black tracking-tight leading-tight mb-8">"The best way to solidify a skill is to teach it to someone else."</p>
                            <Link href="/register-tutor">
                                <Button className="w-full bg-white text-indigo-600 hover:bg-indigo-50 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase">
                                    Become a Tutor
                                </Button>
                            </Link>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
