
"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { Github, ArrowLeft, Loader2, Play, Trash2, ExternalLink, RefreshCw } from "lucide-react";
import Link from "next/link";

interface Project {
    id: string;
    name: string;
    repoUrl: string;
    branch: string;
    deployments: Deployment[];
    envVars: EnvVar[];
}

interface Deployment {
    id: string;
    status: string;
    createdAt: string;
    url: string | null;
    logs: string | null;
}

interface EnvVar {
    id: string;
    key: string;
    value: string;
}

export default function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'overview' | 'deployments' | 'settings'>('overview');
    const [deploying, setDeploying] = useState(false);

    // Env Var State
    const [newEnvKey, setNewEnvKey] = useState("");
    const [newEnvValue, setNewEnvValue] = useState("");
    const [addingEnv, setAddingEnv] = useState(false);

    const fetchProject = async () => {
        try {
            const res = await fetch(`/api/projects/${id}`);
            if (res.ok) {
                const data = await res.json();
                setProject(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProject();
        // Poll for updates if there is a queued deployment
        const interval = setInterval(() => {
            // Simple polling every 5s to check status
            fetch(`/api/projects/${id}/deployments`)
                .then(res => res.json())
                .then(deps => {
                    setProject(prev => prev ? { ...prev, deployments: deps } : null);
                });
        }, 5000);
        return () => clearInterval(interval);
    }, [id]);

    const handleDeploy = async () => {
        setDeploying(true);
        try {
            await fetch(`/api/projects/${id}/deploy`, { method: "POST" });
            fetchProject(); // Refresh immediately
        } catch (error) {
            console.error(error);
        } finally {
            setDeploying(false);
        }
    };

    const handleAddEnv = async (e: React.FormEvent) => {
        e.preventDefault();
        setAddingEnv(true);
        try {
            await fetch(`/api/projects/${id}/env`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key: newEnvKey, value: newEnvValue }),
            });
            setNewEnvKey("");
            setNewEnvValue("");
            // Refresh env vars
            const res = await fetch(`/api/projects/${id}/env`);
            const envs = await res.json();
            setProject(prev => prev ? { ...prev, envVars: envs } : null);
        } catch (error) {
            console.error(error);
        } finally {
            setAddingEnv(false);
        }
    };

    const handleDeleteEnv = async (envId: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            await fetch(`/api/projects/${id}/env?envId=${envId}`, { method: "DELETE" });
            setProject(prev => prev ? { ...prev, envVars: prev.envVars.filter(e => e.id !== envId) } : null);
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-cyan-500" /></div>;
    if (!project) return <div className="p-8 text-center">Project not found</div>;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard/projects" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors">
                        <ArrowLeft className="w-5 h-5 text-slate-400" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                            {project.name}
                            <a href={project.repoUrl} target="_blank" className="text-slate-500 hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                        </h1>
                        <p className="text-slate-400 text-sm">{project.repoUrl} • {project.branch}</p>
                    </div>
                </div>
                <button
                    onClick={handleDeploy}
                    disabled={deploying}
                    className="px-4 py-2 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                    {deploying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                    Deploy Now
                </button>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-800 flex gap-6">
                {['overview', 'deployments', 'settings'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`pb-4 text-sm font-medium capitalize transition-colors border-b-2 ${activeTab === tab
                                ? 'text-cyan-400 border-cyan-400'
                                : 'text-slate-400 border-transparent hover:text-white'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="min-h-[400px]">
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-white mb-4">Latest Deployment</h3>
                            {project.deployments[0] ? (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${project.deployments[0].status === 'READY' ? 'bg-green-500/10 text-green-400' :
                                                project.deployments[0].status === 'FAILED' ? 'bg-red-500/10 text-red-400' :
                                                    'bg-yellow-500/10 text-yellow-400'
                                            }`}>
                                            {project.deployments[0].status}
                                        </span>
                                        <span className="text-slate-500 text-sm">
                                            {new Date(project.deployments[0].createdAt).toLocaleString()}
                                        </span>
                                    </div>
                                    {project.deployments[0].url && (
                                        <a
                                            href={project.deployments[0].url}
                                            target="_blank"
                                            className="block w-full py-3 bg-slate-800 hover:bg-slate-700 text-center rounded-xl text-cyan-400 font-medium transition-colors"
                                        >
                                            Visit Website <ExternalLink className="w-4 h-4 inline ml-2" />
                                        </a>
                                    )}
                                </div>
                            ) : (
                                <p className="text-slate-500">No deployments yet.</p>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'deployments' && (
                    <div className="space-y-4">
                        {project.deployments.map((dep) => (
                            <div key={dep.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <span className={`w-2 h-2 rounded-full ${dep.status === 'READY' ? 'bg-green-500' :
                                                dep.status === 'FAILED' ? 'bg-red-500' :
                                                    'bg-yellow-500 animate-pulse'
                                            }`} />
                                        <span className="font-medium text-white">{dep.status}</span>
                                    </div>
                                    <p className="text-xs text-slate-500">{new Date(dep.createdAt).toLocaleString()}</p>
                                </div>
                                {dep.url && (
                                    <a href={dep.url} target="_blank" className="text-cyan-400 hover:underline text-sm">
                                        Visit
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="max-w-2xl">
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
                            <h3 className="text-lg font-bold text-white mb-4">Environment Variables</h3>
                            <p className="text-slate-400 text-sm mb-6">
                                Secrets and keys available to your application at build and runtime.
                            </p>

                            <div className="space-y-4 mb-8">
                                {project.envVars.map((env) => (
                                    <div key={env.id} className="flex items-center gap-4 bg-slate-950 p-3 rounded-lg border border-slate-800">
                                        <div className="flex-1 font-mono text-sm text-cyan-400">{env.key}</div>
                                        <div className="flex-1 font-mono text-sm text-slate-500">•••••••••••••</div>
                                        <button
                                            onClick={() => handleDeleteEnv(env.id)}
                                            className="text-slate-500 hover:text-red-400 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={handleAddEnv} className="flex gap-4">
                                <input
                                    type="text"
                                    placeholder="KEY"
                                    required
                                    value={newEnvKey}
                                    onChange={(e) => setNewEnvKey(e.target.value)}
                                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-500/50"
                                />
                                <input
                                    type="text"
                                    placeholder="VALUE"
                                    required
                                    value={newEnvValue}
                                    onChange={(e) => setNewEnvValue(e.target.value)}
                                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-500/50"
                                />
                                <button
                                    type="submit"
                                    disabled={addingEnv}
                                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
                                >
                                    {addingEnv ? <Loader2 className="w-4 h-4 animate-spin" /> : "Add"}
                                </button>
                            </form>
                        </div>

                        <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-red-400 mb-2">Danger Zone</h3>
                            <p className="text-slate-400 text-sm mb-4">
                                Permanently delete this project and all its deployments.
                            </p>
                            <button className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/50 rounded-xl font-medium transition-colors">
                                Delete Project
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
