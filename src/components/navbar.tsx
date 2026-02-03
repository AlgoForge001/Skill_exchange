"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui";

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userRole, setUserRole] = useState("learner");
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("userRole");
        setIsLoggedIn(!!token);
        setUserRole(role || "learner");
    }, [pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userRole");
        localStorage.removeItem("userName");
        setIsLoggedIn(false);
        setUserRole("learner");
        router.push("/");
    };

    const isActive = (path: string) => pathname === path;

    return (
        <nav className="fixed top-0 left-0 w-full bg-white z-50 border-b border-gray-100 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center gap-2 cursor-pointer group">
                        <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform duration-500">S</div>
                        <span className="text-lg font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent tracking-tighter">
                            Open Skill-Exchange
                        </span>
                    </Link>

                    <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-slate-400 text-[9px] font-black uppercase tracking-widest">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        20+ Courses Live
                    </div>
                </div>

                {/* Compact Search Bar */}
                <div className="hidden md:flex flex-1 max-w-sm mx-8">
                    <div className="relative w-full">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Search by skill..."
                            onChange={(e) => {
                                window.dispatchEvent(new CustomEvent("search-skills", { detail: e.target.value }));
                            }}
                            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-100 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all bg-gray-50/50 text-xs font-medium placeholder:text-gray-300"
                        />
                    </div>
                </div>

                <div className="hidden md:flex items-center gap-2">
                    <Link href="/leaderboard" className={`mr-4 font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:text-indigo-600 ${isActive('/leaderboard') ? 'text-indigo-600' : 'text-gray-400'}`}>
                        Leaderboard
                    </Link>
                    <div className="flex items-center gap-1 mr-4 pr-4 border-r border-gray-100">
                        {isLoggedIn ? (
                            <>
                                <Link href="/learner-dashboard">
                                    <button
                                        className={`px-5 py-2 font-black text-xs uppercase tracking-[0.2em] transition-all hover:text-indigo-600 ${isActive('/learner-dashboard') ? 'text-indigo-600' : 'text-gray-400'}`}
                                    >
                                        My Learning
                                    </button>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="px-5 py-2 font-black text-xs uppercase tracking-[0.2em] transition-all text-gray-400 hover:text-red-500"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login">
                                    <button
                                        className={`px-5 py-2 font-black text-xs uppercase tracking-[0.2em] transition-all hover:text-indigo-600 ${isActive('/login') ? 'text-indigo-600' : 'text-gray-400'}`}
                                    >
                                        Login
                                    </button>
                                </Link>
                                <Link href="/signup">
                                    <button
                                        className={`px-5 py-2 font-black text-xs uppercase tracking-[0.2em] transition-all hover:text-indigo-600 ${isActive('/signup') ? 'text-indigo-600' : 'text-gray-400'}`}
                                    >
                                        Sign Up
                                    </button>
                                </Link>
                            </>
                        )}
                    </div>

                    {userRole === "tutor" ? (
                        <Link href="/tutor-dashboard">
                            <Button
                                variant={isActive('/tutor-dashboard') ? 'primary' : 'outline'}
                                className={`font-black tracking-widest uppercase text-[10px] px-6 h-11 rounded-xl transition-all ${isActive('/tutor-dashboard') ? 'shadow-lg shadow-indigo-100' : 'border-indigo-50 text-indigo-500 hover:bg-indigo-50'}`}
                            >
                                Dashboard
                            </Button>
                        </Link>
                    ) : (
                        <Link href="/register-tutor">
                            <Button
                                variant={isActive('/register-tutor') ? 'primary' : 'outline'}
                                className={`font-black tracking-widest uppercase text-[10px] px-6 h-11 rounded-xl transition-all ${isActive('/register-tutor') ? 'shadow-lg shadow-indigo-100' : 'border-indigo-50 text-indigo-500 hover:bg-indigo-50'}`}
                            >
                                Register as Tutor
                            </Button>
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 p-8 flex flex-col gap-6 animate-in slide-in-from-top-4 duration-500 shadow-2xl">
                    {!isLoggedIn ? (
                        <>
                            <Link
                                href="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-left py-2 font-black uppercase text-[10px] tracking-[0.3em] border-b border-gray-50 pb-4 ${isActive('/login') ? 'text-indigo-600' : 'text-gray-400'}`}
                            >
                                Login
                            </Link>
                            <Link
                                href="/signup"
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-left py-2 font-black uppercase text-[10px] tracking-[0.3em] border-b border-gray-50 pb-4 ${isActive('/signup') ? 'text-indigo-600' : 'text-gray-400'}`}
                            >
                                Sign Up
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/learner-dashboard"
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-left py-2 font-black uppercase text-[10px] tracking-[0.3em] border-b border-gray-50 pb-4 ${isActive('/learner-dashboard') ? 'text-indigo-600' : 'text-gray-400'}`}
                            >
                                My Learning
                            </Link>
                            <button
                                onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                                className="text-left py-2 font-black uppercase text-[10px] tracking-[0.3em] border-b border-gray-50 pb-4 text-gray-400 hover:text-red-500"
                            >
                                Logout
                            </button>
                        </>
                    )}
                    {userRole === "tutor" ? (
                        <Link
                            href="/tutor-dashboard"
                            onClick={() => setIsMenuOpen(false)}
                            className={`text-left py-4 font-black text-xs uppercase tracking-widest flex justify-between items-center group ${isActive('/tutor-dashboard') ? 'text-indigo-600' : 'text-indigo-400'}`}
                        >
                            Tutor Dashboard
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    ) : (
                        <Link
                            href="/register-tutor"
                            onClick={() => setIsMenuOpen(false)}
                            className={`text-left py-4 font-black text-xs uppercase tracking-widest flex justify-between items-center group ${isActive('/register-tutor') ? 'text-indigo-600' : 'text-indigo-400'}`}
                        >
                            Register as Tutor
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
};
