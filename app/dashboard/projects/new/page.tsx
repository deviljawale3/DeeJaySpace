
"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Github, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

function NewProjectForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        repoUrl: "",
        branch: "main",
        framework: "nextjs"
    });

    useEffect(() => {
        const repoUrlParam = searchParams.get("repoUrl");
        if (repoUrlParam) {
            setFormData(prev => ({ ...prev, repoUrl: repoUrlParam }));
            // Try to extract name from repo url
            const parts = repoUrlParam.split('/');
            if (parts.length > 0) {
                const repoName = parts[parts.length - 1].replace('.git', '');
                setFormData(prev => ({ ...prev, name: repoName }));
            }
        }
    }, [searchParams]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/projects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error("Failed to create project");

            const project = await res.json();
            router.push(`/dashboard/projects/${project.id}`);
        } catch (error) {
            console.error(error);
            alert("Failed to create project");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <Link
                href="/dashboard/projects"
                className="inline-flex items-center text-sm text-slate-400 hover:text-white mb-6 transition-colors"
            >
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
            </Link>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center">
                        <Github className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Import Git Repository</h1>
                        <p className="text-slate-400">Deploy your GitHub project to DeeJay Space.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Project Name
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="my-awesome-app"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            GitHub Repository URL
                        </label>
                        <input
                            type="url"
                            required
                            value={formData.repoUrl}
                            onChange={(e) => setFormData({ ...formData, repoUrl: e.target.value })}
                            placeholder="https://github.com/username/repo"
                            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Branch
                            </label>
                            <input
                                type="text"
                                value={formData.branch}
                                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Framework Preset
                            </label>
                            <select
                                value={formData.framework}
                                onChange={(e) => setFormData({ ...formData, framework: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                            >
                                <option value="nextjs">Next.js</option>
                                <option value="react">React</option>
                                <option value="node">Node.js</option>
                                <option value="static">Static HTML</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-bold shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Creating Project...
                                </>
                            ) : (
                                "Deploy Project"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function NewProjectPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center h-64"><Loader2 className="w-8 h-8 animate-spin text-cyan-500" /></div>}>
            <NewProjectForm />
        </Suspense>
    );
}
