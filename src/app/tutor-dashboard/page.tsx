"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Badge, Button, Card } from "@/components/ui";

export default function TutorDashboard() {
    const router = useRouter();
    const [userName, setUserName] = useState("");
    const [stats, setStats] = useState({ totalCourses: 0, totalEnrolled: 0 });
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("userRole");
        const name = localStorage.getItem("userName");

        if (!token || role !== "tutor") {
            router.push("/");
        } else {
            setUserName(name || "Tutor");
            fetchDashboardData();
        }
    }, [router]);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem("token");
            const resp = await axios.get("http://localhost:5001/tutor/dashboard/data", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStats({
                totalCourses: resp.data.totalCourses,
                totalEnrolled: resp.data.totalEnrolled
            });
            setCourses(resp.data.courses);
        } catch (error) {
            console.error("Dashboard error", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/30">
            <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    )

    return (
        <div className="min-h-screen bg-slate-50/30 pt-32 pb-20 px-6">
            <div className="max-w-6xl mx-auto">
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">
                            Tutor Console / {userName}
                        </h1>
                        <p className="text-gray-400 font-bold text-sm">Managing your expertise and learner growth.</p>
                    </div>
                    <Link href="/add-course">
                        <Button className="px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-indigo-200">
                            + Launch New Course
                        </Button>
                    </Link>
                </header>

                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <Card className="p-8 border-0 shadow-xl bg-white rounded-[2rem] flex items-center gap-6">
                        <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-gray-900">{stats.totalCourses}</h3>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Active Courses</p>
                        </div>
                    </Card>

                    <Card className="p-8 border-0 shadow-xl bg-white rounded-[2rem] flex items-center gap-6">
                        <div className="h-16 w-16 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-3xl font-black text-gray-900">{stats.totalEnrolled}</h3>
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Total Students</p>
                        </div>
                    </Card>

                    <Card className="p-8 border-0 shadow-xl bg-indigo-600 rounded-[2rem] flex items-center gap-6 text-white overflow-hidden relative group">
                        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="h-16 w-16 rounded-2xl bg-white/20 flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-3xl font-black">PRO</h3>
                            <p className="text-xs font-black text-indigo-100 uppercase tracking-widest">Tutor Status</p>
                        </div>
                    </Card>
                </div>

                <section>
                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-6 border-l-4 border-indigo-600 pl-4">Live Offerings</h2>
                    {courses.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {courses.map((course: any) => (
                                <Card key={course._id} className="p-8 border-0 shadow-lg bg-white rounded-[2.5rem] group hover:shadow-2xl transition-all duration-500">
                                    <div className="flex justify-between items-start mb-6">
                                        <Badge color="bg-indigo-50 text-indigo-700 uppercase px-4 py-1.5 rounded-lg text-xs font-black">
                                            {course.category}
                                        </Badge>
                                        <div className="flex items-center gap-2 text-indigo-600 font-black text-sm">
                                            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                                            LIVE
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tight group-hover:text-indigo-600 transition-colors">
                                        {course.courseName}
                                    </h3>
                                    <p className="text-gray-400 font-bold text-sm mb-8 leading-relaxed line-clamp-2">
                                        {course.description}
                                    </p>
                                    <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a1 1 0 00-1-1h-2a1 1 0 00-1 1c0 .34.023.673.07 1H12.93zM18.93 17c.046-.327.07-.66.07-1a1 1 0 00-1-1h-2a1 1 0 00-1 1c0 .34.023.673.07 1h3.86zM3 16a1 1 0 112 0 1 1 0 01-2 0z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-lg font-black text-gray-900 leading-none">{course.enrolledStudents?.length || 0}</p>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Enrolled</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Link href={`/manage-content/${course._id}`}>
                                                <Button className="rounded-xl px-6 py-3 font-black uppercase text-[10px] tracking-widest bg-indigo-600 text-white hover:bg-indigo-700">
                                                    Manage Content
                                                </Button>
                                            </Link>
                                            <Link href={`/course/${course._id}`}>
                                                <Button variant="secondary" className="rounded-xl px-6 py-3 font-black uppercase text-[10px] tracking-widest border-gray-100">
                                                    View Details
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <Card className="p-20 border-2 border-dashed border-gray-200 bg-white/50 rounded-[3rem] text-center">
                            <div className="h-20 w-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p className="text-2xl font-black text-gray-300 uppercase tracking-tighter mb-4">No active courses yet</p>
                            <Link href="/add-course">
                                <Button variant="outline" className="rounded-xl px-8 py-3 font-black text-xs uppercase tracking-widest border-indigo-100 text-indigo-400">
                                    Create Your First Course
                                </Button>
                            </Link>
                        </Card>
                    )}
                </section>
            </div>
        </div>
    );
}
