import React from 'react';
import { GlassCard } from './GlassCard';
import { ExternalLink, Search } from 'lucide-react';
import { PassyButton } from './PassyButton';

interface VendorCardProps {
  name: string;
  description: string;
  matchScore: number;
  websiteUrl: string;
  groundingMetadata?: string;
}

export const VendorCard: React.FC<VendorCardProps> = ({
  name,
  description,
  matchScore,
  websiteUrl,
  groundingMetadata
}) => {
  return (
    <GlassCard className="p-5 flex flex-col h-full border-t-2 border-primary/30" hoverable>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white mb-1">{name}</h3>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <div className="flex items-center bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">
              <Search size={10} className="mr-1" />
              {matchScore}% Match
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm text-white/70 mb-4 flex-1 line-clamp-3 italic">
        &quot;{description}&quot;
      </p>

      {groundingMetadata && (
        <div className="mt-2 mb-4 p-2 bg-black/20 rounded text-[10px] text-white/40 font-mono leading-tight">
          AI GROUNDING: {groundingMetadata}
        </div>
      )}

      <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between gap-3">
        <a 
          href={websiteUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1"
        >
          <PassyButton variant="secondary" className="w-full py-2 text-xs">
            <ExternalLink size={14} />
            Visit Website
          </PassyButton>
        </a>
      </div>
    </GlassCard>
  );
};
