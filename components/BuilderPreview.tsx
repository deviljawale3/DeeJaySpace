
"use client";

import { useState, useEffect } from "react";
import { Eye, Code, Download, Github, Upload, Globe, Monitor, Smartphone, Tablet } from "lucide-react";
import GitHubExportModal from "./GitHubExportModal";

interface BuilderPreviewProps {
    html: string;
    css?: string;
    onPublish: () => void;
    isPublishing: boolean;
    siteId?: string | null;
    siteName?: string;
}

export default function BuilderPreview({ html, css, onPublish, isPublishing, siteId, siteName }: BuilderPreviewProps) {
    const [showExportModal, setShowExportModal] = useState(false);
    const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
    const [showCode, setShowCode] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    // Update preview URL when HTML changes
    useEffect(() => {
        if (html) {
            const blob = new Blob([html], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        } else {
            setPreviewUrl(null);
        }
    }, [html]);

    const handleDownload = async () => {
        if (!html) return;
        setIsDownloading(true);
        try {
            const blob = new Blob([html], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'index.html';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (err) {
            console.error(err);
            alert('Download failed');
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <div className="glass-card rounded-2xl flex flex-col h-full border border-white/10 overflow-hidden relative">
            {/* Toolbar */}
            <div className="h-14 border-b border-white/10 bg-slate-900/50 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5 mr-4">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                    </div>

                    <div className="h-4 w-[1px] bg-white/10 mx-2" />

                    <button
                        onClick={() => setViewMode('desktop')}
                        className={`p-2 rounded-lg transition-colors ${viewMode === 'desktop' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        <Monitor className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode('tablet')}
                        className={`p-2 rounded-lg transition-colors ${viewMode === 'tablet' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        <Tablet className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setViewMode('mobile')}
                        className={`p-2 rounded-lg transition-colors ${viewMode === 'mobile' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}
                    >
                        <Smartphone className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setShowCode(!showCode)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors ${showCode ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-slate-400 hover:text-white'}`}
                    >
                        <Code className="w-3 h-3" /> {showCode ? 'Hide Code' : 'Show Code'}
                    </button>

                    <button
                        onClick={() => setShowExportModal(true)}
                        disabled={!html || !siteId}
                        title={!siteId ? "Generate a site first" : "Push to GitHub"}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 flex items-center gap-2 transition-colors disabled:opacity-50"
                    >
                        <Github className="w-3 h-3" /> Push to GitHub
                    </button>

                    <button
                        onClick={handleDownload}
                        disabled={!html || isDownloading}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-slate-300 flex items-center gap-2 transition-colors disabled:opacity-50"
                    >
                        <Download className="w-3 h-3" /> Export ZIP
                    </button>

                    <button
                        onClick={onPublish}
                        disabled={!html || isPublishing}
                        className="px-4 py-1.5 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-xs font-bold text-green-400 border border-green-500/50 flex items-center gap-2 transition-colors disabled:opacity-50"
                    >
                        <Globe className="w-3 h-3" /> Publish Live
                    </button>
                </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 bg-slate-950 relative overflow-hidden flex items-center justify-center p-4">
                {html ? (
                    showCode ? (
                        <div className="absolute inset-0 overflow-auto p-4 bg-[#0d1117]">
                            <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap">
                                {html}
                            </pre>
                        </div>
                    ) : (
                        <div
                            className={`transition-all duration-500 bg-white shadow-2xl overflow-hidden ${viewMode === 'desktop' ? 'w-full h-full rounded-lg' :
                                viewMode === 'tablet' ? 'w-[768px] h-[90%] rounded-xl border-8 border-slate-800' :
                                    'w-[375px] h-[90%] rounded-[2rem] border-8 border-slate-800'
                                }`}
                        >
                            <iframe
                                src={previewUrl || undefined}
                                className="w-full h-full border-0 bg-white"
                                title="Preview"
                            />
                        </div>
                    )
                ) : (
                    <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-slate-900/50 flex items-center justify-center mx-auto mb-4 border border-white/5 animate-pulse">
                            <Eye className="w-8 h-8 text-slate-700" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-500">Preview Awaiting Generation</h3>
                        <p className="text-sm text-slate-600 mt-2">Enter your vision to begin rendering.</p>
                    </div>
                )}
            </div>

            {/* GitHub Modal */}
            <GitHubExportModal
                isOpen={showExportModal}
                onClose={() => setShowExportModal(false)}
                siteId={siteId || ''}
                siteName={siteName || 'my-site'}
            />
        </div>
    );
}
