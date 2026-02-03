"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function ManageContentPage() {
    const params = useParams();
    const router = useRouter();
    const courseId = params.courseId as string;

    const [course, setCourse] = useState<any>(null);
    const [contents, setContents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Form state
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [contentType, setContentType] = useState("video");
    const [url, setUrl] = useState("");
    const [order, setOrder] = useState(0);
    const [editingId, setEditingId] = useState<string | null>(null);

    useEffect(() => {
        fetchCourse();
        fetchContents();
    }, [courseId]);

    const fetchCourse = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get(`http://localhost:5001/courses/${courseId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCourse(res.data);
        } catch (error) {
            console.error("Failed to fetch course", error);
        }
    };

    const fetchContents = async () => {
        try {
            const res = await axios.get(`http://localhost:5001/courses/${courseId}/content`);
            setContents(res.data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch contents", error);
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        try {
            if (editingId) {
                // Update existing content
                await axios.put(`http://localhost:5001/content/${editingId}`, {
                    title, description, contentType, url, order
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert("Content updated successfully! ✅");
            } else {
                // Add new content
                await axios.post(`http://localhost:5001/courses/${courseId}/content`, {
                    title, description, contentType, url, order
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert("Content added successfully! 🎉");
            }

            // Reset form
            setTitle("");
            setDescription("");
            setContentType("video");
            setUrl("");
            setOrder(0);
            setEditingId(null);
            fetchContents();
        } catch (error: any) {
            alert(error.response?.data?.message || "Failed to save content");
        }
    };

    const handleEdit = (content: any) => {
        setTitle(content.title);
        setDescription(content.description);
        setContentType(content.contentType);
        setUrl(content.url);
        setOrder(content.order);
        setEditingId(content._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (contentId: string) => {
        if (!confirm("Are you sure you want to delete this content?")) return;

        const token = localStorage.getItem("token");
        try {
            await axios.delete(`http://localhost:5001/content/${contentId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Content deleted successfully!");
            fetchContents();
        } catch (error: any) {
            alert(error.response?.data?.message || "Failed to delete content");
        }
    };

    const cancelEdit = () => {
        setTitle("");
        setDescription("");
        setContentType("video");
        setUrl("");
        setOrder(0);
        setEditingId(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50/30 pt-32 pb-20 px-6 flex items-center justify-center">
                <div className="text-2xl font-black text-gray-300 animate-pulse">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/30 pt-32 pb-20 px-6">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <Link href="/tutor-dashboard" className="inline-flex items-center text-gray-400 hover:text-indigo-600 transition-colors mb-8 group font-black text-[10px] uppercase tracking-[0.2em]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Dashboard
                    </Link>

                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-4 uppercase">
                        Manage Content
                    </h1>
                    <p className="text-lg text-gray-500 font-medium">
                        {course?.courseName}
                    </p>
                </div>

                {/* Add/Edit Content Form */}
                <Card className="p-10 mb-12 bg-white shadow-xl rounded-[3rem] border-0">
                    <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-tight">
                        {editingId ? "Edit Content" : "Add New Content"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest">Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                                placeholder="e.g., Introduction to React Hooks"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest">Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                                placeholder="Brief description of this content..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest">Content Type</label>
                                <select
                                    value={contentType}
                                    onChange={(e) => setContentType(e.target.value)}
                                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                                >
                                    <option value="video">Video (YouTube/Vimeo)</option>
                                    <option value="pdf">PDF Document</option>
                                    <option value="link">External Link</option>
                                    <option value="document">Document/Resource</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest">Order</label>
                                <input
                                    type="number"
                                    value={order}
                                    onChange={(e) => setOrder(parseInt(e.target.value))}
                                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-widest">URL</label>
                            <input
                                type="url"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                required
                                className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                                placeholder="https://..."
                            />
                            <p className="text-xs text-gray-400 mt-2 font-medium">
                                For videos: YouTube or Vimeo URL. For PDFs: Direct link to PDF file.
                            </p>
                        </div>

                        <div className="flex gap-4">
                            <Button
                                type="submit"
                                className="px-8 py-4 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 font-black uppercase tracking-widest text-xs"
                            >
                                {editingId ? "Update Content" : "Add Content"}
                            </Button>
                            {editingId && (
                                <Button
                                    type="button"
                                    onClick={cancelEdit}
                                    variant="outline"
                                    className="px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs"
                                >
                                    Cancel
                                </Button>
                            )}
                        </div>
                    </form>
                </Card>

                {/* Content List */}
                <div>
                    <h2 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-tight">
                        Course Materials ({contents.length})
                    </h2>

                    {contents.length === 0 ? (
                        <Card className="p-20 text-center bg-white shadow-sm rounded-[3rem] border-2 border-dashed border-gray-100">
                            <p className="text-gray-300 font-black text-lg uppercase">No content added yet</p>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {contents.map((content) => (
                                <Card key={content._id} className="p-6 bg-white shadow-lg rounded-2xl border-0 hover:shadow-xl transition-shadow">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                                                    {content.contentType}
                                                </span>
                                                <span className="text-xs text-gray-400 font-bold">Order: {content.order}</span>
                                            </div>
                                            <h3 className="text-lg font-black text-gray-900 mb-1">{content.title}</h3>
                                            {content.description && (
                                                <p className="text-sm text-gray-500 mb-2 font-medium">{content.description}</p>
                                            )}
                                            <a
                                                href={content.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs text-indigo-600 hover:underline font-medium break-all"
                                            >
                                                {content.url}
                                            </a>
                                        </div>

                                        <div className="flex gap-2 ml-4">
                                            <Button
                                                onClick={() => handleEdit(content)}
                                                variant="outline"
                                                className="px-4 py-2 rounded-lg text-xs font-black uppercase"
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                onClick={() => handleDelete(content._id)}
                                                variant="outline"
                                                className="px-4 py-2 rounded-lg text-xs font-black uppercase text-red-600 border-red-200 hover:bg-red-50"
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
