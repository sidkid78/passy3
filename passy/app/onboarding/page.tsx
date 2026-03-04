'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ArrowLeft, Calendar, Users, Wallet } from 'lucide-react';
import { createClient } from '../../lib/supabase/client';
import { GlassCard } from '../../components/GlassCard';
import { PassyButton } from '../../components/PassyButton';

const STEPS = [
  { id: 1, label: "Who's the star?", icon: Sparkles },
  { id: 2, label: 'Pick the date', icon: Calendar },
  { id: 3, label: 'Set the budget', icon: Wallet },
];

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    moms_name: '',
    event_name: '',
    event_date: '',
    guest_count: '',
    budget_total: '',
  });

  const updateForm = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setSubmitError(null);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/login'); return; }

      // 1. Upsert profile FIRST — ensures FK constraint on events.owner_id is satisfied
      //    (covers users who signed up before the auto-create trigger was added)
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          full_name: form.moms_name || user.email?.split('@')[0] || 'Planner',
        }, { onConflict: 'id' });

      if (profileError) throw new Error(`Profile error: ${profileError.message}`);

      // 2. Create the event
      const eventName = form.event_name.trim() || `${form.moms_name.trim()}'s Baby Shower`;
      const { error: eventError } = await supabase
        .from('events')
        .insert({
          owner_id: user.id,
          name: eventName,
          event_date: form.event_date || null,
          budget_total: parseFloat(form.budget_total) || 0,
        })
        .select()
        .single();

      if (eventError) throw new Error(`Event error: ${eventError.message}`);

      router.push(`/planner`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      console.error('Error during onboarding:', msg);
      setSubmitError(msg);
    } finally {
      setLoading(false);
    }
  };

  const canProceed = [
    form.moms_name.trim().length > 0,
    true, // date is optional
    true, // budget is optional
  ][step];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="orb orb-lavender" />
      <div className="orb orb-rose" />

      <div className="z-10 w-full max-w-lg">
        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                i < step ? 'bg-primary text-white' :
                i === step ? 'bg-primary/30 border border-primary text-white' :
                'bg-white/10 text-white/40'
              }`}>
                {i < step ? '✓' : s.id}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-12 h-px ${i < step ? 'bg-primary' : 'bg-white/20'}`} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard className="p-8">
              {step === 0 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Welcome to Passy ✨</h2>
                    <p className="text-white/60 text-sm">Let&apos;s set up your baby shower. Who are we celebrating?</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-white/70 mb-2 block">Mom-to-be&apos;s name</label>
                      <input
                        type="text"
                        value={form.moms_name}
                        onChange={(e) => updateForm('moms_name', e.target.value)}
                        placeholder="e.g. Sarah"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        autoFocus
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/70 mb-2 block">Event name <span className="text-white/30">(optional)</span></label>
                      <input
                        type="text"
                        value={form.event_name}
                        onChange={(e) => updateForm('event_name', e.target.value)}
                        placeholder={form.moms_name ? `${form.moms_name}'s Baby Shower` : "e.g. Sarah's Baby Shower"}
                      title="Event name"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">When&apos;s the big day?</h2>
                    <p className="text-white/60 text-sm">Don&apos;t worry, you can change this later.</p>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-white/70 mb-2 block">Event date <span className="text-white/30">(optional)</span></label>
                      <input
                        title="Event date"
                        type="date"
                        value={form.event_date}
                        onChange={(e) => updateForm('event_date', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/70 mb-2 block">Approx. guest count <span className="text-white/30">(optional)</span></label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                          type="number"
                          value={form.guest_count}
                          onChange={(e) => updateForm('guest_count', e.target.value)}
                          placeholder="e.g. 40"
                          min="1"
                          className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">What&apos;s the budget?</h2>
                    <p className="text-white/60 text-sm">Passy&apos;s AI will help you get the most luxury out of every dollar.</p>
                  </div>
                  <div>
                    <label className="text-sm text-white/70 mb-2 block">Total budget <span className="text-white/30">(optional)</span></label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 font-medium">$</span>
                      <input
                        type="number"
                        value={form.budget_total}
                        onChange={(e) => updateForm('budget_total', e.target.value)}
                        placeholder="e.g. 2500"
                        min="0"
                        className="w-full bg-white/5 border border-white/10 rounded-lg pl-8 pr-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}
            </GlassCard>
          </motion.div>
        </AnimatePresence>

        {/* Error message */}
        {submitError && (
          <p className="mt-4 text-center text-red-400 text-sm">{submitError}</p>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          {step > 0 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 px-4 py-2 text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}

          {step < STEPS.length - 1 ? (
            <PassyButton
              onClick={() => setStep(step + 1)}
              disabled={!canProceed}
              isAI
            >
              Next <ArrowRight className="w-4 h-4 ml-2" />
            </PassyButton>
          ) : (
            <PassyButton
              onClick={handleSubmit}
              disabled={loading}
              isAI
            >
              {loading ? 'Creating your event...' : 'Start Planning'} {!loading && <Sparkles className="w-4 h-4 ml-2" />}
            </PassyButton>
          )}
        </div>
      </div>
    </div>
  );
}
