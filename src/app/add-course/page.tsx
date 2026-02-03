"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, Card, Input } from "@/components/ui";
import axios from "axios";

export default function AddCoursePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        courseName: "",
        category: "Tech",
        description: "",
        learningPoints: "",
        contactLink: "",
    });

    useEffect(() => {
        const role = localStorage.getItem("userRole");
        if (role !== "tutor") {
            router.push("/");
        }
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem("token");
            await axios.post(
                "http://localhost:5001/courses/add",
                formData,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            alert("Your course is now live 🎉");
            router.push("/tutor-dashboard");
        } catch (error: any) {
            alert(error.response?.data?.message || "Failed to add course.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/30 pt-32 pb-20 px-6">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-10">
                    <Link href="/tutor-dashboard" className="inline-flex items-center text-gray-400 hover:text-indigo-600 transition-colors mb-8 group font-black text-[10px] uppercase tracking-[0.2em]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Dashboard
                    </Link>
                    <h1 className="text-2xl font-black text-gray-900 tracking-tighter mb-2 uppercase">New Skill Offering</h1>
                    <p className="text-gray-400 font-bold text-xs tracking-tight">Fill in the details to share your expertise.</p>
                </div>

                <Card className="p-8 border-0 shadow-2xl shadow-indigo-100/30 rounded-[2.5rem] bg-white relative overflow-hidden ring-1 ring-gray-100">
                    <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                        <Input
                            label="Course / Skill Name"
                            placeholder="e.g. React, Guitar, DSA"
                            value={formData.courseName}
                            onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                            required
                        />

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                className="px-4 py-3 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50/50 font-bold h-[54px] appearance-none cursor-pointer"
                            >
                                <option value="Tech">Tech</option>
                                <option value="Music">Music</option>
                                <option value="Design">Design</option>
                                <option value="Academics">Academics</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">What students will learn (comma separated)</label>
                            <textarea
                                className="px-4 py-3 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50/50 font-bold min-h-[100px]"
                                placeholder="e.g. React Hooks, State Management, API Integration"
                                value={formData.learningPoints}
                                onChange={(e) => setFormData({ ...formData, learningPoints: e.target.value })}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full py-4 rounded-xl text-xs shadow-xl shadow-indigo-100/50 font-black tracking-widest uppercase transition-all hover:scale-[1.02] mt-4"
                            variant="primary"
                            disabled={loading}
                        >
                            {loading ? "Publishing Course..." : "Publish Course"}
                        </Button>
                    </form>
                </Card>
            </div>
        </div>
    );
}
