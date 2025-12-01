
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DomainManager from "@/components/DomainManager";
import { Globe, Calendar, ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";

export default async function DomainsPage() {
    const session = await auth();
    if (!session?.user) {
        redirect("/");
    }

    const domains = await prisma.domain.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Domains</h1>
                <p className="text-slate-400">Manage your custom domains and purchase new ones.</p>
            </div>

            <DomainManager />

            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Your Domains</h2>
                {domains.length === 0 ? (
                    <div className="bg-slate-900/50 border border-white/10 rounded-xl p-12 text-center text-slate-400">
                        <Globe className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg">You haven't purchased any domains yet.</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {domains.map((domain) => (
                            <div
                                key={domain.id}
                                className="bg-slate-900/50 border border-white/10 rounded-xl p-6 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                                        <Globe className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg">{domain.domainName}</div>
                                        <div className="flex items-center gap-3 text-sm text-slate-400">
                                            <span className="flex items-center gap-1">
                                                <ShieldCheck className="w-3 h-3" /> {domain.registrar}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" /> Expires {domain.expiresAt.toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${domain.status === 'ACTIVE' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                                        }`}>
                                        {domain.status}
                                    </span>
                                    <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors">
                                        Manage DNS
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
