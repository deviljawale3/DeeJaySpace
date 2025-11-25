import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PricingPage() {
    const plans = [
        {
            name: "Student Orbit",
            price: "₹0",
            period: "/month",
            desc: "Perfect for students, new creators, and anyone exploring.",
            features: [
                "1 AI website / month",
                "Free hosting (MOFH)",
                "Free subdomain",
                "SSL Certificate",
                "File Manager",
                "PHP/MySQL",
                "DeeJaySpace footer branding",
                "Basic support"
            ],
            cta: "Launch Free",
            href: "/auth/register",
            highlight: false
        },
        {
            name: "Launch Pro",
            price: "₹29",
            period: "/month",
            yearly: "₹279/year",
            desc: "Unbelievably cheap but valuable. The killer plan.",
            features: [
                "5 AI-generated websites / month",
                "Remove branding",
                "Faster hosting",
                "1 custom domain connect",
                "Priority email support",
                "Daily backups",
                "Premium templates",
                "SEO-ready meta tags"
            ],
            cta: "Get Launch Pro",
            href: "/auth/register?plan=launch_pro",
            highlight: true
        },
        {
            name: "Galaxy Pro+",
            price: "₹79",
            period: "/month",
            yearly: "₹749/year",
            desc: "For small businesses, creators, YouTubers, freelancers.",
            features: [
                "Unlimited AI website generations",
                "Up to 5 custom domains",
                "Multiple hosting accounts",
                "Ultra-fast hosting",
                "Chat priority support",
                "AI-generated blog posts",
                "AI image generation credits",
                "No branding",
                "Free migrations"
            ],
            cta: "Go Galaxy",
            href: "/auth/register?plan=galaxy_pro",
            highlight: false
        }
    ];

    return (
        <div className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
                <p className="text-xl text-slate-400">Launch your site from space without breaking the bank.</p>
            </div>

            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-start">
                {plans.map((plan, i) => (
                    <div key={i} className={`glass-card rounded-2xl p-8 relative ${plan.highlight ? 'border-cyan-500 border-2 shadow-[0_0_30px_rgba(6,182,212,0.2)]' : 'border-white/10'}`}>
                        {plan.highlight && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                                MOST POPULAR
                            </div>
                        )}
                        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mb-1">
                            <span className="text-4xl font-bold">{plan.price}</span>
                            <span className="text-slate-400">{plan.period}</span>
                        </div>
                        {plan.yearly && <div className="text-sm text-green-400 mb-4">or {plan.yearly}</div>}
                        {!plan.yearly && <div className="text-sm text-transparent mb-4">.</div>}

                        <p className="text-slate-400 mb-8 min-h-[3rem]">{plan.desc}</p>

                        <Link href={plan.href} className={`block w-full py-3 rounded-full text-center font-bold mb-8 transition-all ${plan.highlight ? 'bg-cyan-500 hover:bg-cyan-600 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
                            {plan.cta}
                        </Link>

                        <ul className="space-y-3">
                            {plan.features.map((feat, j) => (
                                <li key={j} className="flex items-start gap-3 text-sm text-slate-300">
                                    <Check className="w-5 h-5 text-cyan-500 shrink-0" />
                                    <span>{feat}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="max-w-3xl mx-auto mt-20">
                <h2 className="text-2xl font-bold mb-6 text-center">Billing FAQ</h2>
                <div className="space-y-4">
                    <div className="glass-card p-6 rounded-xl">
                        <h3 className="font-bold mb-2">Can I upgrade later?</h3>
                        <p className="text-slate-400">Yes, you can upgrade from Student Orbit to Launch Pro at any time from your dashboard.</p>
                    </div>
                    <div className="glass-card p-6 rounded-xl">
                        <h3 className="font-bold mb-2">What payment methods do you accept?</h3>
                        <p className="text-slate-400">We accept all major credit cards, UPI, and PayPal.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
