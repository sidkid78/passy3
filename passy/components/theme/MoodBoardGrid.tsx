'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoodBoardData } from '../../types/theme';
import { GlassCard } from '../GlassCard';
import { Image as ImageIcon, Sparkles } from 'lucide-react';
import Image from 'next/image';

interface MoodBoardGridProps {
  data: MoodBoardData | null;
  generatingCategories?: Set<keyof MoodBoardData>;
}

const MoodBoardGrid: React.FC<MoodBoardGridProps> = ({ data, generatingCategories }) => {
  const categories: (keyof MoodBoardData)[] = ['venue', 'table', 'invitation', 'cake', 'decor'];

  const getLabel = (cat: keyof MoodBoardData) => cat.charAt(0).toUpperCase() + cat.slice(1);

  if (!data) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <GlassCard className="p-12 text-center max-w-sm">
          <Sparkles className="w-12 h-12 text-passy-accent mx-auto mb-4 animate-pulse" />
          <h3 className="text-xl font-bold text-white mb-2">Create Your Vision</h3>
          <p className="text-white/50">
            Chat with the AI Theme Assistant to generate your luxury baby shower mood board.
          </p>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 lg:p-6 h-full auto-rows-min">
      <AnimatePresence mode="popLayout">
        {categories.map((cat, index) => (
          <motion.div
            key={cat}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ delay: index * 0.1 }}
            className={`${cat === 'venue' ? 'col-span-2 row-span-2 aspect-[4/3]' : 'aspect-square'}`}
          >
            <GlassCard className="relative w-full h-full overflow-hidden group">
              {data[cat] ? (
                <>
                  <Image
                    src={data[cat]}
                    alt={cat}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </>
              ) : generatingCategories?.has(cat) ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-white/5">
                  <Sparkles className="w-6 h-6 text-passy-accent animate-pulse mb-2" />
                  <span className="text-[10px] uppercase tracking-widest text-white/40">Generating...</span>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-white/5">
                  <ImageIcon className="w-8 h-8 text-white/20 mb-2" />
                  <span className="text-[10px] uppercase tracking-widest text-white/40">Empty</span>
                </div>
              )}

              <div className="absolute bottom-3 left-4">
                <span className="text-xs font-medium text-white/90 uppercase tracking-widest bg-black/20 backdrop-blur-md px-2 py-1 rounded">
                  {getLabel(cat)}
                </span>
              </div>
            </GlassCard>

          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MoodBoardGrid;
