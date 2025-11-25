import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-slate-950/50 backdrop-blur-sm mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-xl font-bold text-white">DeeJaySpace</span>
                        <p className="text-slate-400 text-sm mt-1">Built for students, creators & early-stage builders.</p>
                    </div>
                    <div className="flex space-x-6">
                        <Link href="/pricing" className="text-slate-400 hover:text-white transition-colors">Pricing</Link>
                        <Link href="/dashboard/support" className="text-slate-400 hover:text-white transition-colors">Support</Link>
                        <Link href="#" className="text-slate-400 hover:text-white transition-colors">Terms</Link>
                        <Link href="#" className="text-slate-400 hover:text-white transition-colors">Privacy</Link>
                    </div>
                </div>
                <div className="mt-8 text-center text-xs text-slate-600">
                    &copy; {new Date().getFullYear()} DeeJaySpace. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
