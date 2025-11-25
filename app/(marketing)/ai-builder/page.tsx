import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function AiBuilderInfoPage() {
    return (
        <div className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-full text-sm font-bold mb-6 border border-cyan-500/20">
                    <Sparkles className="w-4 h-4" /> Powered by Gemini 3.0
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">DeeJaySpace AI Launchpad</h1>
                <p className="text-xl text-slate-300">
                    Describe your dream website in plain English, and watch it come to life in seconds.
                </p>
            </div>

            <div className="max-w-5xl mx-auto mb-20">
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { title: "1. Describe", desc: "Tell the AI what you want. 'A portfolio for a graphic designer with a dark theme.'" },
                        { title: "2. Generate", desc: "Our Gemini engine writes the HTML & CSS, optimized for mobile and speed." },
                        { title: "3. Publish", desc: "Preview your site and publish it to your free hosting account instantly." }
                    ].map((step, i) => (
                        <div key={i} className="glass-card p-8 rounded-2xl text-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                                {i + 1}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                            <p className="text-slate-400">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="max-w-4xl mx-auto glass-card p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]"></div>

                <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Try the Magic</h2>
                        <div className="space-y-4 mb-8">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Project Type</label>
                                <div className="h-10 bg-slate-800/50 rounded border border-white/10 w-full"></div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Style</label>
                                <div className="flex gap-2">
                                    <div className="h-8 w-20 bg-cyan-500/20 border border-cyan-500/50 rounded"></div>
                                    <div className="h-8 w-20 bg-slate-800/50 border border-white/10 rounded"></div>
                                    <div className="h-8 w-20 bg-slate-800/50 border border-white/10 rounded"></div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Goal</label>
                                <div className="h-10 bg-slate-800/50 rounded border border-white/10 w-full"></div>
                            </div>
                        </div>
                        <Link href="/auth/login" className="bg-white text-black px-6 py-3 rounded-full font-bold inline-flex items-center gap-2 hover:bg-slate-200 transition-colors">
                            Start with AI (Login required) <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                    <div className="bg-slate-900 rounded-lg border border-slate-700 h-80 flex items-center justify-center text-slate-500">
                        [Static Preview of Builder UI]
                    </div>
                </div>
            </div>
        </div>
    );
}
