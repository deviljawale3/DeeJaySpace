import Link from 'next/link';
import Image from 'next/image';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black"></div>

            <div className="mb-8">
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-10 h-10">
                        <Image src="/deejayspace-logo.png" alt="DeeJaySpace" fill className="object-contain" />
                    </div>
                    <span className="font-bold text-2xl tracking-tight text-white">DeeJaySpace</span>
                </Link>
            </div>

            <div className="w-full max-w-md">
                {children}
            </div>
        </div>
    );
}
