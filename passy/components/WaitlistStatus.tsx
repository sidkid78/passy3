'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Share2, Trophy, Users, Copy, Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import GlassCard from './GlassCard';
import PassyButton from './PassyButton';

interface WaitlistStatusProps {
  email: string;
}

const WaitlistStatus: React.FC<WaitlistStatusProps> = ({ email }) => {
  const [status, setStatus] = useState<{ rank: number; total: number; referralCode: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const fetchStatus = async () => {
      // Fetch rank and total count
      const { data: rankData, error: rankError } = await supabase.rpc('get_waitlist_rank', { user_email: email });
      
      // Fetch referral code
      const { data: userData, error: userError } = await supabase
        .from('waitlist')
        .select('referral_code')
        .eq('email', email)
        .single();

      if (!rankError && !userError && rankData && rankData.length > 0) {
        setStatus({
          rank: rankData[0].rank,
          total: rankData[0].total_count,
          referralCode: userData.referral_code,
        });
      }
    };

    fetchStatus();
  }, [email, supabase]);

  const copyReferralLink = () => {
    if (status) {
      const link = `${window.location.origin}/join?ref=${status.referralCode}`;
      navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!status) return <div className="animate-pulse text-white/50">Loading your spot...</div>;

  return (
    <div className="space-y-6">
      <GlassCard className="text-center p-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-4"
        >
          <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
          <h2 className="text-3xl font-bold text-white">#{status.rank}</h2>
          <p className="text-white/60">Your position in line</p>
        </motion.div>

        <div className="flex justify-between items-center bg-white/5 rounded-full px-6 py-2 mb-6">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-passy-accent" />
            <span className="text-sm text-white/80">{status.total} Total Peers</span>
          </div>
          <div className="text-xs text-white/40 italic">Higher rank = Earlier access</div>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-white/70">
            Bump your spot! Get 100 points for every friend who joins using your link.
          </p>
          
          <div className="flex items-center gap-2 bg-black/20 p-2 rounded-lg border border-white/10">
            <code className="flex-1 text-xs text-passy-accent overflow-hidden text-ellipsis">
              {`${window.location.origin}/join?ref=${status.referralCode}`}
            </code>
            <button
              onClick={copyReferralLink}
              className="p-2 hover:bg-white/5 rounded-md transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-white/60" />}
            </button>
          </div>

          <PassyButton variant="secondary" className="w-full flex items-center justify-center gap-2">
            <Share2 className="w-4 h-4" />
            Share on Social
          </PassyButton>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-4">
        <GlassCard className="p-4 text-center">
          <p className="text-xs text-white/40 mb-1">Status</p>
          <p className="text-sm font-semibold text-green-400 uppercase tracking-wider">Active</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <p className="text-xs text-white/40 mb-1">Referrals</p>
          <p className="text-sm font-semibold text-white">0</p>
        </GlassCard>
      </div>
    </div>
  );
};

export default WaitlistStatus;
