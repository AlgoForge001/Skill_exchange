"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Input, Badge } from "@/components/ui";
import { SkillCategory } from "@/lib/types";
import { addTutor } from "@/lib/api";
import Link from "next/link";
import axios from "axios";

export default function RegisterTutorPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("Please login first to register as a tutor.");
            router.push("/login");
        }
    }, [router]);

    const [formData, setFormData] = useState({
        name: "",
        skill: "",
        category: "Tech" as SkillCategory,
        contactLink: "",
    });

    const categories: SkillCategory[] = ["Tech", "Music", "Design", "Academics"];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:5001/tutor/register", {}, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Update role locally
            localStorage.setItem("userRole", "tutor");

            setSuccess(true);
            setTimeout(() => {
                router.push("/tutor-dashboard");
            }, 3000);
        } catch (error: any) {
            const msg = error.response?.data?.message || "Registration failed. Please try again.";
            alert(msg);
            setIsSubmitting(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white px-6">
                <div className="text-center animate-in fade-in zoom-in duration-500">
                    <div className="h-24 w-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">You’re live!</h1>
                    <p className="text-xl text-gray-500 font-medium">Someone can now learn from you 🎉</p>
                    <p className="text-sm text-gray-400 mt-8 animate-pulse italic">Redirecting to directory...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pt-32 pb-20 px-6">
            <div className="max-w-xl mx-auto">
                <div className="text-center mb-12">
                    <Link href="/" className="inline-flex items-center text-gray-400 hover:text-indigo-600 transition-colors mb-8 group font-bold text-xs uppercase tracking-widest">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Directory
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3 tracking-tighter leading-tight">
                        Share your skill. <br /><span className="gradient-text">Help someone grow.</span>
                    </h1>
                    <p className="text-base text-gray-400 font-medium">It takes less than 10 seconds to make a difference.</p>
                </div>

                <Card className="p-8 border-0 shadow-2xl shadow-indigo-100/50 rounded-[2.5rem] bg-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-bl-[100px] -z-0"></div>

                    <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                        <Input
                            label="Full Name"
                            placeholder="e.g. Rahul Sharma"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Input
                                label="Skill You Can Teach"
                                placeholder="React, Guitar, Maths..."
                                value={formData.skill}
                                onChange={(e) => setFormData({ ...formData, skill: e.target.value })}
                                required
                            />
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value as SkillCategory })}
                                    className="px-4 py-3 rounded-2xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-50/50 font-bold h-[54px] appearance-none cursor-pointer"
                                >
                                    {categories.map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <Input
                            label="Contact Link"
                            placeholder="WhatsApp, Email or LinkedIn"
                            value={formData.contactLink}
                            onChange={(e) => setFormData({ ...formData, contactLink: e.target.value })}
                            required
                            type="url"
                        />

                        <Button
                            type="submit"
                            className="w-full py-4 rounded-xl text-xs uppercase tracking-widest font-black shadow-xl shadow-indigo-100"
                            variant="primary"
                        >
                            {isSubmitting ? "Just a moment..." : "Register as Tutor"}
                        </Button>
                    </form>
                </Card>
            </div>
        </div>
    );
}
