"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { PassyButton } from './PassyButton';
import { Sparkles, X, Copy, Check, Gift, Heart, Loader2 } from 'lucide-react';
import { generateThankYouNote } from '../app/actions/ai-actions';
import { useEvent } from '../contexts/EventContext';

interface GratitudeModalProps {
  isOpen: boolean;
  onClose: () => void;
  guestName: string;
}

export const GratitudeModal: React.FC<GratitudeModalProps> = ({ isOpen, onClose, guestName }) => {
  const { event } = useEvent();
  const [giftItem, setGiftItem] = useState("");
  const [tone, setTone] = useState<"heartful" | "funny" | "formal">("heartful");
  const [loading, setLoading] = useState(false);
  const [generatedNote, setGeneratedNote] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!giftItem) return;
    setLoading(true);
    try {
      // Extract theme name from theme_state if available
      const themeName = (event.theme_state?.theme_name as string) || "Baby Shower";
      
      const response = await generateThankYouNote(guestName, giftItem, tone, themeName);
      setGeneratedNote(response.thank_you_note);
    } catch (error) {
      console.error("Failed to generate note:", error);
    }
    setLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedNote);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative z-10 w-full max-w-lg"
          >
            <GlassCard className="p-6 overflow-hidden border-t-4 border-passy-accent-rose/50">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-passy-accent-rose/20 rounded-lg">
                    <Heart className="w-5 h-5 text-passy-accent-rose" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Gratitude Assistant</h3>
                </div>
                <button onClick={onClose} title="Close" className="p-1 hover:bg-white/10 rounded-full transition-colors">
                  <X className="w-5 h-5 text-white/50" />
                </button>
              </div>

              {!generatedNote ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-2">GUEST</label>
                    <div className="text-lg font-semibold text-white bg-white/5 p-3 rounded-lg border border-white/10">
                      {guestName}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-2">WHAT DID THEY GIVE?</label>
                    <div className="relative">
                      <Gift className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="e.g., Stroller, Diaper Cake, Handmade Blanket"
                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-passy-accent-rose/50 transition-all"
                        value={giftItem}
                        onChange={(e) => setGiftItem(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-2">TONE</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['heartful', 'funny', 'formal'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTone(t)}
                          className={`py-2 rounded-lg text-sm font-medium capitalize transition-all border ${
                            tone === t 
                              ? 'bg-passy-accent-rose/20 border-passy-accent-rose text-white shadow-lg shadow-rose-500/10' 
                              : 'bg-white/5 border-white/10 text-white/40 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <PassyButton 
                    isAI 
                    disabled={!giftItem || loading} 
                    onClick={handleGenerate}
                    className="py-6 text-lg group w-full"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                        Generate Personal Note
                      </>
                    )}
                  </PassyButton>
                </div>
              ) : (
                <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-6 relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Heart className="w-32 h-32 text-passy-accent-rose -mr-8 -mt-8" />
                    </div>
                    <p className="text-white/90 leading-relaxed italic relative z-10 whitespace-pre-wrap">
                      {generatedNote}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <PassyButton 
                      variant="secondary" 
                      onClick={copyToClipboard}
                      className="flex-1"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      {copied ? "Copied!" : "Copy Note"}
                    </PassyButton>
                    <PassyButton 
                      variant="secondary" 
                      onClick={() => setGeneratedNote("")}
                      className="flex-1"
                    >
                      Draft New
                    </PassyButton>
                  </div>
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
