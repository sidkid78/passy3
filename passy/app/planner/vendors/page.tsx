"use client";

import { useState } from "react";
import { GlassCard } from "../../../components/GlassCard";
import { PassyButton } from "../../../components/PassyButton";
import { VendorCard } from "../../../components/VendorCard";
import { searchVendors } from "../../actions/ai-actions";
import { Search, MapPin, Sparkles, Loader2 } from "lucide-react";
import { useEvent } from "../../../contexts/EventContext";

interface Vendor {
    name: string;
    description: string;
    match_score: number;
    website_url: string;
    grounding_metadata?: string;
}

export default function VendorsPage() {
    const { event } = useEvent();
    const [location, setLocation] = useState("");
    const [category, setCategory] = useState("Venue");
    const [searching, setSearching] = useState(false);
    const [vendors, setVendors] = useState<Vendor[]>([]);

    const handleSearch = async () => {
        if (!location) return;
        setSearching(true);
        try {
            // Extract keywords from theme if available
            const keywords = Object.values(event.theme_state || {}).filter(v => typeof v === 'string') as string[];
            
            const data = await searchVendors(location, category, keywords);
            setVendors(data.vendors || []);
        } catch (error) {
            console.error("Search failed:", error);
        }
        setSearching(false);
    };

    const categories = ["Venue", "Cake", "Decoration", "Photography", "Catering", "Entertainment"];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Vendor Marketplace</h1>
                <p className="text-white/60">Find real-world vendors grounded by Google Search AI.</p>
            </div>

            <GlassCard className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Enter location (e.g., Austin, TX)"
                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 bg-white/5 p-1 rounded-lg border border-white/10 overflow-x-auto no-scrollbar md:col-span-2 md:order-last lg:col-span-1 lg:order-none">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                                    category === cat ? 'bg-primary text-white shadow-lg' : 'text-white/60 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <PassyButton 
                        isAI 
                        disabled={!location || searching}
                        onClick={handleSearch}
                        className="w-full"
                    >
                        {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : "Ground AI Search"}
                    </PassyButton>
                </div>
            </GlassCard>

            {searching && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <GlassCard key={i} className="h-64 animate-pulse bg-white/5">
                            <div className="w-full h-full" />
                        </GlassCard>
                    ))}
                </div>
            )}

            {!searching && vendors.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {vendors.map((vendor, i) => (
                        <VendorCard
                            key={i}
                            name={vendor.name}
                            description={vendor.description}
                            matchScore={vendor.match_score}
                            websiteUrl={vendor.website_url}
                            groundingMetadata={vendor.grounding_metadata}
                        />
                    ))}
                </div>
            )}

            {!searching && vendors.length === 0 && (
                <div className="text-center py-20">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                        <Search className="text-white/20 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">No vendors listed yet</h3>
                    <p className="text-white/40 max-w-sm mx-auto">
                        Enter a location and hit the Ground AI Search button to find local gems for your {event.name || 'baby shower'}.
                    </p>
                </div>
            )}
        </div>
    );
}
