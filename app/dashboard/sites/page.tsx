'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AiSite } from '@prisma/client';
import { useSession } from 'next-auth/react';
import { Globe, Edit, ExternalLink, Trash2, Plus, Loader2, Github } from 'lucide-react';
import { useRouter } from 'next/navigation';
import GitHubExportModal from '@/components/GitHubExportModal';

export default function SitesPage() {
    const { data: session, status } = useSession();
    const [sites, setSites] = useState<AiSite[]>([]);
    const [loading, setLoading] = useState(true);
    const [exportSite, setExportSite] = useState<{ id: string, name: string } | null>(null);
    const router = useRouter();

    useEffect(() => {
        if (status === 'authenticated') {
            fetchSites();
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

    const handleEdit = (siteId: string) => {
        router.push(`/dashboard/builder?siteId=${siteId}`);
    };

    if (loading) {
        return <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-cyan-500" /></div>;
    }

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    <Globe className="w-8 h-8 text-cyan-400" /> My Sites
                </h1>
                <Link href="/dashboard/builder" className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all">
                    <Plus className="w-4 h-4" /> Create New
                </Link>
            </div>

            {sites.length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center border border-dashed border-white/10">
                    <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Globe className="w-8 h-8 text-slate-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No sites yet</h3>
                    <p className="text-slate-400 mb-8 max-w-md mx-auto">
                        You haven't created any websites yet. Use our AI builder to create your first site in seconds.
                    </p>
                    <Link href="/dashboard/builder" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300">
                        Launch your first site <ExternalLink className="w-4 h-4" />
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sites.map((site) => (
                        <div key={site.id} className="glass-card rounded-xl overflow-hidden flex flex-col group hover:border-cyan-500/50 transition-colors">
                            <div className="h-40 bg-slate-900/50 relative border-b border-white/10 flex items-center justify-center">
                                {/* Placeholder for thumbnail - could be an iframe or image */}
                                <div className="text-slate-600 group-hover:text-cyan-500/50 transition-colors">
                                    <Globe className="w-12 h-12" />
                                </div>
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <button
                                        onClick={() => handleEdit(site.id)}
                                        className="bg-cyan-500 hover:bg-cyan-600 text-white p-2 rounded-full transition-transform hover:scale-110"
                                        title="Edit in Builder"
                                    >
                                        <Edit className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setExportSite({ id: site.id, name: site.title || 'untitled-site' })}
                                        className="bg-slate-700 hover:bg-slate-600 text-white p-2 rounded-full transition-transform hover:scale-110"
                                        title="Export to GitHub"
                                    >
                                        <Github className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <h3 className="font-bold text-lg mb-1 truncate" title={site.title || undefined}>{site.title || 'Untitled Site'}</h3>
                                <p className="text-sm text-slate-400 mb-4 line-clamp-2">{site.description || 'No description'}</p>

                                <div className="mt-auto flex items-center justify-between text-sm">
                                    <span className="text-slate-500">
                                        Updated {new Date(site.updatedAt).toLocaleDateString()}
                                    </span>
                                    {/* Link to live site if we had the URL stored or constructed */}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <GitHubExportModal
                isOpen={!!exportSite}
                onClose={() => setExportSite(null)}
                siteId={exportSite?.id || ''}
                siteName={exportSite?.name || ''}
            />
        </div>
    );
}
