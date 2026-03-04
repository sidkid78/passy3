'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Sparkles } from 'lucide-react';
import { createClient } from '../../lib/supabase/client';
import { GlassCard } from '../../components/GlassCard';
import { PassyButton } from '../../components/PassyButton';
import WaitlistStatus from '../../components/WaitlistStatus';

function JoinContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get('ref');

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supabase = createClient();

  const handleJoin = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: joinError } = await supabase.rpc('join_waitlist_with_referral', {
        user_email: email,
        ref_code: ref,
      });

      if (joinError) throw joinError;

      setSubmitted(true);
    } catch (err) {
      setError((err as Error).message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-passy-bg flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-8">
              <div className="inline-block p-3 bg-passy-accent/10 rounded-2xl mb-4">
                <Sparkles className="w-8 h-8 text-passy-accent" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
                Passy Waitlist
              </h1>
              <p className="text-white/60">
                Secure your spot for the future of baby shower planning.
              </p>
            </div>

            <GlassCard className="p-8">
              <form onSubmit={handleJoin} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-passy-accent/50 transition-all"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-red-400 text-sm bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                    {error}
                  </p>
                )}

                <PassyButton
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2"
                >
                  {loading ? 'Joining...' : (
                    <>
                      Join the Waitlist
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </PassyButton>
              </form>
            </GlassCard>

            {ref && (
              <p className="text-center mt-6 text-sm text-white/40">
                You&apos;re joining via a referral! Welcome to the inner circle.
              </p>
            )}
          </motion.div>
        ) : (
          <WaitlistStatus email={email} />
        )}
      </div>
    </div>
  );
}

export default function JoinPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-passy-bg flex items-center justify-center text-white">Loading...</div>}>
      <JoinContent />
    </Suspense>
  );
}
