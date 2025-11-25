import Link from 'next/link';
import { Rocket, Code, CreditCard, Zap, Globe, Cpu, ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <div className="flex flex-col gap-20 pb-20">
            {/* HERO */}
            <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] opacity-50"></div>
                    <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] opacity-30"></div>
                </div>

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                            Launch your website from <span className="text-gradient">DeeJaySpace.</span>
                        </h1>
                        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0">
                            Free student hosting with an AI website builder that designs your site in minutes.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link href="/auth/register" className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-full text-lg font-bold transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2">
                                <Rocket className="w-5 h-5" /> Launch Free as Student
                            </Link>
                            <Link href="/ai-builder" className="glass-card hover:bg-white/10 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all flex items-center justify-center gap-2">
                                <Cpu className="w-5 h-5" /> Try AI Builder Demo
                            </Link>
                        </div>
                    </div>

                    <div className="relative hidden lg:block">
                        <div className="glass-card p-6 rounded-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600"></div>
                                    <div>
                                        <div className="font-bold">Student Orbit</div>
                                        <div className="text-xs text-green-400 flex items-center gap-1">● LIVE</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-slate-400">AI Sites</div>
                                    <div className="font-mono">1 / 1</div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="h-24 bg-slate-800/50 rounded-lg w-full animate-pulse"></div>
                                <div className="h-4 bg-slate-800/50 rounded w-3/4 animate-pulse"></div>
                                <div className="h-4 bg-slate-800/50 rounded w-1/2 animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Students Love DeeJaySpace</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Globe, title: "Free Student Orbit", desc: "Get a free subdomain and hosting forever." },
                        { icon: Zap, title: "AI Launchpad", desc: "Generate a complete site in seconds with Gemini 3." },
                        { icon: CreditCard, title: "No Credit Card", desc: "Start completely free. Upgrade only when you grow." },
                        { icon: Code, title: "Developer Friendly", desc: "Full PHP/MySQL access and File Manager included." },
                    ].map((f, i) => (
                        <div key={i} className="glass-card p-6 rounded-xl hover:bg-white/5 transition-colors">
                            <f.icon className="w-10 h-10 text-cyan-400 mb-4" />
                            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                            <p className="text-slate-400">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-16">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-8 relative">
                    {[
                        { step: "1", title: "Sign Up Free", desc: "Create your account in 30 seconds." },
                        { step: "2", title: "Generate with AI", desc: "Describe your dream site and watch it build." },
                        { step: "3", title: "Publish Instantly", desc: "One click to go live on your free domain." },
                    ].map((s, i) => (
                        <div key={i} className="relative z-10">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-cyan-500/30">
                                {s.step}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                            <p className="text-slate-400">{s.desc}</p>
                        </div>
                    ))}
                    {/* Connecting line (desktop only) */}
                    <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent -z-0"></div>
                </div>
            </section>

            {/* AI PREVIEW */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="glass-card rounded-3xl p-8 md:p-12 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">AI Launchpad</h2>
                        <p className="text-lg text-slate-300 mb-6">
                            Don't know how to code? No problem. Our Gemini-powered AI builder creates stunning, responsive websites based on your simple description.
                        </p>
                        <p className="text-lg text-slate-300 mb-8">
                            Just type "I want a portfolio for my photography" and get a full site in seconds.
                        </p>
                        <Link href="/ai-builder" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300 transition-colors">
                            Open AI Launchpad <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="relative">
                        {/* Mock Browser */}
                        <div className="bg-slate-900 rounded-lg border border-slate-700 overflow-hidden shadow-2xl">
                            <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="bg-slate-900 flex-1 mx-4 rounded text-xs text-slate-400 py-1 px-2 text-center">
                                    mysite.deejayspace.site
                                </div>
                            </div>
                            <div className="p-4 bg-slate-950 h-64 flex flex-col items-center justify-center text-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-cyan-900/20"></div>
                                <h3 className="text-2xl font-bold mb-2 relative z-10">My Awesome Portfolio</h3>
                                <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold relative z-10">Hire Me</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRICING TEASER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Plans for Every Orbit</h2>
                <p className="text-slate-400 mb-12 max-w-2xl mx-auto">Start for free, upgrade for power.</p>
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <div className="glass-card p-8 rounded-2xl border-t-4 border-slate-500">
                        <h3 className="text-xl font-bold mb-2">Student Orbit</h3>
                        <div className="text-3xl font-bold mb-4">₹0<span className="text-sm font-normal text-slate-400">/mo</span></div>
                        <p className="text-sm text-slate-400 mb-6">1 AI Site • Free Hosting</p>
                    </div>
                    <div className="glass-card p-8 rounded-2xl border-t-4 border-cyan-500 relative transform md:-translate-y-4">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
                        <h3 className="text-xl font-bold mb-2">Launch Pro</h3>
                        <div className="text-3xl font-bold mb-4">₹29<span className="text-sm font-normal text-slate-400">/mo</span></div>
                        <p className="text-sm text-slate-400 mb-6">5 AI Sites • Custom Domain</p>
                    </div>
                    <div className="glass-card p-8 rounded-2xl border-t-4 border-purple-500">
                        <h3 className="text-xl font-bold mb-2">Galaxy Pro+</h3>
                        <div className="text-3xl font-bold mb-4">₹79<span className="text-sm font-normal text-slate-400">/mo</span></div>
                        <p className="text-sm text-slate-400 mb-6">Unlimited AI • Priority Support</p>
                    </div>
                </div>
                <div className="mt-12">
                    <Link href="/pricing" className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full font-semibold transition-colors">
                        View Full Pricing
                    </Link>
                </div>
            </section>

            {/* FAQ */}
            <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {[
                        { q: "Is the hosting really free?", a: "Yes! Our Student Orbit plan is 100% free forever, powered by MyOwnFreeHost." },
                        { q: "Can I connect my own domain?", a: "Yes, on the Launch Pro plan (₹29/mo) and above." },
                        { q: "How does the AI builder work?", a: "You describe your site, and our Gemini 3 powered engine generates the code for you." },
                    ].map((faq, i) => (
                        <div key={i} className="glass-card p-6 rounded-xl">
                            <h3 className="font-bold mb-2">{faq.q}</h3>
                            <p className="text-slate-400">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
