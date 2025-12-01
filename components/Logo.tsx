import React from 'react';
import { Rocket } from 'lucide-react';

export default function Logo({ className = "" }: { className?: string }) {
    return (
        <div className={`flex items-center gap-2 font-bold text-xl tracking-tighter ${className}`}>
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary shadow-[0_0_15px_rgba(0,240,255,0.5)]">
                <Rocket className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-white">
                DeeJay<span className="text-primary">Space</span>
            </span>
        </div>
    );
}
