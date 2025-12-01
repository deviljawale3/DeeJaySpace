'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Check, CreditCard, Loader2 } from 'lucide-react';
import { useRazorpayUpgrade } from '@/hooks/useRazorpayUpgrade';

export default function BillingPage() {
    const { data: session, status } = useSession();
    const { upgrade, loading: upgradeLoading } = useRazorpayUpgrade();

    const user = session?.user;
    const loading = status === 'loading' || upgradeLoading;

    const plans = [
        {
            id: "STUDENT_ORBIT",
            name: "Student Orbit",
            price: "₹0",
            period: "/month",
            features: ["1 AI website", "Free hosting"],
            isFree: true
        },
        {
            id: "LAUNCH_PRO",
            name: "Launch Pro",
            price: "₹29",
            period: "/month",
            yearly: "₹279/year",
            features: ["5 AI websites", "Custom domain", "No branding"],
            isFree: false
        },
        {
            id: "GALAXY_PRO_PLUS",
            name: "Galaxy Pro+",
            price: "₹79",
            period: "/month",
            yearly: "₹749/year",
            features: ["Unlimited AI", "Priority support", "Free migrations"],
            isFree: false
        }
    ];

    if (status === 'loading') return <div className="p-12 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-cyan-500" /></div>;
    if (!user) return <div className="p-12 text-center">Please log in to view billing.</div>;

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <CreditCard className="w-8 h-8 text-cyan-400" /> Billing & Plans
            </h1>

            <div className="glass-card p-8 rounded-xl mb-12 border-l-4 border-cyan-500">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold mb-1">Current Plan</h2>
                        <div className="text-3xl font-bold text-cyan-400">
                            {plans.find(p => p.id === user.plan)?.name || user.plan}
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-slate-400">Status</div>
                        <div className="text-green-400 font-bold flex items-center gap-1 justify-end">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div> Active
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6">Available Plans</h2>
            <div className="grid md:grid-cols-3 gap-6">
                {plans.map((plan, i) => {
                    const isCurrent = user.plan === plan.id;
                    return (
                        <div key={i} className={`glass-card p-6 rounded-xl relative ${isCurrent ? 'border-cyan-500 border-2' : 'border-white/10'}`}>
                            {isCurrent && (
                                <div className="absolute top-0 right-0 bg-cyan-500 text-black text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                                    CURRENT
                                </div>
                            )}
                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-4">
                                <span className="text-2xl font-bold">{plan.price}</span>
                                <span className="text-slate-400">{plan.period}</span>
                            </div>

                            <ul className="space-y-2 mb-6">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                                        <Check className="w-4 h-4 text-cyan-500" /> {f}
                                    </li>
                                ))}
                            </ul>

                            {isCurrent ? (
                                <button disabled className="w-full py-2 rounded-lg bg-white/5 text-slate-400 cursor-not-allowed font-medium">
                                    Active Plan
                                </button>
                            ) : (
                                <div className="space-y-2">
                                    {!plan.isFree && (
                                        <>
                                            <button
                                                onClick={() => upgrade(user, plan.id, 'monthly')}
                                                disabled={loading}
                                                className="w-full py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white font-medium transition-colors disabled:opacity-50"
                                            >
                                                {loading ? 'Processing...' : 'Upgrade Monthly'}
                                            </button>
                                            <button
                                                onClick={() => upgrade(user, plan.id, 'yearly')}
                                                disabled={loading}
                                                className="w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors text-sm"
                                            >
                                                Pay Yearly ({plan.yearly})
                                            </button>
                                        </>
                                    )}
                                    {plan.isFree && (
                                        <button disabled className="w-full py-2 rounded-lg bg-white/5 text-slate-400 cursor-not-allowed font-medium">
                                            Downgrade (Contact Support)
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
