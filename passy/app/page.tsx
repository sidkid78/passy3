"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { PassyButton } from "@/components/PassyButton";
import { GlassCard } from "@/components/GlassCard";
import WaitlistStatus from "@/components/WaitlistStatus";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      // Basic implementation for joining waitlist via Edge Function or direct RPC if available
      // For now we'll just use the RPC we defined in the schema
      // @ts-expect-error generated types are not locally synced yet
      await supabase.rpc('join_waitlist_with_referral', {
        user_email: email,
        ref_code: null // Could parse from URL later
      });
      setJoined(true);
    } catch (error) {
      console.error("Error joining waitlist:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background Orbs */}
      <div className="orb orb-lavender" />
      <div className="orb orb-rose" />

      <main className="z-10 w-full max-w-lg mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium tracking-wide text-white/80 uppercase">Passy AI</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-dark to-white">
            The World&apos;s Most <br />Sophisticated <br />Baby Shower Planner.
          </h1>

          <p className="text-lg text-white/60 max-w-md mx-auto leading-relaxed">
            Eliminate the stress of planning. Let AI manage your budget, ground your vendors, and design the perfect theme.
          </p>
        </motion.div>

        {!joined ? (
          <GlassCard className="p-8">
            <h2 className="text-xl font-semibold mb-2 text-white">Join the Waitlist</h2>
            <p className="text-white/60 text-sm mb-6">Enter your email to secure your early access spot and start earning referral points.</p>

            <form onSubmit={handleJoin} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
              </div>

              <PassyButton
                type="submit"
                className="w-full"
                isAI
                disabled={loading}
              >
                {loading ? "Securing Spot..." : "Get Early Access"}
                {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
              </PassyButton>
            </form>
          </GlassCard>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <WaitlistStatus email={email} />
          </motion.div>
        )}
      </main>

      <footer className="z-10 text-white/40 text-sm pb-8">
        &copy; {new Date().getFullYear()} Passy Planning Ecosystem. All rights reserved.
      </footer>
    </div>
  );
}
