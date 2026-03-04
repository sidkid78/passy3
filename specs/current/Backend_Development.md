### Step 8: Backend Development / Growth Engineering Specialist

**Metadata:**
- subtask_id: monetization
- title: Monetization & Growth Engine
- expertise: Backend Development / Growth Engineering
- complexity: medium
- output_format: Stripe Integration & Referral Logic Code

**Content (9,361 characters):**

```

This technical documentation covers the implementation of the **Monetization Engine** (Stripe Integration) and the **Growth Engine** (Referral Waitlist Logic) for the Passy AI ecosystem.

As a Growth Engineer, I have designed these systems to be highly scalable, secure, and tightly integrated with the existing Supabase schema provided in the previous subtask.

---

## 1. Monetization: Stripe Subscription Integration

We will implement a usage-based subscription model for **Passy Plus ($9.99/mo)**. This involves a secure checkout flow, a robust webhook handler to sync Stripe states with Supabase, and a customer portal for subscription management.

### 1.1 Stripe Configuration & Environment Variables

Required variables in `.env.local`:

```env
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_PRICE_ID_PLUS=price_... # $9.99/mo Price ID
```

### 1.2 Checkout Route Handler (`app/api/stripe/checkout/route.ts`)

This creates a Stripe Checkout Session. It ensures we don't create duplicate customers by checking the existing `stripe_customer_id` in the Supabase `profiles` table.

```typescript
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: Request) {
  const supabase = createRouteHandlerClient({ cookies });
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return new NextResponse('Unauthorized', { status: 401 });

  // Fetch profile to check for existing Stripe Customer ID
  const { data: profile } = await supabase
    .from('profiles')
    .select('stripe_customer_id, email')
    .eq('id', user.id)
    .single();

  let customerId = profile?.stripe_customer_id;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { supabaseUUID: user.id }
    });
    customerId = customer.id;
    await supabase.from('profiles').update({ stripe_customer_id: customerId }).eq('id', user.id);
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    line_items: [{ price: process.env.STRIPE_PRICE_ID_PLUS, quantity: 1 }],
    mode: 'subscription',
    success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/pricing`,
    subscription_data: { metadata: { supabaseUUID: user.id } },
  });

  return NextResponse.json({ url: session.url });
}
```

### 1.3 Webhook Handler (`app/api/stripe/webhook/route.ts`)

The "Source of Truth" for subscription status. It listens for Stripe events and updates the Supabase `profiles.subscription_tier`.

```typescript
import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // Use Service Role for bypass RLS
);

export async function POST(req: Request) {
  const body = await req.text();
  const signature = headers().get('Stripe-Signature') as string;

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  const session = event.data.object as any;

  switch (event.type) {
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
      const subscription = await stripe.subscriptions.retrieve(session.id);
      const userUUID = subscription.metadata.supabaseUUID;
      
      await supabaseAdmin
        .from('profiles')
        .update({ 
          subscription_tier: subscription.status === 'active' ? 'plus' : 'free' 
        })
        .eq('id', userUUID);
      break;

    case 'customer.subscription.deleted':
      const deletedSub = await stripe.subscriptions.retrieve(session.id);
      await supabaseAdmin
        .from('profiles')
        .update({ subscription_tier: 'free' })
        .eq('id', deletedSub.metadata.supabaseUUID);
      break;
  }

  return new NextResponse(null, { status: 200 });
}
```

---

## 2. Growth Engine: Mobile Waitlist & Referral Logic

To drive viral growth for the mobile app launch, we implement a "Referral Queue." Users move up in the queue based on a `score` calculated by their referrals.

### 2.1 Database Schema (Migration)

Run this in the Supabase SQL Editor to add the waitlist infrastructure.

```sql
CREATE TABLE public.waitlist (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    referral_code TEXT UNIQUE NOT NULL,
    referred_by_id UUID REFERENCES public.waitlist(id),
    referral_count INTEGER DEFAULT 0,
    score INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for fast ranking
CREATE INDEX idx_waitlist_score_date ON public.waitlist (score DESC, created_at ASC);

-- Function to generate unique referral codes
CREATE OR REPLACE FUNCTION generate_referral_code() RETURNS TEXT AS $$
  SELECT upper(substring(md5(random()::text), 0, 8));
$$ LANGUAGE sql;
```

