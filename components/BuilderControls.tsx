
"use client";

import { useState, useRef } from "react";
import { Sparkles, Upload, Image as ImageIcon, X, Loader2, Settings2 } from "lucide-react";

interface BuilderControlsProps {
    prompt: string;
    setPrompt: (value: string) => void;
    onGenerate: () => void;
    isGenerating: boolean;
    onFileUpload: (files: { name: string; mimeType: string; data: string }[]) => void;
    siteType: string;
    setSiteType: (value: string) => void;
}

export default function BuilderControls({
    prompt,
    setPrompt,
    onGenerate,
    isGenerating,
    onFileUpload,
    siteType,
    setSiteType
}: BuilderControlsProps) {
    const [files, setFiles] = useState<{ name: string; mimeType: string; data: string }[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.length) return;

        setIsUploading(true);
        const newFiles: { name: string; mimeType: string; data: string }[] = [];

        try {
            for (let i = 0; i < e.target.files.length; i++) {
                const file = e.target.files[i];
                const formData = new FormData();
                formData.append("file", file);

                const res = await fetch("/api/ai/upload", {
                    method: "POST",
                    body: formData,
                });

                if (res.ok) {
                    const data = await res.json();
                    newFiles.push(data.file);
                }
            }

            const updatedFiles = [...files, ...newFiles];
            setFiles(updatedFiles);
            onFileUpload(updatedFiles);
        } catch (error) {
            console.error("Upload failed", error);
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        onFileUpload(updatedFiles);
    };

    return (
        <div className="glass-card p-6 rounded-2xl flex flex-col h-full border border-white/10 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-cyan-400" /> AI Architect
                </h2>
                <div className="px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-slate-400 border border-white/5">
                    Gemini 1.5 Pro
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-6">
                {/* Site Type Selector */}
                <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Project Type</label>
                    <div className="grid grid-cols-2 gap-2">
                        {['Landing Page', 'Portfolio', 'Business', 'Product'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setSiteType(type)}
                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${siteType === type
                                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                                        : 'bg-slate-900/50 text-slate-400 border border-white/5 hover:bg-white/5'
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Prompt Input */}
                <div className="flex-1 flex flex-col">
                    <label className="block text-sm font-medium text-slate-400 mb-2">Vision Description</label>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe your dream website... (e.g., A futuristic portfolio for a digital artist with neon accents and a gallery section)"
                        className="flex-1 w-full bg-slate-950/50 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 resize-none transition-all placeholder:text-slate-600 text-sm leading-relaxed"
                    />
                </div>

                {/* File Upload */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium text-slate-400">Reference Assets</label>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                        >
                            <Upload className="w-3 h-3" /> Upload Files
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            multiple
                            accept="image/*"
                        />
                    </div>

                    {files.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {files.map((file, i) => (
                                <div key={i} className="group relative px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-2 text-xs text-slate-300">
                                    <ImageIcon className="w-3 h-3 text-purple-400" />
                                    <span className="max-w-[100px] truncate">{file.name}</span>
                                    <button
                                        onClick={() => removeFile(i)}
                                        className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-red-500/20 rounded-full text-slate-500 hover:text-red-400 transition-all"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="border border-dashed border-white/10 rounded-xl p-4 text-center cursor-pointer hover:bg-white/5 transition-colors group"
                        >
                            <div className="w-8 h-8 rounded-full bg-slate-900/50 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                                <Upload className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
                            </div>
                            <p className="text-xs text-slate-500">Drop images or click to upload context</p>
                        </div>
                    )}
                </div>

                {/* Generate Button */}
                <button
                    onClick={onGenerate}
                    disabled={isGenerating || !prompt}
                    className="w-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 hover:from-cyan-400 hover:via-blue-400 hover:to-purple-500 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    {isGenerating ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Architecting...</>
                    ) : (
                        <><Sparkles className="w-5 h-5" /> Generate Website</>
                    )}
                </button>
            </div>
        </div>
    );
}
