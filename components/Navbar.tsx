import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative w-8 h-8">
                                <Image src="/deejayspace-logo.png" alt="DeeJaySpace" fill className="object-contain" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white">DeeJaySpace</span>
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link href="/#features" className="hover:text-cyan-400 transition-colors text-sm font-medium">Features</Link>
                            <Link href="/ai-builder" className="hover:text-cyan-400 transition-colors text-sm font-medium">AI Builder</Link>
                            <Link href="/pricing" className="hover:text-cyan-400 transition-colors text-sm font-medium">Pricing</Link>
                            <Link href="/dashboard/support" className="hover:text-cyan-400 transition-colors text-sm font-medium">Support</Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/auth/login" className="text-sm font-medium hover:text-white text-slate-300">Log in</Link>
                        <Link href="/auth/register" className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:shadow-[0_0_25px_rgba(6,182,212,0.7)]">
                            Launch Free
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
