# Passy Core Operational Planning Modules

This document outlines the implementation of the three primary modules: **Budget Tracker**, **RSVP Manager**, and **Task Roadmap**.

---

## 1. Module: Smart Budget Tracker

- **Visualization:** `BudgetGauge.tsx` uses SVG and glassmorphism to show spent vs. planned budget.
- **AI Intelligence:** `AIIntelCard.tsx` renders Gemini-generated savings tips (e.g., "Switch to Sunday brunch").

---

## 2. Module: Guest & RSVP Manager

- **Data Display:** `GuestList.tsx` provides high-fidelity display of guest status and dietary requirements.
- **Components:** Uses Neon-style `StatusBadge.tsx` for visual status feedback.

---

## 3. Module: Task Roadmap & Gamification

- **Milestone Management:** `TaskRoadmap.tsx` organizes planning into chronological buckets (3 months, 1 month, week of, day of).
- **Gamification:** `CelebrationModal.tsx` provides magical, animated feedback (digital stars/stars confetti) when tasks are completed.

---

## 4. Integration Strategy

- **Optimistic Updates:** Immediate UI response with background Supabase sync.
- **Real-time Sync:** Uses `supabase.channel()` to reflect changes made by squad members.
- **Permissions:** Integrates with `get_event_role` to gate editing.
- **Mobile Design:** Layout is responsive for Capacitor wrapping.
