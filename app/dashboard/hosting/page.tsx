'use client';

import { useState, useEffect } from 'react';
import { HostingAccount } from '@prisma/client';
import { useSession } from 'next-auth/react';
import { Server, CheckCircle, AlertCircle, Loader2, Lock } from 'lucide-react';
import Link from 'next/link';

export default function HostingPage() {
    const { data: session, status } = useSession();
    const [account, setAccount] = useState<HostingAccount | null>(null);
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [subdomain, setSubdomain] = useState('');
    const [domainSuffix, setDomainSuffix] = useState('.deejay.in');

    useEffect(() => {
        if (status === 'authenticated') {
            fetchAccount();
        } else if (status === 'unauthenticated') {
            setLoading(false);
        }
    }, [status]);

    const fetchAccount = async () => {
        try {
            const res = await fetch(`/api/hosting/status`);
            const data = await res.json();
            if (data.account) {
                setAccount(data.account);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async () => {
        if (!subdomain || !domainSuffix) return;
        setCreating(true);

        try {
            const res = await fetch('/api/hosting/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ desiredSubdomain: subdomain, domainSuffix })
            });
            const data = await res.json();

            if (data.success) {
                setAccount(data.account);
            } else {
                alert(data.error || 'Failed to create account');
            }
        } catch (err) {
            console.error(err);
            alert('Error creating account');
        } finally {
            setCreating(false);
        }
    };

    if (loading) {
        return <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-cyan-500" /></div>;
    }

    const isPaid = session?.user?.plan === 'LAUNCH_PRO' || session?.user?.plan === 'GALAXY_PRO_PLUS';
    const availableSuffixes = ['.deejay.in'];
    if (isPaid) {
        availableSuffixes.push('.djspace.app', '.djsites.io');
    }

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Server className="w-8 h-8 text-cyan-400" /> Hosting Management
            </h1>

            {!account ? (
                <div className="glass-card p-8 rounded-xl text-center">
                    <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Server className="w-8 h-8 text-slate-500" />
                    </div>
                    <h2 className="text-xl font-bold mb-4">Activate your Free Hosting</h2>
                    <p className="text-slate-400 mb-8 max-w-md mx-auto">
                        Get your free student hosting account with 5GB disk space and unlimited bandwidth.
                    </p>

                    <div className="max-w-md mx-auto">
                        <div className="flex flex-col md:flex-row gap-2 mb-4">
                            <input
                                type="text"
                                value={subdomain}
                                onChange={(e) => setSubdomain(e.target.value)}
                                placeholder="desired-subdomain"
                                className="flex-1 bg-slate-900/50 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-500"
                            />
                            <select
                                value={domainSuffix}
                                onChange={(e) => setDomainSuffix(e.target.value)}
                                className="bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
                            >
                                {availableSuffixes.map(suffix => (
                                    <option key={suffix} value={suffix}>{suffix}</option>
                                ))}
                            </select>
                        </div>

                        {!isPaid && (
                            <div className="text-xs text-slate-500 mb-4 flex items-center justify-center gap-1">
                                <Lock className="w-3 h-3" />
                                Want more domain options?
                                <Link href="/dashboard/billing" className="text-cyan-400 hover:underline">Upgrade Plan</Link>
                            </div>
                        )}

                        <button
                            onClick={handleCreate}
                            disabled={creating || !subdomain}
                            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Activate Hosting'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid gap-6">
                    <div className="glass-card p-8 rounded-xl border-l-4 border-green-500">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h2 className="text-xl font-bold">Hosting Active</h2>
                                <p className="text-slate-400 text-sm">Your account is running smoothly.</p>
                            </div>
                            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-2">
                                <CheckCircle className="w-4 h-4" /> Active
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <div className="text-sm text-slate-500 mb-1">Domain</div>
                                <div className="font-mono text-lg text-cyan-400">
                                    <a href={`http://${account.subdomain}`} target="_blank" rel="noreferrer" className="hover:underline">
                                        {account.subdomain}
                                    </a>
                                </div>
                            </div>
                            <div>
                                <div className="text-sm text-slate-500 mb-1">Username</div>
                                <div className="font-mono text-lg">{account.mofhUsername}</div>
                            </div>
                            <div>
                                <div className="text-sm text-slate-500 mb-1">FTP Host</div>
                                <div className="font-mono text-lg">ftpupload.net</div>
                            </div>
                            <div>
                                <div className="text-sm text-slate-500 mb-1">FTP Password</div>
                                <div className="font-mono text-lg text-slate-500">Same as login password</div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl flex items-center gap-4">
                        <AlertCircle className="w-6 h-6 text-yellow-500" />
                        <div>
                            <h3 className="font-bold">File Manager</h3>
                            <p className="text-sm text-slate-400">
                                To manage your files manually, use an FTP client like FileZilla with the credentials above.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
