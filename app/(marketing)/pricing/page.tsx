'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRazorpayUpgrade } from '@/hooks/useRazorpayUpgrade';

type BillingCycle = 'monthly' | 'quarterly' | 'half-yearly' | 'yearly';

export default function PricingPage() {
    const { data: session, status } = useSession();
    const { upgrade, loading: upgradeLoading } = useRazorpayUpgrade();
    const router = useRouter();
    const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

    const user = session?.user;
    const loading = status === 'loading' || upgradeLoading;

    const handleUpgrade = (plan: string) => {
        upgrade(user, plan, billingCycle);
    };

    const getPrice = (planId: string) => {
        if (planId === 'STUDENT_ORBIT') return '₹0';

        const prices = {
            'LAUNCH_PRO': {
                'monthly': '₹29',
                'quarterly': '₹79',
                'half-yearly': '₹149',
                'yearly': '₹279'
            },
            'GALAXY_PRO_PLUS': {
                'monthly': '₹79',
                'quarterly': '₹219',
                'half-yearly': '₹399',
                'yearly': '₹749'
            }
        };
        return prices[planId as keyof typeof prices][billingCycle];
    };

    const getPeriod = () => {
        switch (billingCycle) {
            case 'monthly': return '/month';
            case 'quarterly': return '/quarter';
            case 'half-yearly': return '/6 months';
            case 'yearly': return '/year';
        }
    };

    const getSavings = (planId: string) => {
        if (planId === 'STUDENT_ORBIT' || billingCycle === 'monthly') return null;

        // Approximate savings calculation
        if (billingCycle === 'quarterly') return 'Save ~10%';
        if (billingCycle === 'half-yearly') return 'Save ~15%';
        if (billingCycle === 'yearly') return 'Save ~20%';
        return null;
    };

    const plans = [
        {
            id: "STUDENT_ORBIT",
            name: "Student Orbit",
            desc: "Perfect for students, new creators, and anyone exploring.",
            features: [
                "1 AI website / month",
                "Free hosting (MOFH)",
                "Free subdomain (deejay.in)",
                "SSL Certificate",
                "File Manager",
                "PHP/MySQL",
                "DeeJaySpace footer branding",
                "Basic support"
            ],
            highlight: false,
            isFree: true
        },
        {
            id: "LAUNCH_PRO",
            name: "Launch Pro",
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
            highlight: true,
            isFree: false
        },
        {
            id: "GALAXY_PRO_PLUS",
            name: "Galaxy Pro+",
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
            highlight: false,
            isFree: false
        }
    ];

    return (
        <div className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
                <p className="text-xl text-slate-400 mb-8">Launch your site from space without breaking the bank.</p>

                {/* Billing Cycle Selector */}
                <div className="inline-flex bg-slate-900/50 p-1 rounded-xl border border-white/10 overflow-x-auto max-w-full">
                    {(['monthly', 'quarterly', 'half-yearly', 'yearly'] as const).map((cycle) => (
                        <button
                            key={cycle}
                            onClick={() => setBillingCycle(cycle)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${billingCycle === cycle
                                    ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {cycle.charAt(0).toUpperCase() + cycle.slice(1).replace('-', ' ')}
                        </button>
                    ))}
                </div>
            </div>

            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-start">
                {plans.map((plan, i) => (
                    <div key={i} className={`glass-card rounded-2xl p-8 relative flex flex-col h-full ${plan.highlight ? 'border-cyan-500 border-2 shadow-[0_0_30px_rgba(6,182,212,0.2)]' : 'border-white/10'}`}>
                        {plan.highlight && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                                MOST POPULAR
                            </div>
                        )}
                        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mb-1">
                            <span className="text-4xl font-bold">{getPrice(plan.id)}</span>
                            <span className="text-slate-400">{plan.isFree ? '/forever' : getPeriod()}</span>
                        </div>

                        <div className="h-6 mb-4">
                            {getSavings(plan.id) && (
                                <span className="text-sm text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
                                    {getSavings(plan.id)}
                                </span>
                            )}
                        </div>

                        <p className="text-slate-400 mb-8 min-h-[3rem]">{plan.desc}</p>

                        <div className="mt-auto">
                            {plan.isFree ? (
                                <Link href={user ? "/dashboard" : "/auth/register"} className="block w-full py-3 rounded-full text-center font-bold mb-8 transition-all bg-white/10 hover:bg-white/20 text-white">
                                    {user ? "Go to Dashboard" : "Launch Free"}
                                </Link>
                            ) : (
                                <button
                                    onClick={() => handleUpgrade(plan.id)}
                                    disabled={loading || user?.plan === plan.id}
                                    className={`block w-full py-3 rounded-full text-center font-bold mb-8 transition-all ${plan.highlight ? 'bg-cyan-500 hover:bg-cyan-600 text-white' : 'bg-white/10 hover:bg-white/20 text-white'} disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : (user?.plan === plan.id ? "Current Plan" : `Upgrade ${billingCycle.charAt(0).toUpperCase() + billingCycle.slice(1)}`)}
                                </button>
                            )}

                            <ul className="space-y-3">
                                {plan.features.map((feat, j) => (
                                    <li key={j} className="flex items-start gap-3 text-sm text-slate-300">
                                        <Check className="w-5 h-5 text-cyan-500 shrink-0" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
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
                        <p className="text-slate-400">We accept all major credit cards, UPI, and PayPal via Razorpay.</p>
                    </div>
                    <div className="glass-card p-6 rounded-xl">
                        <h3 className="font-bold mb-2">Can I cancel my subscription?</h3>
                        <p className="text-slate-400">Yes, you can cancel anytime. Your plan will remain active until the end of the current billing period.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
