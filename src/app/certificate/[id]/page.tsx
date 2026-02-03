"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Button, Card } from "@/components/ui";

export default function CertificatePage() {
    const { id } = useParams();
    const router = useRouter();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCertificate = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
                return;
            }

            try {
                // We fetch the course and the user's certificates to match
                const courseResp = await axios.get(`http://localhost:5001/courses/${id}`);
                const userResp = await axios.get("http://localhost:5001/auth/me", {
                    headers: { Authorization: `Bearer ${token}` }
                });

                const cert = userResp.data.certificates.find((c: any) => c.courseId === id);

                if (!cert) {
                    alert("Certificate not found. Please complete the course first.");
                    router.push(`/course/${id}`);
                    return;
                }

                setData({
                    course: courseResp.data,
                    user: userResp.data,
                    cert
                });
            } catch (error) {
                console.error("Failed to fetch certificate", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCertificate();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50/30">
            <div className="h-12 w-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    if (!data) return null;

    return (
        <div className="min-h-screen bg-slate-100/50 pt-32 pb-20 px-6 print:pt-0 print:pb-0 print:bg-white">
            <div className="max-w-4xl mx-auto print:max-w-full">
                <div className="mb-12 print:hidden flex justify-between items-center">
                    <Link href={`/course/${id}`} className="inline-flex items-center text-gray-400 hover:text-indigo-600 transition-colors font-black text-[10px] uppercase tracking-[0.2em]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Course
                    </Link>
                    <Button onClick={() => window.print()} className="rounded-xl px-8 py-3 font-black text-xs uppercase tracking-widest shadow-xl">
                        Download / Print
                    </Button>
                </div>

                <Card className="p-16 border-8 border-indigo-600 rounded-none bg-white relative overflow-hidden shadow-2xl print:shadow-none print:border-4">
                    {/* Background Ornaments */}
                    <div className="absolute top-0 left-0 w-32 h-32 border-t-8 border-l-8 border-indigo-600/20 translate-x-8 translate-y-8 pointer-events-none"></div>
                    <div className="absolute bottom-0 right-0 w-32 h-32 border-b-8 border-r-8 border-indigo-600/20 -translate-x-8 -translate-y-8 pointer-events-none"></div>

                    <div className="text-center relative z-10">
                        <div className="mb-12">
                            <div className="h-20 w-20 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-4xl mx-auto shadow-xl mb-6">S</div>
                            <h4 className="text-indigo-600 font-black uppercase tracking-[0.4em] text-xs">Open Skill-Exchange Platform</h4>
                        </div>

                        <h1 className="text-6xl font-black text-gray-900 tracking-tighter uppercase mb-2">Certificate</h1>
                        <h2 className="text-xl font-bold text-gray-400 uppercase tracking-[0.3em] mb-16">Of Completion</h2>

                        <p className="text-gray-400 font-medium italic mb-2 tracking-tight">This is to certify that</p>
                        <h3 className="text-5xl font-black text-gray-900 tracking-tight uppercase border-b-4 border-gray-100 pb-4 inline-block mb-12 min-w-[300px]">
                            {data.user.name}
                        </h3>

                        <p className="text-gray-400 font-medium italic mb-6">has successfully mastered the skill of</p>
                        <h4 className="text-4xl font-black text-indigo-600 tracking-tighter uppercase mb-20 leading-tight">
                            {data.course.courseName}
                        </h4>

                        <div className="flex justify-between items-end max-w-2xl mx-auto pt-12 border-t border-gray-100">
                            <div className="text-left">
                                <p className="text-xl font-bold text-gray-900 tracking-tighter uppercase">{data.course.tutorId?.name}</p>
                                <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Skill Tutor</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-bold text-gray-900 tracking-tighter uppercase">{new Date(data.cert.issueDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Issue Date</p>
                            </div>
                        </div>

                        <div className="mt-20 pt-10 border-t border-dashed border-gray-100">
                            <p className="text-[10px] font-mono text-gray-300 uppercase tracking-widest">Verify at skill-exchange.pk/verify/{data.cert.certId}</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
