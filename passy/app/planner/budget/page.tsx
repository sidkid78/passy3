"use client";

import { BudgetGauge } from "@/components/BudgetGauge";
import { AIIntelCard } from "@/components/AIIntelCard";

export default function BudgetPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Budget Optimizer</h1>
                <p className="text-white/60">Track your spending and get AI-powered savings tips.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                    <BudgetGauge
                        planned={5000}
                        spent={3200}
                    />
                </div>
                <div className="space-y-6">
                    <AIIntelCard
                        intel="Consider swapping imported peonies for local seasonals. It fits the 'Boho' theme perfectly and saves ~$200."
                        score={95}
                    />
                    <AIIntelCard
                        intel="Your catering budget is high for 40 guests. A grazing table instead of plated meals could reduce costs by 15%."
                        score={82}
                    />
                </div>
            </div>
        </div>
    );
}
