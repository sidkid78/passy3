### Step 6: AI/ML Integration Specialist

**Metadata:**
- subtask_id: ai_orchestration
- title: Gemini AI Integration & Prompt Engineering
- expertise: AI/ML Integration
- complexity: high
- output_format: API Route Documentation & Prompt Templates

**Content (6,983 characters):**

```

This technical documentation outlines the AI integration strategy for **Passy**, focusing on the implementation of Google Gemini models within Supabase Edge Functions. As the AI/ML Integration Specialist, I have designed these routes to ensure high-fidelity responses, structured data for the Glassmorphism UI, and seamless grounding for real-world vendor data.

---

# Passy AI Integration Architecture: Gemini & Supabase

## 1. Technical Overview

The AI layer is hosted on **Supabase Edge Functions** (Deno), communicating with the **Google AI SDK**.

* **Models:** `gemini-1.5-flash` (for speed and reasoning), `imagen-3` (via Google Cloud Vertex AI for high-end mood boards).
* **Security:** Functions are protected by JWT (Supabase Auth) and service role keys.
* **State Management:** AI interactions are logged in the `events.theme_state` JSONB column to provide context for subsequent prompts.

---

## 2. API Route Documentation

### 2.1 `POST /functions/v1/theme-assistant`

The "Inspiration Engine." It processes user chat and returns structured mood board data + conversational guidance.

**Request Body:**

```json
{
  "event_id": "uuid",
  "user_message": "I want a Boho Forest Adventure with sage green and gold.",
  "chat_history": [ ... ],
  "current_theme_state": { ... }
}
```

**Logic Flow:**

1. Retrieve `event_id` context from Supabase.
2. Call Gemini-1.5-Flash with the **Theme System Prompt**.
3. Parse the response into a dual-payload: `message` (for the chat bubble) and `mood_board_specs` (for the UI).

**Response (200 OK):**

```json
{
  "message": "That sounds enchanting! The 'Boho Forest' vibe pairs beautifully with sage green. I've updated your vision board with organic textures and metallic accents.",
  "theme_update": {
    "name": "Boho Forest Adventure",
    "primary_color": "#748c70",
    "accent_color": "#d4af37",
    "vibes": ["Organic", "Whimsical", "Luxe"]
  },
  "mood_board_prompts": {
    "venue": "A sun-drenched conservatory with hanging eucalyptus and wooden beams, glassmorphism aesthetic, cinematic lighting",
    "table": "Sage green linen runner with gold-rimmed plates and moss centerpieces",
    "cake": "Three-tier naked cake with pressed wildflowers and a gold leaf drip",
    "invitation": "Minimalist typography on frosted vellum with gold wax seal",
    "decor": "Organic balloon arch in eucalyptus and cream with macrame accents"
  }
}
```

---

### 2.2 `POST /functions/v1/budget-optimizer`

Analyzes current spending and provides "Financial Health" tips.

**Logic Flow:**

1. Fetch `budget_items` for the `event_id`.
2. Compute variance (Planned vs. Spent).
3. Gemini analyzes the data and provides 3 actionable "AI Intel" cards.

**Response (200 OK):**

```json
{
  "financial_health_score": 85,
  "ai_intel": [
    {
      "category": "Venue",
      "tip": "Switching to a Sunday brunch can save $450 in site fees.",
      "impact": "high"
    },
    {
      "category": "Catering",
      "tip": "Opt for a signature 'Mocktail' station instead of a full open bar to save $200.",
      "impact": "medium"
    }
  ]
}
```

---

### 2.3 `POST /functions/v1/vendor-grounding`

Leverages **Google Search Grounding** to find real-world vendors that match the AI theme.

**Request Body:**

```json
{
  "location": "Austin, TX",
  "category": "Florist",
  "theme_keywords": ["Boho", "Sage Green", "Eucalyptus"]
}
```

**Implementation Detail:**
Uses the `google_search_retrieval` tool within the Gemini API to ensure the vendors exist and are currently operating.

**Response (200 OK):**

```json
{
  "vendors": [
    {
      "name": "Austin Flower Co",
      "match_score": 92,
      "source_link": "https://...",
      "grounding_metadata": "Verified via Google Search 2023"
    }
  ]
}
```

---

## 3. Prompt Engineering Library

### 3.1 The "Passy" System Persona (Core Identity)

*Used in all conversational modules.*

> **System Prompt:**
> You are "Passy," the world’s most sophisticated AI Baby Shower Planner. Your personality is Expert, Dedicated, and Magical.
> **Tone:** Professional, warm, and high-end.
> **Visual Context:** You operate in a "Dark Mode Glassmorphism" environment. Your advice should feel premium.
> **Constraint:** Always output a JSON block at the end of your response for the application to update the UI. Never suggest low-quality or "cheap" options; use words like "cost-effective," "boutique," and "curated."

### 3.2 Theme Assistant Prompt (The Visionary)
>
> **Prompt Template:**
> Based on the user's request: "{{user_input}}", generate a comprehensive baby shower theme.
>
> 1. Create a 5-part vision board description (Venue, Table, Invitation, Cake, Decor).
> 2. Each description must be optimized for an image generation model, emphasizing "cinematic lighting," "high-fidelity," and "frosted glass accents."
> 3. Suggest a 3-color palette in Hex codes.
> 4. Identify 5 keywords for vendor matching.

### 3.3 Budget Optimizer Prompt (The Strategist)
>
> **Prompt Template:**
> Act as a luxury financial consultant. Review the following budget data: {{budget_json}}.
> Total Budget: {{total}}. Spent: {{spent}}.
> Identify three specific areas where the user can optimize costs without sacrificing the "Passy Plus" luxury feel.
> Reference real-world industry hacks (e.g., seasonal flower substitutions, off-peak timing).

### 3.4 Gratitude Assistant Prompt (The Wordsmith)
>
> **Prompt Template:**
> Draft a thank-you note for {{guest_name}} who gifted a {{gift_item}}.
> **Tone:** {{tone}} (Options: Informal, Formal, Humorous).
> **Requirement:** Mention the specific gift and how it fits the "{{theme_name}}" theme.
> **Output:** Provide the text in a "Digital Stationery" format with line breaks.

---

## 4. Image Generation Strategy (Gemini-2.5-Flash-Image / Imagen 3)

To maintain the "Glassmorphism" aesthetic, all image prompts are automatically wrapped with a **Visual Style Wrapper**.

**Prompt Wrapper:**
`[User Concept] + " rendered in a luxury glassmorphism style, deep charcoal background with glowing lavender and rose atmospheric orbs, soft bokeh, 8k resolution, photorealistic, architectural digest photography style, frosted glass textures."`

---

## 5. Subscription Logic (Passy Plus)

The Edge Functions check the `profiles.subscription_tier` before execution:

* **Free Tier:** Gemini-1.5-Flash (Low frequency), Watermarked images, No grounding.
* **Passy Plus ($9.99):** Access to `imagen-3` for unwatermarked high-res images, Google Search Grounding enabled, and "Advanced Analytics" (Budget Optimizer).

---

### 6. Implementation Standards for Developers

* **Error Handling:** If Gemini fails, the function must return a fallback "Standard Theme" JSON to prevent UI breakage.

* **Latency:** Use `stream: true` for the chat portion of the Theme Assistant to ensure the "Magic" feel of real-time typing, while the JSON payload is delivered at the end.
* **Token Management:** Truncate `chat_history` to the last 10 messages to keep latency low and costs manageable.

```

---
