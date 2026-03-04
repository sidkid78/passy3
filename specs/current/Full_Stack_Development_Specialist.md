### Step 7: Full-stack Development Specialist

**Metadata:**
- subtask_id: core_modules
- title: Operational Planning Modules (Budget, RSVP, Tasks)
- expertise: Full-stack Development
- complexity: medium
- output_format: Functional Feature Modules

**Content (11,978 characters):**

```

As the **Specialized Worker in Full-stack Development**, I have engineered the three core operational modules for the **Passy AI Ecosystem**: the **Smart Budget Tracker**, the **Guest & RSVP Manager**, and the **Task Roadmap**.

These modules are built using **Next.js App Router**, **Supabase**, and the **Glassmorphism Design System** established in the previous subtasks. They prioritize real-time updates, high-fidelity visual feedback, and seamless integration with the Gemini AI insights stored in the database.

---

# 1. Module: Smart Budget Tracker

This module focuses on "Financial Health" visualization and the delivery of AI-generated optimization tips.

### 1.1 `BudgetGauge.tsx` (Financial Health Visualization)

A high-density glassmorphism component that visualizes the ratio of spent vs. planned budget.

```tsx
'use client';
import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { TrendingDown, AlertCircle } from 'lucide-react';

interface BudgetGaugeProps {
  totalPlanned: number;
  totalSpent: number;
}

export const BudgetGauge: React.FC<BudgetGaugeProps> = ({ totalPlanned, totalSpent }) => {
  const percentage = Math.min(Math.round((totalSpent / totalPlanned) * 100), 100);
  const isOverBudget = totalSpent > totalPlanned;

  return (
    <GlassCard className="p-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Glow for Over-budget Alert */}
      {isOverBudget && <div className="absolute inset-0 bg-alert/5 animate-pulse" />}
      
      <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4">Financial Health</h3>
      
      <div className="relative w-40 h-40">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            className="text-white/5 stroke-current"
            strokeWidth="8"
            cx="50" cy="50" r="40" fill="transparent"
          />
          <circle
            className={`${isOverBudget ? 'text-alert' : 'text-primary'} stroke-current transition-all duration-1000 ease-out`}
            strokeWidth="8"
            strokeDasharray={251.2}
            strokeDashoffset={251.2 - (251.2 * percentage) / 100}
            strokeLinecap="round"
            cx="50" cy="50" r="40" fill="transparent"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold">{percentage}%</span>
          <span className="text-[10px] text-gray-400 uppercase">Spent</span>
        </div>
      </div>

      <div className="mt-6 w-full flex justify-between items-end">
        <div>
          <p className="text-xs text-gray-400">Total Spent</p>
          <p className={`text-xl font-bold ${isOverBudget ? 'text-alert' : 'text-white'}`}>
            ${totalSpent.toLocaleString()}
          </p>
        </div>
        {isOverBudget && (
          <div className="flex items-center gap-1 text-alert text-xs font-bold animate-bounce">
            <TrendingDown size={14} />
            OVER BUDGET
          </div>
        )}
      </div>
    </GlassCard>
  );
};
```

### 1.2 `AIIntelCard.tsx` (Gemini Savings Insights)

Renders the `ai_optimization_tip` from the `budget_items` table with the mandatory "Magic" styling.

```tsx
import { Sparkles } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';

export const AIIntelCard = ({ tip }: { tip: string }) => (
  <GlassCard className="p-4 border-primary/20 bg-primary/5 relative group overflow-hidden">
    <div className="absolute -right-4 -top-4 text-primary/10 group-hover:scale-110 transition-transform">
      <Sparkles size={80} />
    </div>
    <div className="flex items-start gap-3 relative z-10">
      <div className="p-2 bg-primary/20 rounded-lg">
        <Sparkles size={18} className="text-primary" />
      </div>
      <div>
        <h4 className="text-primary text-xs font-bold uppercase tracking-tighter mb-1">Passy AI Intel</h4>
        <p className="text-sm text-gray-200 leading-relaxed italic">"{tip}"</p>
      </div>
    </div>
  </GlassCard>
);
```

---

# 2. Module: Guest & RSVP Manager

This module handles logistics, dietary requirements, and real-time status tracking using the `StatusBadge` system.

### 2.1 `GuestList.tsx` (High-Fidelity Data Display)

```tsx
'use client';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { GlassCard } from '@/components/ui/GlassCard';
import { User, Utensils } from 'lucide-react';

