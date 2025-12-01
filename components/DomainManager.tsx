
"use client";

import { useState } from "react";
import { Search, ShoppingCart, Check, X, Loader2 } from "lucide-react";

interface DomainSearchResult {
    domain: string;
    available: boolean;
    price: number;
    currency: string;
}

export default function DomainManager() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<DomainSearchResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [purchasing, setPurchasing] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/domains/search?q=${encodeURIComponent(query)}`);
            const data = await res.json();
            setResults(data);
        } catch (error) {
            console.error("Search failed", error);
        } finally {
            setLoading(false);
        }
    };

    const handlePurchase = async (domain: string) => {
        if (!confirm(`Are you sure you want to purchase ${domain}?`)) return;

        setPurchasing(domain);
        try {
            const res = await fetch("/api/domains/purchase", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ domain }),
            });

            if (res.ok) {
                alert("Domain purchased successfully!");
                // Refresh the page or update the list (for now just reload)
                window.location.reload();
            } else {
                const error = await res.text();
                alert(`Purchase failed: ${error}`);
            }
        } catch (error) {
            console.error("Purchase failed", error);
            alert("Purchase failed. Please try again.");
        } finally {
            setPurchasing(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-slate-900/50 border border-white/10 rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-4">Find your perfect domain</h2>
                <form onSubmit={handleSearch} className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search for a domain (e.g. mycoolsite)"
                            className="w-full bg-slate-950 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Search"}
                    </button>
                </form>

                {results.length > 0 && (
                    <div className="mt-6 space-y-3">
                        {results.map((result) => (
                            <div
                                key={result.domain}
                                className="flex items-center justify-between p-4 bg-slate-950/50 rounded-lg border border-white/5"
                            >
                                <div className="flex items-center gap-3">
                                    {result.available ? (
                                        <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                                            <Check className="w-5 h-5" />
                                        </div>
                                    ) : (
                                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                                            <X className="w-5 h-5" />
                                        </div>
                                    )}
                                    <div>
                                        <div className="font-medium text-lg">{result.domain}</div>
                                        <div className={`text-sm ${result.available ? "text-green-400" : "text-red-400"}`}>
                                            {result.available ? "Available" : "Taken"}
                                        </div>
                                    </div>
                                </div>

                                {result.available && (
                                    <div className="flex items-center gap-4">
                                        <div className="text-xl font-bold">
                                            {result.currency === "USD" ? "$" : "₹"}{result.price}
                                        </div>
                                        <button
                                            onClick={() => handlePurchase(result.domain)}
                                            disabled={purchasing === result.domain}
                                            className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                                        >
                                            {purchasing === result.domain ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <ShoppingCart className="w-4 h-4" />
                                            )}
                                            Buy Now
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
