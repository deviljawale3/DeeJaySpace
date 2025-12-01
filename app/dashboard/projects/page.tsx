
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Github, ArrowRight, Loader2 } from "lucide-react";

interface Project {
    id: string;
    name: string;
    repoUrl: string;
    branch: string;
    updatedAt: string;
    deployments: { status: string; url: string | null }[];
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/projects")
            .then((res) => res.json())
            .then((data) => {
                setProjects(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        My Projects
                    </h1>
                    <p className="text-slate-400 mt-2">
                        Manage your deployments and environment variables.
                    </p>
                </div>
                <Link
                    href="/dashboard/projects/new"
                    className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-medium shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all"
                >
                    <Plus className="w-4 h-4" /> New Project
                </Link>
            </div>

            {projects.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-800 rounded-2xl bg-slate-900/50">
                    <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Github className="w-8 h-8 text-slate-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">No projects yet</h3>
                    <p className="text-slate-400 mb-6 max-w-md mx-auto">
                        Connect a GitHub repository to deploy your first project to DeeJay Space.
                    </p>
                    <Link
                        href="/dashboard/projects/new"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                    >
                        Import from GitHub <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Link
                            key={project.id}
                            href={`/dashboard/projects/${project.id}`}
                            className="group block p-6 bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 rounded-2xl transition-all hover:bg-slate-900"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-colors">
                                    <Github className="w-5 h-5" />
                                </div>
                                {project.deployments[0] && (
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${project.deployments[0].status === 'READY'
                                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                            : project.deployments[0].status === 'FAILED'
                                                ? 'bg-red-500/10 text-red-400 border-red-500/20'
                                                : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                        }`}>
                                        {project.deployments[0].status}
                                    </span>
                                )}
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                                {project.name}
                            </h3>
                            <p className="text-sm text-slate-500 truncate mb-4">
                                {project.repoUrl}
                            </p>
                            <div className="flex items-center text-xs text-slate-400 gap-4">
                                <span>{project.branch}</span>
                                <span>•</span>
                                <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