### 2.2 Referral "Bump" Logic (PostgreSQL Function)

This atomic function handles a new signup via referral and updates the referrer's score, effectively "bumping" them up the queue.

```sql
CREATE OR REPLACE FUNCTION public.join_waitlist_with_referral(
    user_email TEXT,
    user_profile_id UUID,
    ref_code TEXT
) RETURNS VOID AS $$
DECLARE
    referrer_id UUID;
BEGIN
    -- 1. Find the referrer by code
    SELECT id INTO referrer_id FROM public.waitlist WHERE referral_code = ref_code;

    -- 2. Insert the new user into waitlist
    INSERT INTO public.waitlist (profile_id, email, referral_code, referred_by_id)
    VALUES (user_profile_id, user_email, generate_referral_code(), referrer_id);

    -- 3. If a referrer exists, "Bump" their score
    IF referrer_id IS NOT NULL THEN
        UPDATE public.waitlist 
        SET score = score + 100, -- 100 points per referral
            referral_count = referral_count + 1
        WHERE id = referrer_id;
    END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### 2.3 Rank Calculation Logic

To display "Position #4,289" in the UI, we use a window function to calculate the rank dynamically based on score and time.

```sql
CREATE OR REPLACE FUNCTION public.get_waitlist_rank(user_email TEXT)
RETURNS TABLE (rank BIGINT, total_waitlist BIGINT) AS $$
BEGIN
    RETURN QUERY
    WITH RankedUsers AS (
        SELECT 
            email,
            ROW_NUMBER() OVER (ORDER BY score DESC, created_at ASC) as user_rank
        FROM public.waitlist
    )
    SELECT 
        user_rank,
        (SELECT COUNT(*) FROM public.waitlist)
    FROM RankedUsers
    WHERE email = user_email;
END;
$$ LANGUAGE plpgsql STABLE;
```

### 2.4 Implementation in Next.js (`components/WaitlistStatus.tsx`)

This component renders the Glassmorphism card showing the user's current position and referral link.

```tsx
'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function WaitlistStatus({ email }: { email: string }) {
  const [data, setData] = useState<{ rank: number; total: number } | null>(null);

  useEffect(() => {
    const fetchRank = async () => {
      const { data: rankData } = await supabase.rpc('get_waitlist_rank', { user_email: email });
      if (rankData?.[0]) setData({ rank: rankData[0].rank, total: rankData[0].total_waitlist });
    };
    fetchRank();
  }, [email]);

  if (!data) return <div className="animate-pulse bg-white/5 h-24 rounded-xl" />;

  return (
    <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl text-center">
      <h3 className="text-gray-400 uppercase tracking-widest text-xs mb-2">Mobile App Queue</h3>
      <div className="text-4xl font-bold text-primary mb-1">#{data.rank.toLocaleString()}</div>
      <p className="text-sm text-gray-500 mb-4">out of {data.total.toLocaleString()} planners</p>
      
      <button 
        onClick={() => { /* Logic to copy referral link */ }}
        className="w-full py-3 bg-primary/20 border border-primary/30 rounded-lg text-primary hover:bg-primary/30 transition-all"
      >
        Bump my position 🚀
      </button>
      <p className="text-[10px] text-gray-500 mt-2">1 referral = 100 points bump</p>
    </div>
  );
}
```

---

## 3. Growth Strategy & Logic Summary

1. **Stripe Hooks:** Ensures that the "Passy Plus" status is immediately reflected in the UI, unlocking Gemini-2.5-Flash-Image capabilities and advanced analytics.
2. **Referral Score:** The `score` based ranking (100 points per referral) ensures that active advocates move up the list faster than early but inactive signups.
3. **Tie-Breaking:** Using `created_at ASC` in the ranking logic ensures that if two users have the same referral count, the one who joined earlier remains higher.
4. **Glassmorphism Integration:** All components utilize `backdrop-blur-2xl` and `bg-white/5` to maintain the luxury design identity while handling complex backend state.

```

---
