import React from 'react';
import { GlassCard } from './GlassCard';
import { Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface AIIntelCardProps {
  intel: string;
  score?: number;
  category?: string;
  impact?: 'high' | 'medium' | 'low';
}

export const AIIntelCard: React.FC<AIIntelCardProps> = ({ intel, score, category, impact }) => {
  const impactColors = {
    high: 'text-rose-400 border-rose-400',
    medium: 'text-amber-400 border-amber-400',
    low: 'text-emerald-400 border-emerald-400'
  };

  return (
    <GlassCard className={cn(
      "p-4 border-l-4 bg-purple-900/10",
      impact ? impactColors[impact].split(' ')[1] : 'border-purple-400'
    )}>
      <div className="flex items-center gap-2 mb-2 text-purple-300">
        <Sparkles size={16} />
        <h4 className="text-xs font-semibold uppercase tracking-wider">
          {category ? `${category} Intel` : 'Passy AI Intel'}
        </h4>
        {score !== undefined && (
          <span className="ml-auto text-xs font-mono bg-purple-500/20 px-2 py-0.5 rounded">
            Health: {score}%
          </span>
        )}
        {impact && (
          <span className={cn(
            "ml-auto text-[10px] font-bold uppercase tracking-tighter px-1.5 py-0.5 rounded border bg-black/20",
            impactColors[impact].split(' ')[0]
          )}>
            {impact} Impact
          </span>
        )}
      </div>
      <p className="text-sm text-white/90 leading-relaxed italic">
        &ldquo;{intel}&rdquo;
      </p>
    </GlassCard>
  );
};
