"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Badge, Button, Card } from "@/components/ui";

export default function TutorProfilePage() {
    const params = useParams();
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, [params.id]);

    const fetchProfile = async () => {
        try {
            const resp = await axios.get(`http://localhost:5001/tutor/profile/${params.id}`);
            setData(resp.data);
        } catch (error) {
            console.error("Failed to fetch tutor profile", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/30">
            <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (!data) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50/30">
            <h2 className="text-2xl font-black text-gray-300 uppercase tracking-tighter mb-4">Tutor Not Found</h2>
            <Link href="/">
                <Button variant="outline" className="rounded-xl px-8 py-3 font-black text-xs uppercase tracking-widest border-indigo-100 text-indigo-400">
                    Back to Directory
                </Button>
            </Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50/30 pt-32 pb-20 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Profile Header */}
                <Card className="p-12 border-0 shadow-2xl shadow-indigo-100/30 rounded-[3rem] bg-white relative overflow-hidden mb-16">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50/30 rounded-bl-[200px] -z-0 translate-x-20 -translate-y-20"></div>

                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                        <div className="h-40 w-40 rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black text-6xl shadow-2xl shadow-indigo-200 uppercase">
                            {data.tutor.name.charAt(0)}
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                                <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter uppercase leading-none">
                                    {data.tutor.name}
                                </h1>
                                <Badge color="bg-indigo-600 text-white uppercase px-6 py-2 rounded-xl text-[10px] font-black tracking-widest">
                                    TOP TUTOR
                                </Badge>
                            </div>
                            <p className="text-gray-400 font-bold text-lg mb-8 italic">"{data.tutor.bio || 'Sharing knowledge, building the future.'}"</p>

                            <div className="grid grid-cols-3 gap-8 p-6 bg-slate-50 rounded-3xl border border-gray-100 max-w-xl mx-auto md:mx-0">
                                <div className="text-center">
                                    <p className="text-2xl font-black text-gray-900">{data.stats.avgRating} <span className="text-amber-500 text-xl">★</span></p>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Rating</p>
                                </div>
                                <div className="text-center border-x border-gray-200">
                                    <p className="text-2xl font-black text-gray-900">{data.stats.totalStudents}</p>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Students</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-2xl font-black text-gray-900">{data.stats.totalCourses}</p>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Skills</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <Button className="px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-indigo-100/50" onClick={() => window.location.href = `mailto:${data.tutor.email}`}>
                                Contact Tutor
                            </Button>
                            <Button variant="secondary" className="px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs border-gray-100 text-gray-400" onClick={() => {
                                const el = document.getElementById('offerings');
                                el?.scrollIntoView({ behavior: 'smooth' });
                            }}>
                                View Courses
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Courses Section */}
                <section id="offerings">
                    <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-10 border-l-8 border-indigo-600 pl-6">
                        Active Skill Offerings
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {data.courses.map((course: any) => (
                            <Card key={course._id} className="group hover:-translate-y-3 transition-all duration-500 border-0 shadow-xl bg-white rounded-[2.5rem] p-8 overflow-hidden relative">
                                <div className="flex justify-between items-start mb-8 relative z-10">
                                    <Badge color="bg-indigo-50 text-indigo-700 uppercase px-4 py-1.5 rounded-lg text-[10px] font-black">
                                        {course.category}
                                    </Badge>
                                    <div className="flex items-center gap-1 text-amber-500 font-black text-xs">
                                        ★ {course.ratings?.length > 0
                                            ? (course.ratings.reduce((acc: any, curr: any) => acc + curr.stars, 0) / course.ratings.length).toFixed(1)
                                            : "5.0"}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight group-hover:text-indigo-600 transition-colors">
                                    {course.courseName}
                                </h3>
                                <p className="text-gray-400 font-medium text-sm mb-8 leading-relaxed line-clamp-2">
                                    {course.description}
                                </p>
                                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                    <div className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3.005 3.005 0 013.75-2.906z" />
                                            </svg>
                                        </div>
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{course.enrolledStudents?.length || 0} Enrolled</p>
                                    </div>
                                    <Link href={`/course/${course._id}`}>
                                        <Button variant="secondary" className="rounded-xl px-6 py-3 font-black uppercase text-[10px] tracking-widest border-gray-100">
                                            Details
                                        </Button>
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
