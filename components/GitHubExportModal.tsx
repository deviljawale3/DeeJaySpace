
"use client";

import { useState, useEffect } from "react";
import { Github, Loader2, X, Rocket } from "lucide-react";
import Link from "next/link";

interface GitHubExportModalProps {
    isOpen: boolean;
    onClose: () => void;
    siteId: string;
    siteName: string;
}

export default function GitHubExportModal({ isOpen, onClose, siteId, siteName }: GitHubExportModalProps) {
    const [token, setToken] = useState("");
    const [repoName, setRepoName] = useState("");
    const [privateRepo, setPrivateRepo] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [successUrl, setSuccessUrl] = useState("");

    useEffect(() => {
        if (isOpen) {
            const savedToken = localStorage.getItem("github_token");
            if (savedToken) setToken(savedToken);
            // Suggest a repo name based on site name
            setRepoName(siteName.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
        }
    }, [isOpen, siteName]);

    const handleExport = async () => {
        if (!token || !repoName) {
            setError("Token and Repository Name are required.");
            return;
        }

        setLoading(true);
        setError("");
        setSuccessUrl("");

        try {
            // Save token for future use
            localStorage.setItem("github_token", token);

            const res = await fetch(`/api/sites/${siteId}/export-github`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, repoName, privateRepo }),
            });

            if (!res.ok) {
                const msg = await res.text();
                throw new Error(msg || "Export failed");
            }

            const data = await res.json();
            setSuccessUrl(data.repoUrl);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 relative animate-in fade-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                        <Github className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-xl font-bold">Export to GitHub</h2>
                </div>

                {successUrl ? (
                    <div className="text-center py-6 space-y-4">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Github className="w-8 h-8 text-green-500" />
                        </div>
                        <h3 className="text-lg font-bold text-green-400">Export Successful!</h3>
                        <p className="text-slate-400 text-sm">
                            Your site has been pushed to GitHub.
                        </p>

                        <Link
                            href={`/dashboard/projects/new?repoUrl=${encodeURIComponent(successUrl)}`}
                            className="inline-flex items-center justify-center w-full py-3 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-medium shadow-lg shadow-cyan-500/20 transition-all"
                        >
                            <Rocket className="w-4 h-4 mr-2" /> Deploy to DeeJay Space
                        </Link>

                        <a
                            href={successUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-all"
                        >
                            View Repository
                        </a>
                        <button
                            onClick={onClose}
                            className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium transition-all"
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">
                                GitHub Personal Access Token
                            </label>
                            <input
                                type="password"
                                value={token}
                                onChange={(e) => setToken(e.target.value)}
                                placeholder="ghp_..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                            />
                            <p className="text-xs text-slate-500 mt-1">
                                Needs 'repo' scope. <a href="https://github.com/settings/tokens" target="_blank" className="text-cyan-400 hover:underline">Generate here</a>.
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">
                                Repository Name
                            </label>
                            <input
                                type="text"
                                value={repoName}
                                onChange={(e) => setRepoName(e.target.value)}
                                placeholder="my-awesome-site"
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="privateRepo"
                                checked={privateRepo}
                                onChange={(e) => setPrivateRepo(e.target.checked)}
                                className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500/50"
                            />
                            <label htmlFor="privateRepo" className="text-sm text-slate-300">
                                Private Repository
                            </label>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleExport}
                            disabled={loading}
                            className="w-full py-3 px-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-medium shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Exporting...
                                </>
                            ) : (
                                <>
                                    <Github className="w-4 h-4" />
                                    Create & Push
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