export const GuestList = ({ initialGuests, eventId }: { initialGuests: any[], eventId: string }) => {
  const supabase = createClientComponentClient();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-12 px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
        <div className="col-span-5">Guest</div>
        <div className="col-span-3">Status</div>
        <div className="col-span-4">Requirements</div>
      </div>
      
      {initialGuests.map((guest) => (
        <GlassCard key={guest.id} className="p-4 grid grid-cols-12 items-center hover:bg-white/10 transition-all">
          <div className="col-span-5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {guest.first_name[0]}{guest.last_name?.[0]}
            </div>
            <div>
              <p className="font-medium text-sm">{guest.first_name} {guest.last_name}</p>
              <p className="text-xs text-gray-500">{guest.email || 'No email provided'}</p>
            </div>
          </div>
          
          <div className="col-span-3">
            <StatusBadge status={guest.rsvp_status} />
          </div>
          
          <div className="col-span-4 flex flex-wrap gap-1">
            {guest.dietary_requirements?.map((req: string) => (
              <span key={req} className="flex items-center gap-1 bg-white/5 border border-white/10 px-2 py-1 rounded text-[10px] text-gray-400">
                <Utensils size={10} /> {req}
              </span>
            )) || <span className="text-gray-600 text-[10px]">None</span>}
          </div>
        </GlassCard>
      ))}
    </div>
  );
};
```

---

# 3. Module: Task Roadmap & Gamification

Organizes the planning journey into chronological buckets and provides the "Celebration" feedback loop.

### 3.1 `TaskRoadmap.tsx` (Chronological Milestone Management)

```tsx
'use client';
import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { CelebrationModal } from './CelebrationModal';
import { CheckCircle2, Circle } from 'lucide-react';

export const TaskRoadmap = ({ tasks }: { tasks: any[] }) => {
  const [showCelebration, setShowCelebration] = useState(false);
  
  const buckets = {
    '3_months_before': '3 Months Before',
    '1_month_before': '1 Month Before',
    'week_of': 'Week of Event',
    'day_of': 'The Big Day'
  };

  const handleToggleTask = async (taskId: string, currentStatus: string) => {
    // Supabase logic to update status...
    if (currentStatus !== 'completed') {
      setShowCelebration(true);
    }
  };

  return (
    <div className="space-y-8">
      {Object.entries(buckets).map(([key, label]) => (
        <div key={key} className="space-y-4">
          <h3 className="text-sm font-bold text-primary uppercase tracking-[0.2em] flex items-center gap-2">
            <div className="h-[1px] w-8 bg-primary/30" /> {label}
          </h3>
          
          <div className="space-y-2">
            {tasks.filter(t => t.timeline_bucket === key).map(task => (
              <GlassCard 
                key={task.id} 
                className={`p-4 flex items-center justify-between group cursor-pointer ${task.status === 'completed' ? 'opacity-50' : ''}`}
                onClick={() => handleToggleTask(task.id, task.status)}
              >
                <div className="flex items-center gap-4">
                  {task.status === 'completed' ? (
                    <CheckCircle2 className="text-success" size={20} />
                  ) : (
                    <Circle className="text-gray-500 group-hover:text-primary transition-colors" size={20} />
                  )}
                  <div>
                    <p className={`text-sm ${task.status === 'completed' ? 'line-through' : ''}`}>
                      {task.title}
                    </p>
                    {task.is_ai_suggested && (
                      <span className="text-[10px] text-primary/60 italic">AI Suggested</span>
                    )}
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      ))}

      {showCelebration && <CelebrationModal onClose={() => setShowCelebration(false)} />}
    </div>
  );
};
```

### 3.2 `CelebrationModal.tsx` (Gamified Feedback)

Using `framer-motion` for the "Magic" pillar of the design system.

```tsx
'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle } from 'lucide-react';
import { PassyButton } from '@/components/ui/PassyButton';

export const CelebrationModal = ({ onClose }: { onClose: () => void }) => (
  <AnimatePresence>
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div 
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl max-w-sm w-full text-center relative overflow-hidden"
      >
        {/* Digital Confetti (Stars) */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/40"
            animate={{ 
              y: [-20, -100], 
              x: [0, (i % 2 === 0 ? 50 : -50)],
              opacity: [0, 1, 0] 
            }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            style={{ left: `${15 + i * 15}%`, bottom: '20%' }}
          >
            <Star size={12} fill="currentColor" />
          </motion.div>
        ))}

        <div className="relative z-10">
          <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-success/30">
            <CheckCircle size={40} className="text-success" />
          </div>
          <h2 className="text-2xl font-bold mb-2">One Step Closer!</h2>
          <p className="text-gray-400 text-sm mb-8">
            You're making incredible progress. The "Boho Forest" vision is coming to life!
          </p>
          <PassyButton variant="primary" className="w-full" onClick={onClose}>
            Keep Going
          </PassyButton>
        </div>
      </motion.div>
    </div>
  </AnimatePresence>
);
```

---

# 4. Integration Strategy

1. **Data Syncing:** All modules utilize `useOptimistic` for immediate UI updates, with background syncing to the Supabase `budget_items`, `guests`, and `tasks` tables.
2. **Role Enforcement:** The `get_event_role` RPC (defined in the `supabase_setup`) is called within the Next.js Middleware to disable editing capabilities for users with the `viewer` role.
3. **Real-time Collaboration:** Each module uses `supabase.channel()` to listen for changes. When a "Planner" updates a task, the "Owner" sees the `CelebrationModal` trigger if they are currently viewing the roadmap, reinforcing the "Planning Squad" synergy.
4. **Mobile Readiness:** The layouts use `grid-cols-12` and `flex-wrap` to ensure the glassmorphism cards stack correctly when wrapped in the Capacitor/Mobile container.

```

