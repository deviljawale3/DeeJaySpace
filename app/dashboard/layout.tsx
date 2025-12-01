import Link from 'next/link';
import { LayoutDashboard, Zap, Server, Settings, CreditCard, Globe, GitBranch } from 'lucide-react';
import SignOutButton from '@/components/SignOutButton';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex text-white font-sans selection:bg-cyan-500/30">
            {/* BACKGROUND ELEMENTS */}
            <div className="fixed inset-0 z-[-1] pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] animate-[pulse-glow_8s_infinite]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px] animate-[pulse-glow_8s_infinite_2s]" />
            </div>

            {/* SIDEBAR */}
            <aside className="w-72 hidden md:flex flex-col p-4 h-screen sticky top-0">
                <div className="glass-card h-full rounded-2xl flex flex-col overflow-hidden relative group">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="p-6 border-b border-white/5 relative z-10">
                        <Link href="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                                <span className="text-white text-lg">D</span>
                            </div>
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                DeeJay<span className="text-cyan-400">Space</span>
                            </span>
                        </Link>
                    </div>

                    <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto relative z-10">
                        <NavLink href="/dashboard" icon={<LayoutDashboard />} label="Overview" />
                        <NavLink href="/dashboard/builder" icon={<Zap className="text-yellow-400" />} label="AI Builder" activeClassName="bg-yellow-500/10 text-yellow-400 border-yellow-500/20" />
                        <NavLink href="/dashboard/sites" icon={<Globe />} label="My Sites" />
                        <NavLink href="/dashboard/domains" icon={<Globe className="text-green-400" />} label="Domains" />
                        <NavLink href="/dashboard/projects" icon={<GitBranch className="text-pink-400" />} label="Projects" />
                        <NavLink href="/dashboard/hosting" icon={<Server />} label="Hosting" />
                        <NavLink href="/dashboard/billing" icon={<CreditCard />} label="Billing" />
                        <NavLink href="/dashboard/settings" icon={<Settings />} label="Settings" />
                    </nav>

                    <div className="p-4 border-t border-white/5 relative z-10">
                        <SignOutButton />
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col min-w-0">
                <header className="h-20 flex items-center justify-between px-8 sticky top-0 z-50">
                    <div className="absolute inset-0 bg-[#030014]/80 backdrop-blur-md border-b border-white/5" />

                    <div className="relative z-10 md:hidden">
                        <div className="font-bold text-xl tracking-tight">DeeJaySpace</div>
                    </div>

                    <div className="relative z-10 ml-auto flex items-center gap-6">
                        <div className="flex items-center gap-3 px-4 py-2 rounded-full glass-card hover:bg-white/5 transition-colors cursor-pointer group">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 p-[1px]">
                                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                                    <span className="text-xs font-bold text-cyan-400">U</span>
                                </div>
                            </div>
                            <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">User</span>
                        </div>
                    </div>
                </header>

                <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}

function NavLink({ href, icon, label, activeClassName }: { href: string; icon: React.ReactNode; label: string; activeClassName?: string }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${activeClassName || 'hover:bg-white/5 text-slate-400 hover:text-white hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]'}`}
        >
            <div className="relative z-10 flex items-center gap-3">
                {/* Icon wrapper with glow on hover */}
                <span className="group-hover:text-cyan-400 transition-colors duration-300 [&>svg]:w-5 [&>svg]:h-5">
                    {icon}
                </span>
                <span className="font-medium">{label}</span>
            </div>

            {/* Active indicator (optional, logic would need current path) */}
        </Link>
    );
}
