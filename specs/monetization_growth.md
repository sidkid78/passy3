# Passy Monetization & Growth Engine

This document outlines the implementation for the **Monetization Engine** (Stripe Integration) and the **Growth Engine** (Referral Waitlist Logic).

---

## 1. Monetization: Stripe Subscription Integration

- **Model:** $9.99/mo for **Passy Plus**.
- **Process:** Secure checkout handler (`app/api/stripe/checkout/route.ts`), syncing Stripe states via webhook handler (`app/api/stripe/webhook/route.ts`).
- **Profile Update:** Webhook updates `profiles.subscription_tier`.

---

## 2. Growth Engine: Mobile Waitlist & Referral Logic

- **Waitlist Table:** Stores email, referral code, and referrer ID.
- **Referral "Bump" Logic:** `join_waitlist_with_referral` function atomicly handles new signups, awarding 100 points per referral.
- **Rank Calculation:** Dynamic ranking based on score and time via `get_waitlist_rank` window function.
- **UI Component:** `WaitlistStatus.tsx` renders the user's position and referral link.

---

## 3. Growth Strategy Summary

- **Stripe Hooks:** Ensures Passy Plus features are immediately available.
- **Referral Score:** Active advocates move up faster.
- **Tie-Breaking:** Older signups remain higher for equal referral counts.
- **Glassmorphism Integration:** Components adhere to the design identity.
