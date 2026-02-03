"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Badge, Button, Card } from "@/components/ui";
import axios from "axios";

export default function CourseDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [course, setCourse] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [commentText, setCommentText] = useState("");
    const [rating, setRating] = useState(0);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    const [completing, setCompleting] = useState(false);

    useEffect(() => {
        fetchCourse();
        const storedUserId = localStorage.getItem("userId");
        setUserId(storedUserId);
    }, [id]);

    useEffect(() => {
        if (course && userId) {
            setIsEnrolled(course.enrolledStudents?.some((s: any) => (s._id || s).toString() === userId));
            setIsCompleted(course.completedStudents?.some((s: any) => (s._id || s).toString() === userId));
        }
    }, [course, userId]);

    const fetchCourse = async () => {
        try {
            const resp = await axios.get(`http://localhost:5001/courses/${id}`);
            setCourse(resp.data);
        } catch (error) {
            console.error("Failed to fetch course", error);
            alert("Course not found");
            router.push("/");
        } finally {
            setLoading(false);
        }
    };

    const handleEnroll = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please log in to enroll");
            router.push("/login");
            return;
        }

        setEnrolling(true);
        try {
            await axios.post(`http://localhost:5001/courses/${id}/enroll`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("You are successfully enrolled! 🎉 Redirecting to your dashboard...");

            // Redirect to learner dashboard to see enrolled courses
            setTimeout(() => {
                router.push("/learner-dashboard");
            }, 1500);
        } catch (error: any) {
            alert(error.response?.data?.message || "Enrollment failed");
            setEnrolling(false);
        }
    };

    const handleComplete = async () => {
        const token = localStorage.getItem("token");
        if (!token) return;

        setCompleting(true);
        try {
            await axios.post(`http://localhost:5001/courses/${id}/complete`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Course marked as completed! 🎓");
            fetchCourse();
        } catch (error: any) {
            alert(error.response?.data?.message || "Completion failed");
        } finally {
            setCompleting(false);
        }
    };

    const handleComment = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) return alert("Please log in to comment");

        try {
            const resp = await axios.post(`http://localhost:5001/courses/${id}/comment`, { text: commentText }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCourse({ ...course, comments: resp.data.comments });
            setCommentText("");
        } catch (error) {
            console.error("Comment failed", error);
        }
    };

    const handleRate = async (stars: number) => {
        const token = localStorage.getItem("token");
        if (!token) return;

        try {
            await axios.post(`http://localhost:5001/courses/${id}/rate`, { stars }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRating(stars);
            alert("Rating saved! Thank you.");
            fetchCourse();
        } catch (error: any) {
            alert(error.response?.data?.message || "Rating failed");
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/30">
            <div className="h-20 w-20 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (!course) return null;

    return (
        <div className="min-h-screen bg-slate-50/30 pt-20 pb-20 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Hero Image Section */}
                <div className="relative w-full h-[450px] -mx-6 mb-16 overflow-hidden rounded-[3rem] shadow-2xl">
                    <img
                        src={course.imageUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop'}
                        alt={course.courseName}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                    {/* Breadcrumb Navigation */}
                    <div className="absolute top-8 left-8 flex items-center gap-3 text-white/90 text-sm font-bold">
                        <Link href="/" className="hover:text-white transition-colors flex items-center gap-2 glass px-4 py-2 rounded-xl border border-white/30">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                            Back to Browse
                        </Link>
                    </div>

                    {/* Course Info Overlay */}
                    <div className="absolute bottom-8 left-8 right-8">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <Badge variant="solid" size="lg" className="bg-white/20 backdrop-blur-md border border-white/30 text-white">
                                {course.category}
                            </Badge>
                            <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl border border-white/40">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-amber-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="text-white font-black text-base">
                                    {course.ratings?.length > 0
                                        ? (course.ratings.reduce((acc: any, curr: any) => acc + curr.stars, 0) / course.ratings.length).toFixed(1)
                                        : "5.0"}
                                </span>
                                <span className="text-white/70 text-sm font-semibold">({course.ratings?.length || 0} reviews)</span>
                            </div>
                            {isCompleted && (
                                <Badge variant="gradient" size="lg" className="bg-gradient-to-r from-green-500 to-emerald-600">
                                    COMPLETED 🎓
                                </Badge>
                            )}
                        </div>
                    </div>
                </div>

                {/* Header Section */}
                <div className="mb-16">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-8">
                        <div className="flex-1">
                            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight uppercase leading-tight mb-6">
                                {course.courseName}
                            </h1>

                            <Link href={`/tutor/${course.tutorId?._id}`} className="inline-flex items-center gap-4 group glass px-6 py-4 rounded-2xl border border-gray-100 hover:border-indigo-200 transition-all hover:shadow-lg">
                                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-black text-white text-2xl group-hover:scale-110 transition-transform shadow-lg">
                                    {course.tutorId?.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Taught By</p>
                                    <p className="text-xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight flex items-center gap-2">
                                        {course.tutorId?.name}
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                        </svg>
                                    </p>
                                </div>
                            </Link>
                        </div>

                        {!isEnrolled && localStorage.getItem("userRole") !== 'tutor' && (
                            <Button
                                onClick={handleEnroll}
                                disabled={enrolling}
                                loading={enrolling}
                                size="xl"
                                variant="gradient"
                                className="md:w-auto w-full px-12 py-6 rounded-2xl shadow-2xl shadow-indigo-200 uppercase tracking-wide"
                            >
                                {enrolling ? "JOINING..." : "ENROLL NOW"}
                            </Button>
                        )}
                        {isEnrolled && !isCompleted && (
                            <div className="glass px-8 py-4 rounded-2xl font-black uppercase tracking-wider text-sm border border-green-200 bg-green-50 text-green-600 shadow-lg">
                                ✓ Enrolled
                            </div>
                        )}
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-20">
                        <section>
                            <h2 className="text-xl font-black uppercase tracking-tighter mb-6 border-l-4 border-indigo-600 pl-4">Deep Dive</h2>
                            <p className="text-xl text-gray-500 leading-relaxed font-medium italic">
                                "{course.description}"
                            </p>
                        </section>

                        <section className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-indigo-100/20 border border-gray-50">
                            <h2 className="text-lg font-black uppercase tracking-tighter mb-8">What you&apos;ll master</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {course.learningPoints.map((point: string, i: number) => (
                                    <div key={i} className="flex gap-4 items-start group">
                                        <div className="h-8 w-8 rounded-2xl bg-green-50 flex-shrink-0 flex items-center justify-center text-green-600 font-bold border border-green-100">
                                            {i + 1}
                                        </div>
                                        <p className="font-bold text-gray-700 group-hover:text-indigo-600 transition-colors pt-1">{point}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Discussion Section */}
                        <section id="discussion" className="space-y-8">
                            <h2 className="text-xl font-black uppercase tracking-tighter border-l-4 border-violet-500 pl-4">Discussions</h2>

                            {/* Comment Form */}
                            <Card className="p-8 border-0 shadow-lg bg-white rounded-[2.5rem]">
                                <form onSubmit={handleComment}>
                                    <textarea
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        placeholder="Have a question? Ask the tutor or peers..."
                                        className="w-full p-6 rounded-2xl bg-slate-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[120px] font-medium text-lg mb-4"
                                    />
                                    <div className="flex justify-end">
                                        <Button type="submit" className="px-10 py-4 rounded-xl font-black uppercase tracking-widest text-[10px]">
                                            Post Comment
                                        </Button>
                                    </div>
                                </form>
                            </Card>

                            {/* Comment List */}
                            <div className="space-y-8">
                                {course.comments?.length > 0 ? (
                                    course.comments.map((c: any, i: number) => (
                                        <div key={i} className="flex gap-6 pb-8 border-b border-gray-100 last:border-0">
                                            <div className="h-14 w-14 rounded-2xl bg-gray-100 flex-shrink-0 flex items-center justify-center font-black text-gray-400 text-xl uppercase">
                                                {c.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">{c.name}</h4>
                                                    <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                                                    <p className="text-[10px] font-bold text-gray-300 uppercase">{new Date(c.createdAt).toLocaleDateString()}</p>
                                                </div>
                                                <p className="text-lg text-gray-500 font-medium leading-relaxed">{c.text}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-10 text-gray-300 font-black uppercase tracking-widest italic text-sm">
                                        No comments yet. Start the conversation!
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: CTA & Info */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32 space-y-8">
                            <Card className="p-8 border-0 shadow-2xl shadow-indigo-100/50 rounded-[2.5rem] bg-indigo-600 text-white overflow-hidden group">
                                <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>

                                <div className="relative z-10 text-center">
                                    <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                                        FREE Access
                                    </div>
                                    <div className="text-6xl font-black tracking-tighter mb-2 italic">JOIN</div>
                                    <p className="text-indigo-100 font-bold mb-10 opacity-80 uppercase tracking-widest text-xs">Community Learning</p>

                                    <div className="grid grid-cols-2 gap-4 mb-10">
                                        <div className="p-5 bg-white/10 rounded-3xl backdrop-blur-md">
                                            <p className="text-3xl font-black">{course.enrolledStudents?.length || 0}</p>
                                            <p className="text-[10px] uppercase font-black opacity-50 tracking-tighter">Learners</p>
                                        </div>
                                        <div className="p-5 bg-white/10 rounded-3xl backdrop-blur-md">
                                            <p className="text-3xl font-black">1:1</p>
                                            <p className="text-[10px] uppercase font-black opacity-50 tracking-tighter">Support</p>
                                        </div>
                                    </div>

                                    {isEnrolled ? (
                                        <div className="space-y-4">
                                            <div className="bg-green-500/20 border border-green-500/30 text-green-100 py-6 rounded-2xl font-black uppercase tracking-widest text-sm">
                                                Enrolled ✓
                                            </div>
                                            {!isCompleted ? (
                                                <Button
                                                    onClick={handleComplete}
                                                    disabled={completing}
                                                    className="w-full py-5 rounded-2xl bg-amber-400 text-amber-900 hover:bg-amber-300 text-sm font-black shadow-xl"
                                                >
                                                    {completing ? "PROCESSING..." : "MARK AS COMPLETED 🏆"}
                                                </Button>
                                            ) : (
                                                <Link href={`/certificate/${id}`} className="block">
                                                    <Button
                                                        className="w-full py-5 rounded-2xl bg-white text-indigo-600 hover:bg-gray-50 text-sm font-black shadow-xl"
                                                    >
                                                        VIEW CERTIFICATE 🎓
                                                    </Button>
                                                </Link>
                                            )}
                                        </div>
                                    ) : (
                                        <Button
                                            onClick={handleEnroll}
                                            disabled={enrolling}
                                            className="w-full py-6 rounded-2xl bg-white text-indigo-600 hover:bg-gray-50 text-xl font-black shadow-2xl shadow-black/20"
                                        >
                                            {enrolling ? "JOINING..." : "ENROLL NOW"}
                                        </Button>
                                    )}
                                </div>
                            </Card>

                            {isEnrolled && (
                                <Card className="p-8 border-0 shadow-xl bg-white rounded-[3rem] text-center border-t-4 border-amber-400">
                                    <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6">Rate this Skill</h3>
                                    <div className="flex justify-center gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onClick={() => handleRate(star)}
                                                className={`transition-all hover:scale-125 ${rating >= star ? 'text-amber-400' : 'text-gray-200'}`}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 fill-current" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            </button>
                                        ))}
                                    </div>
                                    <p className="mt-4 text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Tell peers what you think</p>
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );
}
