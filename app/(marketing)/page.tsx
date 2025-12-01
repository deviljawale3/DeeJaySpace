import Link from "next/link";
import { ArrowRight, Zap, Globe, Code, Rocket, Sparkles, CheckCircle2, Github } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="overflow-hidden">
            {/* HERO SECTION */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-cyan-400 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <Sparkles className="w-4 h-4" />
                        <span>AI-Powered Web Launch System</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
                        Launch Your Site <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient-x">
                            From Orbit
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                        The world's most advanced AI website builder combined with free student hosting. Build, deploy, and scale in seconds.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                        <Link
                            href="/register"
                            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-lg flex items-center gap-2 transition-all shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:shadow-[0_0_50px_rgba(6,182,212,0.6)] hover:scale-105"
                        >
                            Start Building Free <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/showcase"
                            className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-lg border border-white/10 hover:border-white/30 transition-all backdrop-blur-sm"
                        >
                            View Showcase
                        </Link>
                    </div>
                </div>

                {/* Hero Visual */}
                <div className="mt-20 relative max-w-5xl mx-auto animate-in fade-in zoom-in duration-1000 delay-500">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent z-10" />
                    <div className="glass-card rounded-2xl border border-white/10 p-2 shadow-[0_0_100px_rgba(112,0,255,0.2)]">
                        <div className="bg-slate-950 rounded-xl overflow-hidden aspect-video relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            {/* Mock UI */}
                            <div className="absolute top-0 left-0 right-0 h-10 bg-slate-900 border-b border-white/5 flex items-center px-4 gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                </div>
                                <div className="mx-auto w-1/3 h-6 rounded-md bg-white/5" />
                            </div>
                            <div className="mt-10 p-8 grid grid-cols-12 gap-6 h-full">
                                <div className="col-span-3 space-y-4">
                                    <div className="h-32 rounded-lg bg-white/5 animate-pulse" />
                                    <div className="h-32 rounded-lg bg-white/5 animate-pulse delay-100" />
                                </div>
                                <div className="col-span-9 space-y-4">
                                    <div className="h-64 rounded-lg bg-gradient-to-br from-cyan-900/20 to-purple-900/20 border border-white/5 flex items-center justify-center">
                                        <Sparkles className="w-12 h-12 text-cyan-500/50" />
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="h-24 rounded-lg bg-white/5" />
                                        <div className="h-24 rounded-lg bg-white/5" />
                                        <div className="h-24 rounded-lg bg-white/5" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className="py-32 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Powered by <span className="text-gradient">Next-Gen Tech</span></h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">Everything you need to build, deploy, and manage your web presence in one futuristic dashboard.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Globe className="w-8 h-8 text-cyan-400" />}
                            title="Free Student Hosting"
                            description="Deploy your projects instantly. Get free subdomains, SSL certificates, and unlimited bandwidth for your portfolio."
                            color="cyan"
                        />
                        <FeatureCard
                            icon={<Github className="w-8 h-8 text-white" />}
                            title="GitHub Deployment"
                            description="Connect your GitHub repository and deploy in seconds. We handle the build and hosting automatically."
                            color="purple"
                        />
                        <FeatureCard
                            icon={<Zap className="w-8 h-8 text-yellow-400" />}
                            title="AI Website Builder"
                            description="No code? No problem. Describe your dream site and watch our AI architect it in seconds."
                            color="yellow"
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 to-purple-900/10 pointer-events-none" />
                <div className="max-w-5xl mx-auto glass-card rounded-3xl p-12 md:p-20 text-center relative border border-white/10">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />

                    <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready for Liftoff?</h2>
                    <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
                        Join thousands of students and creators building the future of the web with DeeJaySpace.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/register"
                            className="px-10 py-5 rounded-full bg-white text-slate-950 font-bold text-xl hover:bg-cyan-50 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] hover:scale-105"
                        >
                            Get Started Now
                        </Link>
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-400" /> No credit card required
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
    return (
        <div className="glass-card p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all hover:-translate-y-2 group">
            <div className={`w-16 h-16 rounded-2xl bg-${color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-4 group-hover:text-white transition-colors">{title}</h3>
            <p className="text-slate-400 leading-relaxed">
                {description}
            </p>
        </div>
    );
}
