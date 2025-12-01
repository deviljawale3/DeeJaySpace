'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import BuilderControls from '@/components/BuilderControls';
import BuilderPreview from '@/components/BuilderPreview';

function BuilderContent() {
    const { data: session } = useSession();
    const searchParams = useSearchParams();
    const initialSiteId = searchParams.get('siteId');

    const [prompt, setPrompt] = useState('');
    const [siteType, setSiteType] = useState('Landing Page');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedCode, setGeneratedCode] = useState('');
    const [siteId, setSiteId] = useState<string | null>(initialSiteId);
    const [fileContext, setFileContext] = useState<{ name: string; mimeType: string; data: string }[]>([]);
    const [isPublishing, setIsPublishing] = useState(false);

    useEffect(() => {
        if (initialSiteId) {
            loadSite(initialSiteId);
        }
    }, [initialSiteId]);

    const loadSite = async (id: string) => {
        try {
            const res = await fetch(`/api/sites/get?id=${id}`);
            const data = await res.json();
            if (data.site) {
                setPrompt(data.site.description || '');
                setGeneratedCode(data.site.generatedHtml);
                setSiteId(data.site.id);
            }
        } catch (err) {
            console.error('Error loading site:', err);
        }
    };

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);

        try {
            const res = await fetch('/api/ai/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt,
                    siteType,
                    fileContext
                })
            });
            const data = await res.json();

            if (data.success) {
                setGeneratedCode(data.html);
                if (data.siteId) {
                    setSiteId(data.siteId);
                }
            } else {
                alert('Generation failed: ' + data.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error generating site');
        } finally {
            setIsGenerating(false);
        }
    };

    const handlePublish = async () => {
        if (!generatedCode) return;
        if (!session?.user) {
            alert('You must be logged in to publish.');
            return;
        }

        if (!confirm('Are you sure you want to publish this to your live site? This will overwrite existing files.')) return;

        setIsPublishing(true);
        try {
            const res = await fetch('/api/hosting/publish', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ html: generatedCode, siteId })
            });
            const data = await res.json();

            if (data.success) {
                alert('Site published successfully! Visit your domain to see it.');
            } else {
                alert('Publishing failed: ' + data.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error publishing site');
        } finally {
            setIsPublishing(false);
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-6">
            {/* LEFT PANEL: CONTROLS */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
                <BuilderControls
                    prompt={prompt}
                    setPrompt={setPrompt}
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                    onFileUpload={setFileContext}
                    siteType={siteType}
                    setSiteType={setSiteType}
                />
            </div>

            {/* RIGHT PANEL: PREVIEW */}
            <div className="flex-1 min-w-0">
                <BuilderPreview
                    html={generatedCode}
                    onPublish={handlePublish}
                    isPublishing={isPublishing}
                    siteId={siteId}
                    siteName={prompt ? prompt.substring(0, 20) : 'my-site'}
                />
            </div>
        </div>
    );
}

export default function BuilderPage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center h-full text-cyan-400">Initializing AI Core...</div>}>
            <BuilderContent />
        </Suspense>
    );
}
