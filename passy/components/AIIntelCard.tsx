import React from 'react';
import { GlassCard } from './GlassCard';
import { Sparkles } from 'lucide-react';

interface AIIntelCardProps {
  intel: string;
  score?: number;
}

export const AIIntelCard: React.FC<AIIntelCardProps> = ({ intel, score }) => {
  return (
    <GlassCard className="p-4 border-l-4 border-purple-400 bg-purple-900/10">
      <div className="flex items-center gap-2 mb-2 text-purple-300">
        <Sparkles size={16} />
        <h4 className="text-sm font-semibold uppercase tracking-wider">Passy AI Intel</h4>
        {score !== undefined && (
          <span className="ml-auto text-xs font-mono bg-purple-500/20 px-2 py-0.5 rounded">
            Health: {score}%
          </span>
        )}
      </div>
      <p className="text-sm text-white/90 leading-relaxed italic">
        "{intel}"
      </p>
    </GlassCard>
  );
};
