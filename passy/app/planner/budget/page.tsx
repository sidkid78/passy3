"use client";

import { useEffect, useState } from "react";
import { BudgetGauge } from "../../../components/BudgetGauge";
import { AIIntelCard } from "../../../components/AIIntelCard";
import { GlassCard } from "../../../components/GlassCard";
import { useEvent } from "../../../contexts/EventContext";
import { createClient } from "../../../lib/supabase/client";
import { optimizeBudget, type BudgetItem } from "../../actions/ai-actions";

interface AIAnalysis {
    financial_health_score: number;
    ai_intel: Array<{
        category: string;
        tip: string;
        impact: 'high' | 'medium' | 'low';
    }>;
}

export default function BudgetPage() {
    const { event } = useEvent();
    const supabase = createClient();

    const [items, setItems] = useState<BudgetItem[]>([]);
    const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);

    // Fetch real budget items from Supabase
    useEffect(() => {
        if (!event.id) return;
        const fetch = async () => {
            setLoading(true);
            const { data } = await supabase
                .from("budget_items")
                .select("id, category, item_name, amount_planned, amount_spent")
                .eq("event_id", event.id);
            setItems((data as BudgetItem[]) ?? []);
            setLoading(false);
        };
        fetch();
    }, [event.id, supabase]);

    // Call budget-optimizer Server Action once items load
    useEffect(() => {
        if (loading || !event.id || items.length === 0) return;
        const analyze = async () => {
            setAnalyzing(true);
            try {
                const res = await optimizeBudget(event.id, items);
                setAnalysis(res);
            } catch (err) {
                console.error("Budget optimization failed:", err);
            }
            setAnalyzing(false);
        };
        analyze();
    }, [loading, items, event.id]);

    const spent = items.reduce((sum, i) => sum + (i.amount_spent ?? i.amount_planned ?? 0), 0);
    const planned = event.budget_total ?? 0;
    const remaining = planned - spent;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Budget Optimizer</h1>
                <p className="text-white/60">Track your spending and get AI-powered savings tips.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <BudgetGauge planned={planned} spent={spent} />

                    {/* Budget summary stats */}
                    <div className="grid grid-cols-3 gap-3">
                        <GlassCard className="p-4 text-center">
                            <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Budget</p>
                            <p className="text-lg font-bold text-white">${planned.toLocaleString()}</p>
                        </GlassCard>
                        <GlassCard className="p-4 text-center">
                            <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Spent</p>
                            <p className="text-lg font-bold text-passy-accent-rose">${spent.toLocaleString()}</p>
                        </GlassCard>
                        <GlassCard className="p-4 text-center">
                            <p className="text-xs text-white/50 uppercase tracking-wide mb-1">Left</p>
                            <p className={`text-lg font-bold ${remaining >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                ${Math.abs(remaining).toLocaleString()}
                            </p>
                        </GlassCard>
                    </div>
                </div>

                <div className="space-y-6">
                    {analyzing && (
                        <GlassCard className="p-6 text-center text-white/50 animate-pulse">
                            Passy AI is analyzing your budget...
                        </GlassCard>
                    )}

                    {items.length === 0 && !loading && (
                        <GlassCard className="p-6 text-center text-white/50">
                            No budget items yet. Add some to get AI insights.
                        </GlassCard>
                    )}

                    {analysis && (
                        <div className="space-y-4">
                            <AIIntelCard
                                intel={`Your budget health score is ${analysis.financial_health_score}%. Passy has identified ${analysis.ai_intel.length} key areas for optimization.`}
                                score={analysis.financial_health_score}
                            />
                            {analysis.ai_intel?.map((item, i) => (
                                <AIIntelCard 
                                    key={i} 
                                    intel={item.tip} 
                                    category={item.category}
                                    impact={item.impact}
                                />
                            ))}
                        </div>
                    )}

                    {!analysis && !analyzing && items.length === 0 && (
                        <>
                            <AIIntelCard
                                intel="Add budget items to unlock AI-powered savings insights tailored to your event."
                                score={100}
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
