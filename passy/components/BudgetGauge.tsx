import React from 'react';
import { GlassCard } from './GlassCard';

interface BudgetGaugeProps {
  spent: number;
  planned: number;
  currency?: string;
}

export const BudgetGauge: React.FC<BudgetGaugeProps> = ({ spent, planned, currency = '$' }) => {
  const percentage = Math.min((spent / planned) * 100, 100);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <GlassCard className="p-6 flex flex-col items-center justify-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="rgba(147, 51, 234, 0.6)" // Purple glow
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-500 ease-in-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-white">{percentage.toFixed(0)}%</span>
          <span className="text-xs text-white/60">Spent</span>
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="text-sm text-white/80">
          {currency}{spent.toLocaleString()} / {currency}{planned.toLocaleString()}
        </p>
      </div>
    </GlassCard>
  );
};
