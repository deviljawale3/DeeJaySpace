
"use client";

import { useState } from "react";
import { Plus, GitBranch, ExternalLink, Play, Loader2, Github } from "lucide-react";
import { useRouter } from "next/navigation";

interface Project {
    id: string;
    name: string;
    repoUrl: string;
    framework: string;
    deployments: Deployment[];
}

interface Deployment {
    id: string;
    status: string;
    url: string | null;
    createdAt: string;
}

export default function ProjectList({ initialProjects }: { initialProjects: Project[] }) {
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [isCreating, setIsCreating] = useState(false);
    const [newProject, setNewProject] = useState({ name: "", repoUrl: "", framework: "nextjs" });
    const [loading, setLoading] = useState(false);
    const [deploying, setDeploying] = useState<string | null>(null);
    const router = useRouter();

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("/api/projects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newProject),
            });

            if (res.ok) {
                const project = await res.json();
                setProjects([project, ...projects]);
                setIsCreating(false);
                setNewProject({ name: "", repoUrl: "", framework: "nextjs" });
                router.refresh();
            }
        } catch (error) {
            console.error("Failed to create project", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeploy = async (projectId: string) => {
        setDeploying(projectId);
        try {
            const res = await fetch(`/api/projects/${projectId}/deploy`, {
                method: "POST",
            });

            if (res.ok) {
                alert("Deployment triggered!");
                router.refresh();
            }
        } catch (error) {
            console.error("Failed to deploy", error);
        } finally {
            setDeploying(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Your Projects</h2>
                <button
                    onClick={() => setIsCreating(!isCreating)}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus className="w-4 h-4" /> New Project
                </button>
            </div>

            {isCreating && (
                <div className="bg-slate-900/50 border border-white/10 rounded-xl p-6 animate-in fade-in slide-in-from-top-4">
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Project Name</label>
                            <input
                                type="text"
                                required
                                value={newProject.name}
                                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                                className="w-full bg-slate-950 border border-white/10 rounded-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                                placeholder="my-awesome-app"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Repository URL</label>
                            <input
                                type="url"
                                required
                                value={newProject.repoUrl}
                                onChange={(e) => setNewProject({ ...newProject, repoUrl: e.target.value })}
                                className="w-full bg-slate-950 border border-white/10 rounded-lg py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                                placeholder="https://github.com/username/repo"
                            />
                        </div>
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setIsCreating(false)}
                                className="px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Project"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-4">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="bg-slate-900/50 border border-white/10 rounded-xl p-6"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    {project.name}
                                    <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-white/10 text-slate-400">
                                        {project.framework}
                                    </span>
                                </h3>
                                <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-slate-400 hover:text-cyan-400 flex items-center gap-1 mt-1"
                                >
                                    <Github className="w-3 h-3" /> {project.repoUrl}
                                </a>
                            </div>
                            <button
                                onClick={() => handleDeploy(project.id)}
                                disabled={deploying === project.id}
                                className="bg-white/5 hover:bg-white/10 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                            >
                                {deploying === project.id ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                    <Play className="w-3 h-3" />
                                )}
                                Deploy
                            </button>
                        </div>

                        {project.deployments.length > 0 ? (
                            <div className="border-t border-white/5 pt-4">
                                <div className="text-xs font-medium text-slate-500 uppercase mb-2">Latest Deployment</div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${project.deployments[0].status === 'READY' ? 'bg-green-500' :
                                                project.deployments[0].status === 'FAILED' ? 'bg-red-500' :
                                                    'bg-yellow-500 animate-pulse'
                                            }`} />
                                        <span className="text-sm text-slate-300">{project.deployments[0].status}</span>
                                        <span className="text-xs text-slate-500">
                                            {new Date(project.deployments[0].createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    {project.deployments[0].url && (
                                        <a
                                            href={project.deployments[0].url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-cyan-400 hover:text-cyan-300 text-sm flex items-center gap-1"
                                        >
                                            Visit <ExternalLink className="w-3 h-3" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="border-t border-white/5 pt-4 text-sm text-slate-500">
                                No deployments yet
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
