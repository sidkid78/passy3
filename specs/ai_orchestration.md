# Passy AI Orchestration: Gemini & Supabase

This document outlines the AI integration strategy, focusing on the implementation of Google Gemini models within Supabase Edge Functions.

---

## 1. Technical Overview

* **Models:** `gemini-3.1-flash-image-preview` (logic), `imagen-3` (mood boards).
* **Platform:** Supabase Edge Functions (Deno).
* **Context:** AI interactions logged in `events.theme_state`.

---

## 2. API Route Documentation

### 2.1 `POST /functions/v1/theme-assistant`

- **Goal:** Processes chat and returns structured mood board data.
* **Payload:** `event_id`, `user_message`, `chat_history`.
* **Response:** conversational `message` + `theme_update` JSON + `mood_board_prompts`.

### 2.2 `POST /functions/v1/budget-optimizer`

- **Goal:** Analyzes `budget_items` and provides savings tips.
* **Response:** `financial_health_score` + `ai_intel` (actionable tips).

### 2.3 `POST /functions/v1/vendor-grounding`

- **Goal:** Finds real-world vendors using Google Search Grounding.
* **Payload:** `location`, `category`, `theme_keywords`.

---

## 3. Prompt Engineering Library

### 3.1 System Persona (Core Identity)
>
> You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Personality: Expert, Dedicated, Magical. Tone: Professional, warm, high-end. Visual: Dark Mode Glassmorphism.

### 3.2 Theme Assistant Prompt
>
> Generate a comprehensive baby shower theme. Provide a 5-part vision board description (Venue, Table, Invitation, Cake, Decor), optimized for image generation with "cinematic lighting" and "glassmorphism" style. Suggest 3-color hex palette and 5 vendor keywords.

### 3.3 Budget Optimizer Prompt
>
> Act as a luxury financial consultant. Review budget data. Identify areas for cost optimization without sacrificing luxury feel. Reference industry hacks.

### 3.4 Visual Style Wrapper (Image Generation)
>
> [User Concept] + " rendered in a luxury glassmorphism style, deep charcoal background with glowing lavender and rose atmospheric orbs, soft bokeh, 8k resolution, photorealistic, architectural digest photography style, frosted glass textures."

---

## 4. Subscription Logic (Passy Plus)

* **Free Tier:** Gemini-3-Flash-preview (Low frequency), Watermarked images, No grounding.
* **Passy Plus:** `imagen-3` high-res, Google Search Grounding enabled, Budget Optimizer active.
