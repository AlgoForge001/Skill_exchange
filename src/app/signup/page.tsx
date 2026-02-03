"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Input } from "@/components/ui";
import axios from "axios";

export default function SignUpPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await axios.post("http://localhost:5001/auth/signup", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("userRole", response.data.role);
                localStorage.setItem("userName", response.data.name);
                localStorage.setItem("userId", response.data.id);
                alert("Account created and logged in! 🎉");
                router.push("/");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/30 pt-32 pb-20 px-6 flex items-center justify-center">
            <div className="max-w-md w-full">
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center text-gray-400 hover:text-indigo-600 transition-colors mb-8 group font-black text-[10px] uppercase tracking-[0.2em]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Home
                    </Link>
                    <h1 className="text-2xl font-black text-gray-900 tracking-tighter mb-2 uppercase">Join Us</h1>
                    <p className="text-gray-400 font-bold text-xs tracking-tight">Sign up to start learning from peers</p>
                </div>

                <Card className="p-8 border-0 shadow-2xl shadow-indigo-100/30 rounded-[2.5rem] bg-white relative overflow-hidden ring-1 ring-gray-100">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/30 rounded-bl-[100px] -z-0"></div>

                    <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                        {error && (
                            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-xs font-bold uppercase tracking-tight border border-red-100 animate-in fade-in slide-in-from-top-1">
                                {error}
                            </div>
                        )}

                        <Input
                            label="Full Name"
                            placeholder="e.g. Anjali Gupta"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <Input
                            label="College Email"
                            placeholder="name@college.edu"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            type="email"
                            required
                        />
                        <Input
                            label="Password"
                            placeholder="Minimum 6 characters"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            type="password"
                            required
                        />

                        <Button
                            type="submit"
                            className="w-full py-4 rounded-xl text-xs uppercase tracking-widest shadow-xl shadow-indigo-100/50 font-black transition-all hover:scale-[1.02] mt-4"
                            variant="primary"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create Account"}
                        </Button>

                        <p className="text-center text-xs font-bold text-gray-400 uppercase tracking-widest mt-8">
                            Already a member? <Link href="/login" className="text-indigo-600 hover:underline">Log In</Link>
                        </p>
                    </form>
                </Card>
            </div>
        </div>
    );
}
