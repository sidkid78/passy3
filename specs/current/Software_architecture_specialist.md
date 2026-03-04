### Step 2: Software Architecture Specialist

**Metadata:**
- subtask_id: arch_design
- title: System Architecture & Data Modeling
- expertise: Software Architecture
- complexity: medium
- output_format: Architecture Diagram & Technical Specification Document

**Content (6,492 characters):**

```

This document outlines the high-level system architecture and data modeling for **Passy**, the AI-driven baby shower planning ecosystem. As the Specialized Worker in Software Architecture, I have designed this system to be scalable, secure, and optimized for the intensive AI workloads and real-time collaboration requirements defined in the project brief.

---

# 1. High-Level System Architecture Diagram

The following diagram illustrates the flow of data between the client applications, the orchestration layer (Next.js), the backend-as-a-service (Supabase), and the AI intelligence layer (Google Gemini).

```mermaid
graph TD
    subgraph "Client Layer (Cross-Platform)"
        WA[Next.js Web App]
        MA[Mobile App - Capacitor Wrapper]
    end

    subgraph "Application Layer (Vercel/Next.js)"
        AR[App Router - Server Components]
        SA[Server Actions - Business Logic]
        API[Route Handlers - Webhooks/External]
    end

    subgraph "Service Layer (Supabase)"
        Auth[Supabase Auth - JWT/OAuth]
        DB[(PostgreSQL - RLS Enabled)]
        Storage[Supabase Storage - Assets/Moodboards]
        Realtime[Realtime Engine - Collaboration]
        Edge[Edge Functions - AI Orchestration]
    end

    subgraph "AI & External Intelligence"
        Gemini[Google Gemini API - 1.5/2.0 Flash]
        Imagen[Imagen 4.0 - Image Generation]
        Search[Google Search Grounding]
        Stripe[Stripe API - Payments]
    end

    %% Connections
    WA & MA <--> AR
    AR <--> SA
    SA <--> Auth
    SA <--> DB
    SA <--> Edge
    Edge <--> Gemini
    Edge <--> Imagen
    Gemini <--> Search
    SA <--> Realtime
    DB <--> Storage
    API <--> Stripe
```

---

# 2. Technical Specification Document

## 2.1 Core Technology Stack

* **Frontend Framework:** Next.js 14+ (App Router) for React Server Components (RSC) and optimized SEO/Performance.
* **Mobile Strategy:** **Capacitor (by Ionic)**. This is the recommended "wrapper" approach. It allows the Next.js codebase to be deployed as a native Android app for the Google Play Store while providing access to native device features (Push Notifications, Camera for Gallery) via a unified bridge.
* **Backend/Database:** Supabase (PostgreSQL) with Row Level Security (RLS).
* **AI Engine:** Google Generative AI SDK (Vertex AI) for Gemini 1.5/2.0 Flash and Imagen 4.0.
* **Styling:** Tailwind CSS with custom glassmorphism utilities.

## 2.2 Data Modeling (Schema Design)

The database is structured to support multi-user collaboration and complex event hierarchies.

### Entities & Relationships

1. **Profiles (`profiles`)**
    * `id`: uuid (references auth.users)
    * `full_name`: text
    * `avatar_url`: text
    * `subscription_tier`: enum ('free', 'plus')
2. **Events (`events`)**
    * `id`: uuid
    * `owner_id`: uuid (references profiles.id)
    * `name`: text
    * `date`: timestamp
    * `theme_state`: jsonb (stores current AI-generated theme parameters)
    * `budget_total`: numeric
3. **Collaborators (`collaborators`)**
    * `event_id`: uuid
    * `user_id`: uuid
    * `role`: enum ('owner', 'planner', 'viewer')
4. **Mood Boards (`mood_boards`)**
    * `id`: uuid
    * `event_id`: uuid
    * `category`: enum ('venue', 'table', 'invitation', 'cake', 'decor')
    * `image_url`: text (Supabase Storage link)
    * `prompt_used`: text
5. **Guests (`guests`)**
    * `id`: uuid
    * `event_id`: uuid
    * `name`: text
    * `rsvp_status`: enum ('confirmed', 'pending', 'declined')
    * `dietary_requirements`: text[]
6. **Budget Items (`budget_items`)**
    * `id`: uuid
    * `event_id`: uuid
    * `category`: text
    * `amount_planned`: numeric
    * `amount_spent`: numeric

## 2.3 AI Orchestration & Data Flow

To ensure security and performance, AI calls are handled via **Supabase Edge Functions** or **Next.js Server Actions**.

* **Theme Generation Flow:**
    1. User inputs prompt in Chat Interface.
    2. Next.js Server Action sends request to Supabase Edge Function (hiding Gemini API Keys).
    3. Edge Function calls Gemini 1.5 Flash for text/logic and Imagen 4.0 for visuals.
    4. Generated images are streamed to Supabase Storage.
    5. Public URLs are returned and saved to the `mood_boards` table.
    6. The UI updates via a real-time subscription or revalidation.
* **Search Grounding:**
  * When querying the Vendor Marketplace, the Gemini prompt includes the `google_search_retrieval` tool. This ensures the vendors returned exist in the real world with valid links.

## 2.4 Real-time Collaboration Logic

* **Supabase Realtime:** Used for the "Activity Feed" and "Guest Manager." When a Planner updates a guest's RSVP status, the change is broadcast via PostgreSQL Change Data Capture (CDC) to all connected clients (Web and Mobile), triggering the "Task Completion Celebration" UI components where applicable.
* **Permissions:** RLS policies ensure that a `Viewer` cannot execute `INSERT` or `UPDATE` commands on the `budget_items` or `guests` tables.

## 2.5 Mobile Conversion Approach (Capacitor)

To convert the Next.js app for the Google Play Store:

1. **Static Export:** Use `output: 'export'` in `next.config.js` for the mobile build.
2. **Capacitor Integration:** Initialize `@capacitor/core` and `@capacitor/android`.
3. **Bridge Configuration:** Map the `out` directory to the Capacitor `webDir`.
4. **Native Features:** Use Capacitor's `PushNotifications` API to alert users when the AI finishes generating a mood board or when a guest RSVPs.
5. **Deep Linking:** Configure Android Intent Filters to handle "Passy Invitation Links" directly within the app.

## 2.6 Security & Performance

* **Authentication:** Supabase Auth handles JWT-based sessions. Mobile users will remain logged in via persistent storage of the refresh token.
* **Edge Caching:** AI-generated suggestions for common themes (e.g., "Boho Forest") will be cached in a `global_suggestions` table to reduce API costs and latency.
* **Image Optimization:** Next.js `<Image />` component (for web) and specialized CDN transformations for mobile to ensure the high-fidelity glassmorphism assets don't cause lag on lower-end Android devices.

---
**Architect's Note:** This architecture ensures that the "Magic" of the AI is decoupled from the "Stability" of the database, allowing the Passy ecosystem to scale seamlessly from a single user to thousands of concurrent planning squads.

```

---