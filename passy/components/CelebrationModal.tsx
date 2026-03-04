import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { Star, Sparkles } from 'lucide-react';

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
}

export const CelebrationModal: React.FC<CelebrationModalProps> = ({ isOpen, onClose, message }) => {
  const [stars, setStars] = React.useState<{ id: number; delay: number; size: number; x: string; y: string }[]>([]);

  React.useEffect(() => {
    if (isOpen) {
      const generatedStars = [...Array(20)].map((_, i) => ({
        id: i,
        delay: Math.random() * 2,
        size: Math.random() * 12 + 6,
        x: `${Math.random() * 100}%`,
        y: `${Math.random() * 100}%`,
      }));
      setStars(generatedStars);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-md"
          >
            <GlassCard className="p-8 text-center bg-gradient-to-br from-purple-500/20 to-indigo-600/20 border-white/30 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {stars.map((star) => (
                  <motion.div
                    key={star.id}
                    className="absolute"
                    initial={{
                      x: '50%',
                      y: '50%',
                      scale: 0,
                    }}
                    animate={{
                      x: star.x,
                      y: star.y,
                      scale: [0, 1.5, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: star.delay,
                      ease: "easeInOut"
                    }}
                  >
                    <Star size={star.size} className="text-yellow-400 fill-yellow-400 opacity-60" />
                  </motion.div>
                ))}
              </div>
              <div className="relative z-20">
                <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-yellow-400/40">
                  <Sparkles size={32} className="text-yellow-400" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Magical!</h3>
                <p className="text-purple-200 text-lg mb-8 leading-relaxed">
                  {message}
                </p>
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-medium transition-all"
                >
                  Continue Planning
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
