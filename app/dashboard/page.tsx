'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, ExternalLink, Globe, HardDrive, Sparkles, Zap } from 'lucide-react';
import { AiSite } from '@prisma/client';
import { useSession } from 'next-auth/react';

interface Project {
    id: string;
    name: string;
    repoUrl: string;
    updatedAt: string;
    deployments: { status: string }[];
}

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const [sites, setSites] = useState<AiSite[]>([]);
    const [loading, setLoading] = useState(true);

    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        if (status === 'authenticated') {
            fetchSites();
            fetchProjects();
        } else if (status === 'unauthenticated') {
            setLoading(false);
        }
    }, [status]);

    const fetchSites = async () => {
        try {
            const res = await fetch(`/api/sites/list`);
            const data = await res.json();
            if (data.sites) {
                setSites(data.sites);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchProjects = async () => {
        try {
            const res = await fetch(`/api/projects`);
            const data = await res.json();
            if (Array.isArray(data)) {
                setProjects(data);
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (status === 'loading') {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-cyan-500/30 border-t-cyan-500 animate-spin" />
                    <div className="text-cyan-400 font-medium animate-pulse">Loading command center...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* WELCOME SECTION */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold mb-2 tracking-tight">
                        Welcome back, <span className="text-gradient">{session?.user?.name || 'Commander'}</span>
                    </h1>
                    <p className="text-slate-400 text-lg">Your digital empire is ready for expansion.</p>
                </div>
                <div className="flex gap-4">
                    <Link
                        href="/dashboard/projects/new"
                        className="px-6 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold flex items-center gap-3 transition-all border border-slate-700 hover:border-cyan-500/30"
                    >
                        <Plus className="w-5 h-5" />
                        <span>New Project</span>
                    </Link>
                    <Link
                        href="/dashboard/builder"
                        className="group relative px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-white rounded-xl font-bold flex items-center gap-3 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        <Sparkles className="w-5 h-5" />
                        <span>Launch New Site</span>
                    </Link>
                </div>
            </div>

            {/* STATS GRID */}
            <div className="grid md:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Zap className="w-24 h-24 text-cyan-500" />
                    </div>
                    <div className="relative z-10">
                        <div className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">Current Plan</div>
                        <div className="text-3xl font-bold text-white mb-1">{session?.user?.plan || 'Student Orbit'}</div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            System Active
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Globe className="w-24 h-24 text-purple-500" />
                    </div>
                    <div className="relative z-10">
                        <div className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">Active Projects</div>
                        <div className="text-3xl font-bold text-white mb-1">
                            {projects.length}
                        </div>
                        <div className="text-xs text-purple-400 mt-2">
                            {projects.length > 0 ? 'Deployments Operational' : 'No Active Projects'}
                        </div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <HardDrive className="w-24 h-24 text-blue-500" />
                    </div>
                    <div className="relative z-10">
                        <div className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">AI Sites</div>
                        <div className="text-3xl font-bold text-white mb-1">{sites.length}</div>
                        <div className="text-xs text-blue-400 mt-2">Generated Sites</div>
                    </div>
                </div>
            </div>

            {/* RECENT PROJECTS */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Zap className="w-5 h-5 text-cyan-400" /> Recent Projects
                    </h2>
                    {projects.length > 0 && (
                        <Link href="/dashboard/projects" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1 hover:gap-2 transition-all">
                            View All Projects <ExternalLink className="w-3 h-3" />
                        </Link>
                    )}
                </div>

                {projects.length === 0 ? (
                    <div className="glass-card rounded-2xl p-8 text-center border border-dashed border-white/10 mb-8">
                        <p className="text-slate-400 mb-4">No projects deployed yet.</p>
                        <Link href="/dashboard/projects/new" className="text-cyan-400 hover:underline">Create your first project</Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        {projects.slice(0, 3).map((project) => (
                            <Link key={project.id} href={`/dashboard/projects/${project.id}`} className="glass-card rounded-2xl p-6 group hover:bg-slate-800 transition-all border border-white/5 hover:border-cyan-500/30">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-cyan-500/10 group-hover:text-cyan-400 transition-colors">
                                        <Zap className="w-5 h-5" />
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
                                    <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* RECENT AI SITES */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Globe className="w-5 h-5 text-purple-400" /> Recent AI Sites
                    </h2>
                    {sites.length > 0 && (
                        <Link href="/dashboard/sites" className="text-sm font-medium text-purple-400 hover:text-purple-300 flex items-center gap-1 hover:gap-2 transition-all">
                            View All Sites <ExternalLink className="w-3 h-3" />
                        </Link>
                    )}
                </div>

                {sites.length === 0 ? (
                    <div className="glass-card rounded-2xl p-12 text-center border border-dashed border-white/10 hover:border-cyan-500/30 transition-colors group">
                        <div className="w-20 h-20 bg-slate-900/50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/5 group-hover:border-cyan-500/30 shadow-[0_0_30px_rgba(0,0,0,0.2)] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                            <Globe className="w-10 h-10 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-white">No active AI sites detected</h3>
                        <p className="text-slate-400 mb-8 max-w-md mx-auto">
                            Your fleet is empty. Initialize the AI builder to launch your first digital asset into orbit.
                        </p>
                        <Link href="/dashboard/builder" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300 hover:underline decoration-cyan-500/30 underline-offset-4">
                            Initialize Launch Sequence <ExternalLink className="w-4 h-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sites.slice(0, 3).map((site) => (
                            <Link key={site.id} href={`/dashboard/builder?siteId=${site.id}`} className="glass-card rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.4)] border border-white/5 hover:border-purple-500/30">
                                <div className="h-48 bg-slate-900/50 relative border-b border-white/5 flex items-center justify-center overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="text-slate-600 group-hover:text-purple-400 transition-colors duration-500 transform group-hover:scale-110">
                                        <Globe className="w-16 h-16" />
                                    </div>

                                    {/* Status Badge */}
                                    <div className="absolute top-4 right-4 px-2 py-1 rounded-md bg-black/40 backdrop-blur-md border border-white/10 text-xs font-medium text-green-400 flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                        Online
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="font-bold text-lg mb-2 truncate text-white group-hover:text-purple-400 transition-colors">{site.title || 'Untitled Project'}</h3>
                                    <p className="text-sm text-slate-400 mb-4 line-clamp-2">{site.description || 'No description provided.'}</p>
                                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
                                        <span>ID: {site.id.slice(0, 8)}</span>
                                        <span>{new Date(site.updatedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
