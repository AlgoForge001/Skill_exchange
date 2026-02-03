"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Badge, Button, Card } from "@/components/ui";
import axios from "axios";

export default function Home() {
  const [tutors, setTutors] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<any>("All");
  const [userRole, setUserRole] = useState<string | null>(null);

  const categories: string[] = ["All", "Tech", "Music", "Design", "Academics"];

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    setUserRole(role);
    fetchCourses();
    fetchRecommendations();

    // Listen for search events from Navbar
    const handleSearch = (e: any) => setSearchQuery(e.detail);
    window.addEventListener("search-skills", handleSearch);
    return () => window.removeEventListener("search-skills", handleSearch);
  }, [category]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const resp = await axios.get(`http://localhost:5001/courses/all?category=${category}`);
      setTutors(resp.data);
    } catch (error) {
      console.error("Failed to fetch courses", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const resp = await axios.get("http://localhost:5001/tutor/recommendations", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecommendations(resp.data || []);
    } catch (error) {
      console.error("Failed to fetch recommendations", error);
      setRecommendations([]); // Set empty array on error
    }
  };

  const filteredTutors = tutors.filter((t: any) =>
    t.courseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.tutorId?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group courses by category
  const coursesByCategory = {
    Tech: filteredTutors.filter((t: any) => t.category === 'Tech'),
    Music: filteredTutors.filter((t: any) => t.category === 'Music'),
    Design: filteredTutors.filter((t: any) => t.category === 'Design'),
    Academics: filteredTutors.filter((t: any) => t.category === 'Academics')
  };

  const copyToClipboard = (link: string) => {
    navigator.clipboard.writeText(link);
    alert("Contact link copied to clipboard!");
  };

  const tutorsCount = tutors.length;
  const uniqueSkillsCount = new Set(tutors.map((t: any) => t.category)).size;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/30">
      {/* Hero Section */}
      <header className="relative pt-44 pb-32 px-6 overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/20">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-gradient-to-br from-indigo-300/10 to-purple-300/10 rounded-full blur-[100px] float"></div>
        </div>

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/50 text-indigo-700 text-[10px] font-black uppercase tracking-widest mb-8 shadow-lg scale-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            {tutorsCount}+ Active Skills • Live Platform
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[0.9] fade-in">
            <span className="gradient-text block mb-2">Learn. Teach.</span>
            <span className="text-gray-900 tracking-tighter">Grow Together.</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-medium text-balance slide-in-right">
            The premier peer-to-peer learning platform where students become teachers and knowledge flows freely.
          </p>
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center bounce-in">
            {userRole === "tutor" ? (
              <Link href="/add-course">
                <Button
                  size="xl"
                  variant="gradient"
                  className="text-base px-12 py-6 rounded-2xl font-black shadow-2xl shadow-purple-200 uppercase tracking-wide"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  Share Your Expertise
                </Button>
              </Link>
            ) : (
              <Button
                onClick={() => scrollTo('search-section')}
                size="xl"
                variant="gradient"
                className="text-base px-12 py-6 rounded-2xl font-black shadow-2xl shadow-indigo-200 uppercase tracking-wide"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
                Explore Skills
              </Button>
            )}

            {/* Stats Display */}
            <div className="flex items-center gap-6 px-8 py-4 glass rounded-2xl border border-white/60 shadow-xl bg-white/50 backdrop-blur-xl">
              <div className="flex flex-col items-center">
                <span className="font-black text-indigo-600 text-3xl tracking-tighter">{tutorsCount}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Courses</span>
              </div>
              <div className="h-10 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
              <div className="flex flex-col items-center">
                <span className="font-black text-purple-600 text-3xl tracking-tighter">{uniqueSkillsCount}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Categories</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="search-section" className="max-w-6xl mx-auto px-6 mt-12 scroll-mt-32">
        {/* Category Filter - Enhanced */}
        <div className="flex gap-3 overflow-x-auto pb-10 scrollbar-hide justify-center">
          {categories.map((cat) => {
            const icons = {
              'All': '🎯',
              'Tech': '💻',
              'Music': '🎵',
              'Design': '🎨',
              'Academics': '📚'
            };
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`group relative px-8 py-4 rounded-2xl text-sm font-black transition-all duration-300 whitespace-nowrap uppercase tracking-wide overflow-hidden ${category === cat
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-200/50 scale-105"
                  : "bg-white text-gray-600 border-2 border-gray-100 hover:border-indigo-200 hover:text-indigo-600 hover:shadow-lg"
                  }`}
              >
                {/* Shimmer effect */}
                {category === cat && (
                  <span className="absolute inset-0 shimmer"></span>
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-lg">{icons[cat as keyof typeof icons]}</span>
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Recommendations Section */}
        {recommendations.length > 0 && (
          <section className="mb-20 animate-in fade-in slide-in-from-bottom-5 duration-1000">
            <div className="flex items-center gap-4 mb-10">
              <Badge color="bg-indigo-600 text-white rounded-lg px-4 py-1 font-black text-[10px] uppercase tracking-widest leading-none">AI Insight</Badge>
              <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase italic">Recommended for You</h2>
            </div>

            <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide">
              {recommendations.map((rec) => (
                <Link href={`/course/${rec._id}`} key={rec._id} className="min-w-[300px] group">
                  <Card className="p-8 border-0 shadow-lg bg-white rounded-[2.5rem] group-hover:-translate-y-2 transition-all duration-500">
                    <Badge color="bg-indigo-50 text-indigo-500 text-[10px] px-3 py-1 mb-4 rounded-lg font-black uppercase tracking-widest">{rec.category}</Badge>
                    <h3 className="text-lg font-black text-gray-900 mb-2 uppercase tracking-tight group-hover:text-indigo-600 transition-colors">{rec.courseName}</h3>
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Mastered by {rec.tutorId?.name}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Course Grid - Organized by Category */}
        <section id="tutors-section" className="mb-40 scroll-mt-40 space-y-20">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-80 bg-white/50 animate-pulse rounded-[3rem] border border-gray-100 shadow-sm"></div>
              ))}
            </div>
          ) : filteredTutors.length > 0 ? (
            <>
              {Object.entries(coursesByCategory).map(([categoryName, categoryCourses]: [string, any[]]) => (
                categoryCourses.length > 0 && (
                  <div key={categoryName}>
                    {/* Category Header */}
                    <div className="flex items-center gap-4 mb-10">
                      <div className="h-1 w-12 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full"></div>
                      <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">{categoryName}</h2>
                      <div className="h-1 flex-1 bg-gradient-to-r from-violet-600/20 to-transparent rounded-full"></div>
                      <span className="text-xs font-black text-gray-300 uppercase tracking-widest">{categoryCourses.length} Skills</span>
                    </div>

                    {/* Category Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                      {categoryCourses.map((tutor: any) => (
                        <Card key={tutor._id} className="group hover:-translate-y-2 transition-all duration-700 border-0 shadow-lg hover:shadow-2xl hover:shadow-indigo-100/50 rounded-[2.5rem] p-0 bg-white relative overflow-hidden card-hover">
                          {/* Decorative gradient overlay */}
                          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-indigo-100/50 via-purple-50/30 to-transparent rounded-bl-[120px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-purple-100/40 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"></div>

                          {/* Course Image */}
                          <div className="relative w-full h-56 overflow-hidden rounded-t-[2.5rem]">
                            <img
                              src={tutor.imageUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop'}
                              alt={tutor.courseName}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                            {/* Category Badge on Image */}
                            <div className="absolute top-4 left-4">
                              <Badge color={
                                tutor.category === 'Tech' ? 'bg-blue-600 text-white' :
                                  tutor.category === 'Music' ? 'bg-purple-600 text-white' :
                                    tutor.category === 'Design' ? 'bg-pink-600 text-white' :
                                      'bg-green-600 text-white'
                              } size="lg">
                                <span className="text-[10px] uppercase tracking-widest leading-none py-1 px-1">{tutor.category}</span>
                              </Badge>
                            </div>

                            {/* Rating on Image */}
                            <div className="absolute top-4 right-4 flex items-center gap-1.5 glass px-3 py-2 rounded-xl border border-white/40">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-amber-400" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              <span className="text-white font-black text-sm">
                                {tutor.ratings?.length > 0
                                  ? (tutor.ratings.reduce((acc: number, curr: any) => acc + curr.stars, 0) / tutor.ratings.length).toFixed(1)
                                  : "5.0"}
                              </span>
                            </div>
                          </div>

                          {/* Card Content */}
                          <div className="p-8 relative z-10">
                            {/* Tutor Avatar */}
                            <div className="flex items-center gap-4 mb-6">
                              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-200 uppercase tracking-tighter group-hover:scale-110 transition-transform duration-300">
                                {tutor.tutorId?.name.charAt(0)}
                              </div>
                              <div className="flex-1">
                                <Link href={`/tutor/${tutor.tutorId?._id}`} className="group/tutor flex items-center gap-1.5">
                                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider group-hover/tutor:text-indigo-600 transition-colors">BY {tutor.tutorId?.name}</p>
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-300 group-hover/tutor:text-indigo-600 opacity-0 group-hover/tutor:opacity-100 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                  </svg>
                                </Link>
                              </div>
                            </div>

                            {/* Course Title */}
                            <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors tracking-tight uppercase line-clamp-2 leading-tight">
                              {tutor.courseName}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-500 text-sm font-medium mb-6 line-clamp-2 leading-relaxed">
                              {tutor.description}
                            </p>

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                              <Link href={`/course/${tutor._id}`} className="flex-1">
                                <Button
                                  variant="gradient"
                                  className="w-full py-4 rounded-xl font-black uppercase tracking-wider text-[11px] shadow-lg"
                                >
                                  View Course
                                </Button>
                              </Link>
                              <Button
                                variant="secondary"
                                onClick={() => copyToClipboard(tutor.contactLink)}
                                className="p-4 rounded-xl aspect-square flex items-center justify-center border-2 border-gray-100 text-gray-400 hover:text-indigo-600 hover:border-indigo-200 transition-all hover:rotate-12 hover:scale-110"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                </svg>
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </>
          ) : (
            <div className="text-center py-40 bg-white rounded-[4rem] border-2 border-dashed border-gray-100 shadow-sm px-6">
              <div className="inline-flex items-center justify-center h-28 w-28 rounded-full bg-gray-50 text-gray-200 mb-10 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-14 w-14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-2xl text-gray-300 font-black mb-10 tracking-tighter uppercase italic">Silently waiting for experts...</p>
              <Button
                variant="outline"
                className="rounded-2xl px-12 py-4 font-black uppercase tracking-[0.2em] text-[10px] border-indigo-100 text-indigo-400"
                onClick={() => { setSearchQuery(""); setCategory("All"); }}
              >
                Reset Feed
              </Button>
            </div>
          )}
        </section>
      </main>

      {/* Footer - Redesigned */}
      <footer className="mt-40 border-t border-gray-100 bg-gradient-to-br from-slate-50 via-white to-indigo-50/20 py-24 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-indigo-100/30 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-100/30 to-transparent rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20 text-center md:text-left">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 justify-center md:justify-start mb-6">
                <div className="h-12 w-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-200">
                  S
                </div>
                <span className="text-2xl font-black text-gray-900 tracking-tight">Skill Exchange</span>
              </div>
              <p className="text-gray-600 text-base font-medium leading-relaxed mb-8 max-w-md">
                Empowering students to share knowledge, build skills, and create lasting impact through peer-to-peer learning.
              </p>
              <div className="flex gap-4 justify-center md:justify-start">
                <a href="#" className="h-11 w-11 rounded-xl bg-white border-2 border-gray-100 hover:border-indigo-200 flex items-center justify-center text-gray-600 hover:text-indigo-600 transition-all hover:scale-110 shadow-sm hover:shadow-md">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                </a>
                <a href="#" className="h-11 w-11 rounded-xl bg-white border-2 border-gray-100 hover:border-indigo-200 flex items-center justify-center text-gray-600 hover:text-indigo-600 transition-all hover:scale-110 shadow-sm hover:shadow-md">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
                </a>
                <a href="#" className="h-11 w-11 rounded-xl bg-white border-2 border-gray-100 hover:border-indigo-200 flex items-center justify-center text-gray-600 hover:text-indigo-600 transition-all hover:scale-110 shadow-sm hover:shadow-md">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-black text-gray-900 mb-6 uppercase tracking-wider text-sm">Platform</h4>
              <ul className="space-y-4 text-gray-600 font-semibold text-sm">
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200"><Link href="/">Browse Skills</Link></li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200"><Link href="/register-tutor">Become a Tutor</Link></li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200">How It Works</li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200">Success Stories</li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="font-black text-gray-900 mb-6 uppercase tracking-wider text-sm">Community</h4>
              <ul className="space-y-4 text-gray-600 font-semibold text-sm">
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200">Campus Chapters</li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200">Events</li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200">Blog</li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors hover:translate-x-1 duration-200">Support</li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-sm font-semibold">© 2026 Skill Exchange. Built with ❤️ by students, for students.</p>
            <div className="flex gap-8 text-sm font-semibold text-gray-500">
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
