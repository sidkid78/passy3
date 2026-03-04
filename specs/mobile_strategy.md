# Passy Mobile Conversion Strategy (Capacitor)

This document outlines the high-performance Capacitor-based strategy to transform the Next.js web application into a native Android experience for the Google Play Store.

---

## 1. Core Capacitor Configuration

- **WebDir:** `out` (from Next.js `output: export`).
- **App ID:** `ai.passy.planner`.
- **Plugins:** `PushNotifications`, `SplashScreen`, `DeepLinks`.

---

## 2. Visual Identity & Assets

- **Icons & Splash:** Generated via `@capacitor/assets` from a 1024x1024 source.
- **Visuals:** Branding extended to the OS-level splash screen on deep charcoal background.

---

## 3. Deep Linking (Invitations & Referrals)

- **App Links:** Verified links (e.g., `https://passy.ai/invite/...`) open the app directly.
- **Routing:** Listening for `appUrlOpen` in the Next.js root layout for routing to the correct invitation/referral view.

---

## 4. Push Notifications

- **Provider:** Firebase Cloud Messaging (FCM).
- **Triggers:** Sent via Supabase Edge Functions on database row insertion (notifications table).
- **Client Sync:** `registration` listener saves the FCM token to the `profiles` table.

---

## 5. Mobile Build Pipeline (CI/CD)

- **Process:** `npm run build` -> `npx cap sync android` -> Gradle build -> Sign AAB.
- **Automation:** GitHub Actions workflow (`android.yml`).

---

## 6. Optimization for Glassmorphism

- **Dynamic Scaling:** Reduce `backdrop-blur` on mobile to ensure performance.
- **GPU Acceleration:** Apply `will-change: transform` to atmospheric orbs.
