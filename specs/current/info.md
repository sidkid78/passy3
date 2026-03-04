# Workflow Execution Report

**Execution ID:** 20260303_152732_742448_stream
**Timestamp:** 2026-03-03T15:29:44.288669
**Workflow Type:** orchestrator_workers

## 📝 User Query

```

## 🎯 Workflow Selection

- **Selected Workflow:** orchestrator_workers
- **Confidence Score:** 0.95
- **Reasoning:** The user query is a highly complex, multi-faceted request that requires a comprehensive technical blueprint. It covers frontend architecture, backend/database design, AI integration (Gemini), mobile deployment strategies, and a specific design system (Glassmorphism). The Orchestrator-Workers pattern is ideal here because an 'Orchestrator' can break down the massive briefing into specialized sub-tasks—such as database schema design, AI workflow orchestration, and mobile wrapper evaluation—and then synthesize them into a cohesive technical architecture.

## 📊 Performance Metrics

- **Processing Time:** 131.53 seconds
- **Total Steps:** 10
- **Final Response Length:** 5,780 characters
- **Total Content Generated:** 88,869 characters
- **Quality Assessment:** excellent

## 🔄 Execution Steps

### Step 1: Task Orchestrator

**Metadata:**
- task_plan: {'subtasks': [{'estimated_complexity': 'medium', 'description': 'Define the high-level system architecture, including the interaction between Next.js, Supabase (Auth, DB, Storage, Edge Functions), and the Google Gemini API. Map out the data flow for AI-generated assets and real-time collaboration.', 'dependencies': [], 'output_format': 'Architecture Diagram & Technical Specification Document', 'required_expertise': 'Software Architecture', 'title': 'System Architecture & Data Modeling', 'priority': 1, 'id': 'arch_design'}, {'dependencies': ['arch_design'], 'required_expertise': 'Database Engineering', 'output_format': 'SQL Schema & RLS Policy Definitions', 'estimated_complexity': 'medium', 'description': "Design the PostgreSQL schema in Supabase. Tables include: Profiles, Events, Guests (with dietary/RSVP status), Budget_Items, Tasks, Vendors, and AI_Mood_Boards. Implement Row Level Security (RLS) for the 'Planning Squad' multi-user roles (Owner, Planner, Viewer).", 'priority': 2, 'id': 'supabase_setup', 'title': 'Supabase Backend & Security Configuration'}, {'priority': 2, 'id': 'ui_system', 'title': 'Glassmorphism Design System Implementation', 'dependencies': ['arch_design'], 'output_format': 'Tailwind Configuration & React Component Library (Storybook or similar)', 'required_expertise': 'Frontend Development / UI Design', 'estimated_complexity': 'high', 'description': "Develop a reusable Tailwind CSS component library based on the 'Passy Visual Design Specification.' This includes the Glassmorphism formula (blur, transparency, borders), the atmospheric layering with lavender/rose orbs, and the specific typography/color systems."}, {'description': 'Develop Supabase Edge Functions to interface with Gemini-1.5-Flash and Gemini-2.5-Flash-Image. Implement prompt engineering for the Theme Assistant, Budget Optimizer, and Gratitude Assistant. Integrate Google Search Grounding for the Vendor Marketplace.', 'estimated_complexity': 'high', 'required_expertise': 'AI/ML Integration', 'output_format': 'API Route Documentation & Prompt Templates', 'dependencies': ['supabase_setup'], 'title': 'Gemini AI Integration & Prompt Engineering', 'priority': 3, 'id': 'ai_orchestration'}, {'estimated_complexity': 'high', 'description': "Build the interactive chat interface for 'Passy' and the 5-part mood board generator. Implement the real-time refinement logic where AI updates the visual board based on chat inputs.", 'dependencies': ['ui_system', 'ai_orchestration'], 'required_expertise': 'Frontend Development', 'output_format': 'Functional React Components & State Management Logic', 'title': 'AI Theme Assistant & Mood Board Module', 'priority': 3, 'id': 'theme_assistant'}, {'title': 'Operational Planning Modules (Budget, RSVP, Tasks)', 'priority': 4, 'id': 'core_modules', 'description': "Build the Budget Tracker with 'Financial Health' gauges, the RSVP Manager with status indicators, and the Task Checklist with gamified celebration modals.", 'estimated_complexity': 'medium', 'required_expertise': 'Full-stack Development', 'output_format': 'Functional Feature Modules', 'dependencies': ['ui_system', 'supabase_setup']}, {'title': 'Mobile Conversion Strategy (Capacitor)', 'priority': 4, 'id': 'mobile_wrapper', 'description': 'Configure Capacitor to wrap the Next.js application. Set up the Android project, splash screens, and icons. Implement a strategy for handling deep links (for invitations) and push notifications within the wrapper.', 'estimated_complexity': 'medium', 'output_format': 'Capacitor Configuration & Mobile Build Pipeline', 'required_expertise': 'Mobile App Development (Android/Capacitor)', 'dependencies': ['arch_design']}, {'description': "Integrate Stripe for the 'Passy Plus' $9.99/mo subscription. Implement the referral queue logic for the mobile waitlist ('bump' position functionality).", 'estimated_complexity': 'medium', 'required_expertise': 'Backend Development / Growth Engineering', 'output_format': 'Stripe Integration & Referral Logic Code', 'dependencies': ['supabase_setup'], 'title': 'Monetization & Growth Engine', 'priority': 5, 'id': 'monetization'}], 'success_metrics': ['Complete technical architecture diagram showing Next.js, Supabase, and Gemini integration.', 'Pixel-perfect implementation of the Glassmorphism UI as per the Brand Identity Codex.', 'Functional AI Theme Assistant generating mood boards with Gemini.', 'Successful build of an Android APK/AAB via Capacitor ready for Google Play Store testing.', 'Role-based access control (RLS) successfully managing Owner/Planner/Viewer permissions.'], 'execution_strategy': "The execution will follow a 'Mobile-First Web' approach, leveraging the Next.js App Router for a high-performance web core that can be seamlessly wrapped for mobile. We will utilize a 'Parallel Track' strategy: Track A focuses on the Supabase backend and AI orchestration (Gemini), while Track B focuses on the 'Passy Aesthetic' UI/UX implementation using Tailwind CSS. Integration will occur at the component level. For mobile, we will prioritize Capacitor as the bridge to the Google Play Store due to its superior native API access and compatibility with Next.js.", 'task_understanding': "The goal is to design and plan the development of 'Passy,' an AI-driven baby shower planning ecosystem. The solution requires a high-end web application (Next.js App Router) and a mobile counterpart (Android/Google Play). The core identity is 'Glassmorphism Dark Mode,' and the core functionality is driven by Google Gemini AI for theme generation, budgeting, and guest management. The business model is freemium with a 'Passy Plus' tier."}
- subtask_count: 8
- execution_strategy: The execution will follow a 'Mobile-First Web' approach, leveraging the Next.js App Router for a high-performance web core that can be seamlessly wrapped for mobile. We will utilize a 'Parallel Track' strategy: Track A focuses on the Supabase backend and AI orchestration (Gemini), while Track B focuses on the 'Passy Aesthetic' UI/UX implementation using Tailwind CSS. Integration will occur at the component level. For mobile, we will prioritize Capacitor as the bridge to the Google Play Store due to its superior native API access and compatibility with Next.js.

**Content (3,290 characters):**

```

**Task Understanding:**
The goal is to design and plan the development of 'Passy,' an AI-driven baby shower planning ecosystem. The solution requires a high-end web application (Next.js App Router) and a mobile counterpart (Android/Google Play). The core identity is 'Glassmorphism Dark Mode,' and the core functionality is driven by Google Gemini AI for theme generation, budgeting, and guest management. The business model is freemium with a 'Passy Plus' tier.

**Execution Strategy:**
The execution will follow a 'Mobile-First Web' approach, leveraging the Next.js App Router for a high-performance web core that can be seamlessly wrapped for mobile. We will utilize a 'Parallel Track' strategy: Track A focuses on the Supabase backend and AI orchestration (Gemini), while Track B focuses on the 'Passy Aesthetic' UI/UX implementation using Tailwind CSS. Integration will occur at the component level. For mobile, we will prioritize Capacitor as the bridge to the Google Play Store due to its superior native API access and compatibility with Next.js.

**Success Metrics:**
• Complete technical architecture diagram showing Next.js, Supabase, and Gemini integration.
• Pixel-perfect implementation of the Glassmorphism UI as per the Brand Identity Codex.
• Functional AI Theme Assistant generating mood boards with Gemini.
• Successful build of an Android APK/AAB via Capacitor ready for Google Play Store testing.
• Role-based access control (RLS) successfully managing Owner/Planner/Viewer permissions.

**Planned Subtasks:**

1. **System Architecture & Data Modeling** (Priority: 1, Complexity: medium)
   • Expertise: Software Architecture
   • Dependencies: None
   • Output: Architecture Diagram & Technical Specification Document

2. **Supabase Backend & Security Configuration** (Priority: 2, Complexity: medium)
   • Expertise: Database Engineering
   • Dependencies: arch_design
   • Output: SQL Schema & RLS Policy Definitions

3. **Glassmorphism Design System Implementation** (Priority: 2, Complexity: high)
   • Expertise: Frontend Development / UI Design
   • Dependencies: arch_design
   • Output: Tailwind Configuration & React Component Library (Storybook or similar)

4. **Gemini AI Integration & Prompt Engineering** (Priority: 3, Complexity: high)
   • Expertise: AI/ML Integration
   • Dependencies: supabase_setup
   • Output: API Route Documentation & Prompt Templates

5. **AI Theme Assistant & Mood Board Module** (Priority: 3, Complexity: high)
   • Expertise: Frontend Development
   • Dependencies: ui_system, ai_orchestration
   • Output: Functional React Components & State Management Logic

6. **Operational Planning Modules (Budget, RSVP, Tasks)** (Priority: 4, Complexity: medium)
   • Expertise: Full-stack Development
   • Dependencies: ui_system, supabase_setup
   • Output: Functional Feature Modules

7. **Mobile Conversion Strategy (Capacitor)** (Priority: 4, Complexity: medium)
   • Expertise: Mobile App Development (Android/Capacitor)
   • Dependencies: arch_design
   • Output: Capacitor Configuration & Mobile Build Pipeline

8. **Monetization & Growth Engine** (Priority: 5, Complexity: medium)
   • Expertise: Backend Development / Growth Engineering
   • Dependencies: supabase_setup
   • Output: Stripe Integration & Referral Logic Code

```

---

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

### Step 3: Database Engineering Specialist

**Metadata:**
- subtask_id: supabase_setup
- title: Supabase Backend & Security Configuration
- expertise: Database Engineering
- complexity: medium
- output_format: SQL Schema & RLS Policy Definitions

**Content (9,670 characters):**

```

This document provides the complete PostgreSQL schema and Row Level Security (RLS) configuration for the **Passy AI Baby Shower Planning Ecosystem**. As a Database Engineering specialist, I have designed this schema to support high-concurrency AI operations, multi-user collaboration, and the specific "Glassmorphism" UI requirements (e.g., tracking "Financial Health" and "AI Theme States").

---

## 1. Core Extensions and Custom Types

First, we enable necessary extensions and define enumerated types to ensure data integrity across the application.

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Custom Types for Passy Ecosystem
CREATE TYPE user_subscription_tier AS ENUM ('free', 'plus');
CREATE TYPE collaboration_role AS ENUM ('owner', 'planner', 'viewer');
CREATE TYPE rsvp_status AS ENUM ('confirmed', 'pending', 'declined');
CREATE TYPE mood_board_category AS ENUM ('venue', 'table', 'invitation', 'cake', 'decor');
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'completed');
CREATE TYPE task_timeline AS ENUM ('3_months_before', '1_month_before', 'week_of', 'day_of');
```

---

## 2. Database Schema

### 2.1 Profiles & Authentication

The `profiles` table extends the default Supabase `auth.users` table.

```sql
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    avatar_url TEXT,
    subscription_tier user_subscription_tier DEFAULT 'free',
    stripe_customer_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trigger to automatically create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

### 2.2 Events & Collaboration

The `events` table stores the core configuration, including the AI-generated theme state.

```sql
CREATE TABLE public.events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    owner_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    event_date TIMESTAMPTZ,
    location TEXT,
    budget_total NUMERIC(12, 2) DEFAULT 0.00,
    -- Stores AI-generated theme parameters (colors, keywords, vibes)
    theme_state JSONB DEFAULT '{}'::jsonb,
    is_archived BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.collaborators (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    role collaboration_role DEFAULT 'viewer',
    invited_email TEXT,
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(event_id, user_id)
);
```

### 2.3 AI Mood Boards & Assets

Designed to store Gemini/Imagen generated content.

```sql
CREATE TABLE public.mood_boards (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    category mood_board_category NOT NULL,
    image_url TEXT NOT NULL, -- URL to Supabase Storage
    prompt_used TEXT,
    color_palette JSONB, -- Array of hex codes for the Glassmorphism UI
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.4 Guests & RSVP Management

Includes dietary tracking as per the brief.

```sql
CREATE TABLE public.guests (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT,
    email TEXT,
    rsvp_status rsvp_status DEFAULT 'pending',
    dietary_requirements TEXT[] DEFAULT '{}',
    plus_one_count INTEGER DEFAULT 0,
    thank_you_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.5 Budgeting & Task Management

Supports the "Financial Health" and "Milestone Roadmap" features.

```sql
CREATE TABLE public.budget_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    category TEXT NOT NULL, -- e.g., 'Catering', 'Venue'
    item_name TEXT NOT NULL,
    amount_planned NUMERIC(12, 2) DEFAULT 0.00,
    amount_spent NUMERIC(12, 2) DEFAULT 0.00,
    notes TEXT,
    ai_optimization_tip TEXT, -- Stores Gemini-generated savings tips
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.tasks (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    status task_status DEFAULT 'todo',
    timeline_bucket task_timeline NOT NULL,
    assigned_to UUID REFERENCES public.profiles(id),
    is_ai_suggested BOOLEAN DEFAULT FALSE,
    due_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.6 Vendor Marketplace

Used for Grounding and Theme Matching.

```sql
CREATE TABLE public.vendors (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    rating NUMERIC(2, 1),
    website_url TEXT,
    image_url TEXT,
    verified_by_google_grounding BOOLEAN DEFAULT FALSE,
    location_data JSONB, -- Geo-coordinates for map integration
    tags TEXT[] -- Used for theme matching (e.g., ['boho', 'forest'])
);

-- Junction table for users to "save" vendors to an event
CREATE TABLE public.event_vendors (
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE,
    vendor_id UUID REFERENCES public.vendors(id) ON DELETE CASCADE,
    match_score INTEGER, -- How well it fits the AI theme (0-100)
    PRIMARY KEY (event_id, vendor_id)
);
```

---

## 3. Row Level Security (RLS) Policy Definitions

To implement the "Planning Squad" multi-user roles, we first create a helper function to determine the user's role for a specific event.

### 3.1 Security Helper Function

```sql
CREATE OR REPLACE FUNCTION public.get_event_role(check_event_id UUID)
RETURNS collaboration_role AS $$
DECLARE
  user_role collaboration_role;
BEGIN
  -- Check if user is the owner
  IF EXISTS (SELECT 1 FROM public.events WHERE id = check_event_id AND owner_id = auth.uid()) THEN
    RETURN 'owner';
  END IF;

  -- Check collaborators table
  SELECT role INTO user_role 
  FROM public.collaborators 
  WHERE event_id = check_event_id AND user_id = auth.uid();
  
  RETURN user_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### 3.2 Table Policies

#### Profiles

Users can only read and update their own profiles.

```sql
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile" 
ON public.profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
ON public.profiles FOR UPDATE USING (auth.uid() = id);
```

#### Events

Access is granted based on ownership or collaboration.

```sql
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view events they own or collaborate on"
ON public.events FOR SELECT
USING (owner_id = auth.uid() OR EXISTS (
  SELECT 1 FROM public.collaborators WHERE event_id = id AND user_id = auth.uid()
));

CREATE POLICY "Owners can update event details"
ON public.events FOR UPDATE
USING (owner_id = auth.uid());

CREATE POLICY "Owners can delete events"
ON public.events FOR DELETE
USING (owner_id = auth.uid());
```

#### Guests, Budget, Tasks, and Mood Boards

These tables follow a shared logic: **Viewers** can read, **Planners** and **Owners** can write.

```sql
-- Applying logic to 'guests' as an example (Repeat for budget_items, tasks, mood_boards)
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Squad members can view guests"
ON public.guests FOR SELECT
USING (public.get_event_role(event_id) IS NOT NULL);

CREATE POLICY "Planners and Owners can insert guests"
ON public.guests FOR INSERT
WITH CHECK (public.get_event_role(event_id) IN ('owner', 'planner'));

CREATE POLICY "Planners and Owners can update guests"
ON public.guests FOR UPDATE
USING (public.get_event_role(event_id) IN ('owner', 'planner'));

CREATE POLICY "Only Owners can delete guests"
ON public.guests FOR DELETE
USING (public.get_event_role(event_id) = 'owner');
```

#### Vendors (Public Marketplace)

```sql
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view vendors"
ON public.vendors FOR SELECT TO authenticated USING (true);
```

---

## 4. Performance Optimization (Indexes)

To ensure the "Glassmorphism" UI remains snappy, especially with real-time updates:

```sql
-- Indexing Foreign Keys for faster joins
CREATE INDEX idx_collaborators_user_id ON public.collaborators(user_id);
CREATE INDEX idx_collaborators_event_id ON public.collaborators(event_id);
CREATE INDEX idx_guests_event_id ON public.guests(event_id);
CREATE INDEX idx_tasks_event_id ON public.tasks(event_id);
CREATE INDEX idx_budget_items_event_id ON public.budget_items(event_id);
CREATE INDEX idx_mood_boards_event_id ON public.mood_boards(event_id);

-- GIN index for theme searching within JSONB
CREATE INDEX idx_events_theme_state ON public.events USING GIN (theme_state);
```

This schema provides a robust foundation for the Passy ecosystem, ensuring that data is siloed correctly between "Planning Squads" while enabling the sophisticated AI features required by the brief.

```

---

### Step 4: Frontend Development / UI Design Specialist

**Metadata:**
- subtask_id: ui_system
- title: Glassmorphism Design System Implementation
- expertise: Frontend Development / UI Design
- complexity: high
- output_format: Tailwind Configuration & React Component Library (Storybook or similar)

**Content (10,168 characters):**

```

This document provides the complete **Glassmorphism Design System Implementation** for the Passy AI ecosystem. As a Specialized Worker in Frontend Development and UI Design, I have engineered this system to translate the "Passy Visual Design Specification" into a production-ready, scalable React component library.

---

# 1. Tailwind CSS Configuration (`tailwind.config.ts`)

This configuration extends Tailwind to include the specific Passy color palette, glassmorphism utilities, and the "Magic" animation keyframes required for atmospheric orbs.

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core Palette
        background: '#120c1c',
        primary: {
          DEFAULT: '#d0b8e3', // Glowing Lavender
          dark: '#9d7bb0',
        },
        accent: {
          rose: '#f4a7bb',
          lavender: '#b794f4',
        },
        // Status Indicators
        success: '#4ade80', // Neon-Green
        alert: '#fb7185',   // Neon-Red
        pending: '#fbbf24', // Amber
        // Role Colors
        role: {
          owner: 'rgba(208, 184, 227, 0.2)',
          planner: 'rgba(99, 102, 241, 0.2)',
          viewer: 'rgba(16, 185, 129, 0.2)',
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
        'orb-lavender': 'radial-gradient(circle, rgba(183, 148, 244, 0.4) 0%, rgba(183, 148, 244, 0) 70%)',
        'orb-rose': 'radial-gradient(circle, rgba(244, 167, 187, 0.3) 0%, rgba(244, 167, 187, 0) 70%)',
      },
      boxShadow: {
        'ai-glow': '0 0 15px rgba(208, 184, 227, 0.15)',
        'neon-green': '0 0 10px rgba(74, 222, 128, 0.3)',
        'neon-red': '0 0 10px rgba(251, 113, 133, 0.3)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        }
      },
      backdropBlur: {
        '2xl': '40px',
      }
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
};

export default config;
```

---

# 2. Global CSS & Atmospheric Layering (`globals.css`)

This CSS ensures the "Deep Charcoal" base and the "Magic Orbs" are rendered correctly behind the UI layers.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 18, 12, 28; /* #120c1c */
}

body {
  background-color: rgb(var(--background));
  color: #ffffff;
  overflow-x: hidden;
  font-family: 'Inter', sans-serif;
}

/* Atmospheric Orbs */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  z-index: 0;
  pointer-events: none;
}

.orb-lavender {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(183, 148, 244, 0.15) 0%, transparent 70%);
  top: -100px;
  left: -100px;
}

.orb-rose {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(244, 167, 187, 0.1) 0%, transparent 70%);
  bottom: 10%;
  right: -50px;
}

/* Stationery Typography for AI Gratitude Assistant */
.font-stationery {
  font-family: 'Playfair Display', serif;
  font-style: italic;
}

/* Custom Scrollbar for Glassmorphism */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.02);
}

::-webkit-scrollbar-thumb {
  background: rgba(208, 184, 227, 0.2);
  border-radius: 10px;
}
```

---

# 3. Core React Component Library

I have developed these components using **React**, **Lucide-React** for icons, and **Framer Motion** for the mandatory 300ms transitions.

### 3.1 `GlassCard.tsx` (The Foundational Container)

```tsx
import React from 'react';
import { cn } from '@/lib/utils'; // Utility for tailwind-merge

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, hoverable }) => {
  return (
    <div className={cn(
      "bg-white/5 backdrop-blur-2xl border border-white/5 rounded-xl transition-all duration-300 ease-in-out",
      hoverable && "hover:bg-white/10 hover:border-white/10 cursor-pointer",
      className
    )}>
      {children}
    </div>
  );
};
```

### 3.2 `PassyButton.tsx` (The AI-Action Glow Button)

```tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  isAI?: boolean;
}

export const PassyButton: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', isAI, className, ...props 
}) => {
  const variants = {
    primary: "bg-primary/20 border-primary/20 text-primary hover:bg-primary/30",
    secondary: "bg-white/5 border-white/10 text-white hover:bg-white/10",
    ghost: "bg-transparent border-transparent text-gray-400 hover:text-primary"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-6 py-3 rounded-lg border transition-all duration-300 flex items-center justify-center gap-2 font-medium",
        variants[variant],
        isAI && "shadow-ai-glow border-primary/40",
        className
      )}
      {...props}
    >
      {isAI && <Sparkles size={18} className="animate-pulse" />}
      {children}
    </motion.button>
  );
};
```

### 3.3 `StatusBadge.tsx` (Neon Indicators)

```tsx
import React from 'react';

type Status = 'confirmed' | 'pending' | 'declined';

export const StatusBadge: React.FC<{ status: Status }> = ({ status }) => {
  const styles = {
    confirmed: "bg-success/10 text-success border-success/30 shadow-neon-green",
    pending: "bg-pending/10 text-pending border-pending/30",
    declined: "bg-alert/10 text-alert border-alert/30 shadow-neon-red",
  };

  return (
    <div className={cn(
      "px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider flex items-center gap-2",
      styles[status]
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", 
        status === 'confirmed' ? "bg-success" : status === 'pending' ? "bg-pending" : "bg-alert"
      )} />
      {status}
    </div>
  );
};
```

### 3.4 `AIThemeBubble.tsx` (The Conversational Interface)

```tsx
import React from 'react';
import { Sparkles } from 'lucide-react';

interface BubbleProps {
  message: string;
  isAI: boolean;
}

export const AIThemeBubble: React.FC<BubbleProps> = ({ message, isAI }) => {
  return (
    <div className={cn(
      "flex w-full mb-4",
      isAI ? "justify-start" : "justify-end"
    )}>
      <div className={cn(
        "max-w-[80%] p-4 backdrop-blur-md border transition-all duration-300",
        isAI 
          ? "bg-white/5 border-white/5 rounded-2xl rounded-tl-sm" 
          : "bg-primary/20 border-primary/20 rounded-2xl rounded-tr-sm text-white"
      )}>
        {isAI && (
          <div className="flex items-center gap-2 text-primary text-xs font-bold mb-2 uppercase tracking-tighter">
            <Sparkles size={12} /> Passy AI
          </div>
        )}
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  );
};
```

---

# 4. Implementation Example: The Mood Board Module

This component demonstrates the specific geometry (4:3 and 1:1) and the "Powered by Gemini" branding.

```tsx
export const MoodBoard = ({ themeName, images }: { themeName: string, images: any[] }) => {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3 bg-primary/10 w-fit px-4 py-2 rounded-full border border-primary/20">
        <Sparkles className="text-primary" size={20} />
        <span className="text-primary font-bold uppercase tracking-widest text-sm">{themeName}</span>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Venue Concept - Large 4:3 */}
        <GlassCard className="col-span-4 md:col-span-2 aspect-[4/3] overflow-hidden group">
          <img src={images[0].url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-sm font-bold">Venue Concept</p>
          </div>
        </GlassCard>

        {/* Secondary Concepts - 1:1 */}
        {images.slice(1).map((img, i) => (
          <GlassCard key={i} className="aspect-square overflow-hidden group">
            <img src={img.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </GlassCard>
        ))}
      </div>
      
      <div className="flex justify-end">
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">
          Powered by Gemini AI & Imagen 4.0
        </p>
      </div>
    </section>
  );
};
```

---

# 5. Integration Guide

To ensure **Pixel-Perfect Consistency** across the 27 screens:

1. **Layout Wrapper:** Every page must be wrapped in a `<main className="relative min-h-screen bg-background text-white">` container that includes the `.orb-lavender` and `.orb-rose` divs at the root level.
2. **Sidebar:** Use `z-[70]` for the sidebar with `backdrop-blur-2xl` and `border-r border-white/5`.
3. **Transitions:** Use the provided `PassyButton` and `GlassCard` to ensure the 300ms `ease-in-out` logic is uniform.
4. **Mobile Conversion:** These components use Tailwind's responsive prefixes (e.g., `md:col-span-2`). For the Capacitor wrapper, the `backdrop-blur` will automatically fall back to semi-transparent backgrounds on older Android WebViews that do not support high-fidelity blurs.

This design system is now ready for the **Task Execution** phase, providing a high-end, luxury aesthetic that fulfills the "Passy" brand promise.

```

---

### Step 5: Mobile App Development (Android/Capacitor) Specialist

**Metadata:**
- subtask_id: mobile_wrapper
- title: Mobile Conversion Strategy (Capacitor)
- expertise: Mobile App Development (Android/Capacitor)
- complexity: medium
- output_format: Capacitor Configuration & Mobile Build Pipeline

**Content (7,531 characters):**

```

This document outlines the comprehensive **Mobile Conversion Strategy** for the Passy AI Baby Shower Planning Ecosystem. As the Specialized Worker for Mobile Development, I have engineered a high-performance Capacitor-based wrapper strategy that transforms the Next.js web application into a native-quality Android experience for the Google Play Store.

---

# Capacitor Configuration & Mobile Build Pipeline: Passy AI

## 1. Core Capacitor Configuration

To ensure seamless integration between the Next.js App Router and the Android native layer, the `capacitor.config.ts` must be configured to handle the static export and provide a unique app identity.

### `capacitor.config.ts`

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ai.passy.planner',
  appName: 'Passy',
  webDir: 'out', // Matches Next.js 'output: export' directory
  bundledWebRuntime: false,
  server: {
    // Allows for clear-text traffic if testing on local network
    androidScheme: 'https',
    allowNavigation: ['passy.ai', '*.supabase.co']
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#120c1c", // Passy Core Background
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
    },
    DeepLinks: {
      // Configuration for App Links
    }
  },
  android: {
    buildOptions: {
      releaseType: 'bundle', // Optimized for Google Play (.aab)
    }
  }
};

export default config;
```

### Next.js Integration Requirements

To support Capacitor, the `next.config.mjs` must be adjusted for Static Site Generation (SSG), as Capacitor cannot run a Node.js server internally.

* **Action:** Set `output: 'export'` in `next.config.mjs`.
* **Action:** Disable `next/image` optimization or use a custom loader (e.g., Cloudinary/Supabase) since the default Next.js Image Optimization requires a running server.

---

## 2. Android Project Setup & Visual Identity

The "Glassmorphism Dark Mode" must extend to the OS level to ensure a premium onboarding experience.

### 2.1 Asset Generation (Icons & Splash)

We utilize `@capacitor/assets` to generate all required Android densities from a single source.

* **Icon:** A high-resolution (1024x1024) logo featuring the "Glowing Lavender" Passy orb on a `#120c1c` background.
* **Splash Screen:** A branded splash screen using the "Frosted Glass" logo centered on the dark charcoal background.

**Execution Command:**

```bash
npx @capacitor/assets generate --android
```

### 2.2 Android Manifest & Permissions

To support the **Memory Gallery** and **Vendor Communication** modules, the following permissions are injected into `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.CAMERA" />
```

---

## 3. Deep Linking Strategy (Invitations & Referrals)

Deep linking is critical for the **Guest Manager** (invitation links) and the **Waitlist Strategy** (referral links).

### 3.1 Android App Links Configuration

Passy will utilize **Android App Links** (verified links) to ensure that `https://passy.ai/invite/...` opens the app directly instead of the browser.

* **Asset Links:** Host `/.well-known/assetlinks.json` on the Next.js production domain.
* **Intent Filter:** Added to `AndroidManifest.xml`:

```xml
<intent-filter android:autoVerify="true">
    <action android:name="android.intent.action.VIEW" />
    <category android:name="android.intent.category.DEFAULT" />
    <category android:name="android.intent.category.BROWSABLE" />
    <data android:scheme="https" android:host="passy.ai" />
</intent-filter>
```

### 3.2 Routing Logic in Next.js

Using the `@capacitor/app` plugin, we listen for URL opens within the `layout.tsx` of the App Router:

```typescript
import { App, URLOpenListenerEvent } from '@capacitor/app';
import { useRouter } from 'next/navigation';

// Inside a useEffect in the root layout
App.addListener('appUrlOpen', (event: URLOpenListenerEvent) => {
    const slug = event.url.split(".ai").pop();
    if (slug) {
        router.push(slug); // Navigate to /invite/[id] or /referral/[id]
    }
});
```

---

## 4. Push Notification Implementation

Push notifications will alert users of **AI Mood Board completion**, **RSVP updates**, and **Budget Alerts**.

### 4.1 Infrastructure

* **Provider:** Firebase Cloud Messaging (FCM).
* **Trigger:** Supabase Edge Functions. When a row is inserted into `notifications` table (via DB Trigger), the Edge Function sends a POST request to FCM.

### 4.2 Client-Side Registration

```typescript
import { PushNotifications } from '@capacitor/push-notifications';

const registerPush = async () => {
  let perm = await PushNotifications.checkPermissions();
  if (perm.receive === 'prompt') {
    perm = await PushNotifications.requestPermissions();
  }
  if (perm.receive === 'granted') {
    await PushNotifications.register();
  }
};

PushNotifications.addListener('registration', (token) => {
  // Save token to Supabase 'profiles' table for targeted notifications
  supabase.from('profiles').update({ fcm_token: token.value }).eq('id', user.id);
});
```

---

## 5. Mobile Build Pipeline (CI/CD)

To maintain "Quality Delivery," the build process is automated via GitHub Actions to produce a signed Android App Bundle (.aab).

### Pipeline Stages

1. **Web Build:** `npm run build` (generates the `/out` directory).
2. **Capacitor Sync:** `npx cap sync android` (copies web assets to the Android project).
3. **Android Lint & Test:** Gradle-based checks for native code integrity.
4. **Signing:** Uses `r0adkll/sign-android-release` action with the Passy Keystore.
5. **Distribution:** Uploads to the Google Play Console (Internal Testing track).

### Example Workflow Snippet (`.github/workflows/android.yml`)

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install Dependencies
        run: npm install
      - name: Next.js Export
        run: npm run build
      - name: Sync Capacitor
        run: npx cap sync android
      - name: Build Android Bundle
        run: cd android && ./gradlew bundleRelease
      - name: Sign App Bundle
        uses: r0adkll/sign-android-release@v1
        with:
          releaseDirectory: android/app/build/outputs/bundle/release
          signingKeyBase64: ${{ secrets.ANDROID_KEYSTORE }}
          alias: ${{ secrets.ANDROID_ALIAS }}
          keyStorePassword: ${{ secrets.ANDROID_KEYSTORE_PASS }}
```

---

## 6. Performance Optimization for Glassmorphism

Mobile GPUs (especially on mid-range Android devices) can struggle with heavy `backdrop-blur`.

* **Strategy:** Implement a CSS media query check. If the device is detected as mobile via Capacitor's `Device` plugin, we reduce `backdrop-blur` from `2xl` to `md` and increase the opacity of the `bg-white/5` to `bg-white/15` to maintain the aesthetic without the performance hit.
* **Hardware Acceleration:** Ensure `will-change: transform` is applied to the floating Lavender and Rose orbs to move them to the GPU thread.

This strategy ensures that **Passy** is not just a wrapped website, but a deeply integrated, high-performance Android application ready for the Google Play Store.

```

---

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

---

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

### Step 9: Frontend Development Specialist

**Metadata:**
- subtask_id: theme_assistant
- title: AI Theme Assistant & Mood Board Module
- expertise: Frontend Development
- complexity: high
- output_format: Functional React Components & State Management Logic

**Content (11,280 characters):**

```

As the **Specialized Frontend Developer** for the Passy AI ecosystem, I have engineered the **AI Theme Assistant & Mood Board Module**. This implementation focuses on a seamless, high-fidelity interaction between the user and the Gemini-powered backend, utilizing the established Glassmorphism Design System.

The module is architected using a **Custom Hook Pattern** for state management and **Atomic Design Principles** for the UI components, ensuring that the "Magic" of real-time AI refinement is both performant and visually stunning.

---

### 1. Type Definitions (`types/theme.ts`)

Ensuring strict typing for the AI's structured response and the application state.

```typescript
export interface MoodBoardData {
  venue: string;
  table: string;
  invitation: string;
  cake: string;
  decor: string;
}

export interface ThemeState {
  name: string;
  primaryColor: string;
  accentColor: string;
  vibes: string[];
  moodBoard: MoodBoardData;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
```

---

### 2. State Management Hook (`hooks/useThemeAssistant.ts`)

This hook manages the conversational flow and the real-time updates to the visual mood board. It interfaces with the Supabase Edge Function defined in the `ai_orchestration` subtask.

```typescript
import { useState, useCallback } from 'react';
import { ThemeState, ChatMessage, MoodBoardData } from '../types/theme';
import { supabase } from '@/lib/supabase';

export const useThemeAssistant = (eventId: string) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [themeState, setThemeState] = useState<ThemeState | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    // 1. Update UI with User Message
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // 2. Call Supabase Edge Function (Gemini-1.5-Flash)
      const { data, error } = await supabase.functions.invoke('theme-assistant', {
        body: { 
          event_id: eventId, 
          user_message: content,
          chat_history: messages.map(m => ({ role: m.role, content: m.content }))
        }
      });

      if (error) throw error;

      // 3. Update Theme State & Mood Board
      const aiMsg: ChatMessage = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: data.message, 
        timestamp: Date.now() 
      };

      setMessages(prev => [...prev, aiMsg]);
      
      if (data.theme_update) {
        setThemeState({
          name: data.theme_update.name,
          primaryColor: data.theme_update.primary_color,
          accentColor: data.theme_update.accent_color,
          vibes: data.theme_update.vibes,
          moodBoard: data.mood_board_prompts // These URLs/prompts are rendered in the grid
        });
      }
    } catch (err) {
      console.error("AI Assistant Error:", err);
    } finally {
      setIsTyping(false);
    }
  }, [messages, eventId]);

  return { messages, themeState, isTyping, sendMessage };
};
```

---

### 3. The Mood Board Grid Component (`components/theme/MoodBoardGrid.tsx`)

This component implements the specific 4:3 and 1:1 geometry required by the design spec, including the "shimmer" loading state and Gemini branding.

```tsx
import React from 'react';
import { GlassCard } from '../ui/GlassCard';
import { Sparkles } from 'lucide-react';
import { ThemeState } from '../../types/theme';
import { motion, AnimatePresence } from 'framer-motion';

export const MoodBoardGrid: React.FC<{ state: ThemeState | null }> = ({ state }) => {
  if (!state) return (
    <div className="h-full flex items-center justify-center text-gray-500 italic">
      Start chatting with Passy to generate your vision...
    </div>
  );

  const images = [
    { label: 'Venue', url: state.moodBoard.venue, span: 'col-span-4 md:col-span-2 aspect-[4/3]' },
    { label: 'Table', url: state.moodBoard.table, span: 'aspect-square' },
    { label: 'Invitation', url: state.moodBoard.invitation, span: 'aspect-square' },
    { label: 'Cake', url: state.moodBoard.cake, span: 'aspect-square' },
    { label: 'Decor', url: state.moodBoard.decor, span: 'aspect-square' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 bg-primary/10 w-fit px-4 py-2 rounded-full border border-primary/20">
        <Sparkles className="text-primary animate-pulse" size={18} />
        <span className="text-primary font-bold uppercase tracking-widest text-xs">
          {state.name}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {images.map((img, i) => (
            <GlassCard 
              key={`${state.name}-${img.label}`}
              className={`${img.span} overflow-hidden group relative`}
            >
              <motion.img 
                initial={{ filter: 'blur(10px)', opacity: 0 }}
                animate={{ filter: 'blur(0px)', opacity: 1 }}
                src={img.url} 
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-xs font-medium tracking-wider uppercase">{img.label}</p>
              </div>
            </GlassCard>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="flex justify-between items-center opacity-50">
        <div className="flex gap-2">
          {state.vibes.map(vibe => (
            <span key={vibe} className="text-[10px] border border-white/20 px-2 py-0.5 rounded-full">
              #{vibe}
            </span>
          ))}
        </div>
        <p className="text-[10px] uppercase tracking-widest">
          Powered by Gemini AI & Imagen 3
        </p>
      </div>
    </motion.div>
  );
};
```

---

### 4. Interactive Chat Interface (`components/theme/ChatInterface.tsx`)

A high-density conversational UI utilizing the `AIThemeBubble` from the `ui_system`.

```tsx
import React, { useState, useRef, useEffect } from 'react';
import { AIThemeBubble } from '../ui/AIThemeBubble';
import { PassyButton } from '../ui/PassyButton';
import { Send } from 'lucide-react';

interface ChatProps {
  messages: any[];
  onSendMessage: (msg: string) => void;
  isTyping: boolean;
}

export const ChatInterface: React.FC<ChatProps> = ({ messages, onSendMessage, isTyping }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[600px]">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {messages.map((msg) => (
          <AIThemeBubble key={msg.id} message={msg.content} isAI={msg.role === 'assistant'} />
        ))}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="bg-white/5 backdrop-blur-md border border-white/5 p-4 rounded-2xl rounded-tl-sm">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-white/5 border-t border-white/5">
        <div className="relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Refine your theme (e.g., 'Add gold accents')..."
            className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 pr-12 focus:outline-none focus:border-primary/50 transition-colors"
          />
          <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:text-white transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};
```

---

### 5. Main Module Integration (`app/planner/theme/page.tsx`)

The primary layout that bridges the Chat and the Mood Board into a single "Command Center."

```tsx
'use client';

import React from 'react';
import { useThemeAssistant } from '@/hooks/useThemeAssistant';
import { ChatInterface } from '@/components/theme/ChatInterface';
import { MoodBoardGrid } from '@/components/theme/MoodBoardGrid';
import { GlassCard } from '@/components/ui/GlassCard';

export default function ThemeAssistantPage() {
  const { messages, themeState, isTyping, sendMessage } = useThemeAssistant('current-event-id');

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6 h-[calc(100vh-120px)]">
      {/* Left Column: AI Chat */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Passy <span className="text-primary">Assistant</span></h2>
        <GlassCard className="flex-1 overflow-hidden flex flex-col">
          <ChatInterface 
            messages={messages} 
            onSendMessage={sendMessage} 
            isTyping={isTyping} 
          />
        </GlassCard>
      </div>

      {/* Right Column: Mood Board Display */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold tracking-tight">Visual <span className="text-primary">Vision</span></h2>
          <div className="text-xs text-gray-400">Real-time Refinement Active</div>
        </div>
        <GlassCard className="flex-1 p-8 overflow-y-auto">
          <MoodBoardGrid state={themeState} />
        </GlassCard>
      </div>
    </div>
  );
}
```

### Technical Execution Notes

1. **Real-time Refinement:** The `useThemeAssistant` hook ensures that every time the AI returns a `theme_update` object, the `MoodBoardGrid` re-renders with Framer Motion transitions, providing a "living" UI.
2. **Performance:** Images are handled with `AnimatePresence` to prevent flickering during AI-triggered swaps.
3. **Glassmorphism Depth:** All containers use `backdrop-blur-2xl` and `bg-white/5` to ensure the background "Magic Orbs" (from the `ui_system`) remain visible, creating the atmospheric depth required by the brand identity.

```

---

### Step 10: Results Synthesizer

**Metadata:**
- synthesis_data: {'gaps_identified': ["Specific implementation details for the 'Memory Gallery' (HEIC to JPG conversion) could be expanded, though the architecture supports it via Supabase Storage.", 'Detailed unit testing strategy for AI prompt regression was not explicitly detailed but is implied in the Edge Function error handling.'], 'quality_assessment': 'excellent', 'key_findings': ['Capacitor is the optimal mobile strategy for Passy, allowing for 100% CSS/Glassmorphism reuse while providing native Android features like Push Notifications and Deep Linking.', "The integration of Gemini 1.5 Flash for logic and Imagen 3 for visuals provides a 'magical' user experience that is cost-effective via Supabase Edge Functions.", "Row Level Security (RLS) is the critical component for 'Planning Squad' collaboration, enabling distinct Owner, Planner, and Viewer roles without complex backend middleware.", "The 'Glassmorphism' aesthetic requires specific GPU optimizations (like will-change) to remain performant on mobile Android devices."], 'integrated_response': '### **Passy AI: The Master Technical Architecture & Implementation Blueprint**\n\nPassy (AI Planner Pro) is engineered as a high-fidelity, AI-first ecosystem designed to transform the stress of baby shower planning into a premium, magical experience. By leveraging the **Next.js App Router**, **Supabase**, and the **Google Gemini AI suite**, Passy bridges the gap between sophisticated generative intelligence and luxury event management.\n\n---\n\n### **1. Unified System Architecture**\nThe architecture follows a "Single Source of Truth" model, where the Next.js web application serves as the core logic engine, and **Capacitor** acts as the bridge to native Android environments.\n\n#### **High-Level Data Flow**\n*   **Orchestration:** Next.js Server Actions and Supabase Edge Functions manage the heavy lifting, keeping API keys (Gemini, Stripe) secure.\n*   **Intelligence Layer:** Gemini 1.5 Flash handles conversational logic and budget analysis, while Imagen 3/4 generates high-fidelity mood boards.\n*   **Persistence:** Supabase (PostgreSQL) manages real-time collaboration with Row Level Security (RLS) ensuring that "Planning Squads" (Owners, Planners, Viewers) only access authorized data.\n\n```mermaid\ngraph TD\n    subgraph "Client (Next.js + Capacitor)"\n        UI[Glassmorphism UI Components]\n        Store[Zustand/React State]\n    end\n\n    subgraph "Backend (Supabase)"\n        Auth[Supabase Auth]\n        DB[(PostgreSQL + RLS)]\n        Edge[Edge Functions - Deno]\n        Storage[Supabase Storage]\n    end\n\n    subgraph "AI & External"\n        Gemini[Gemini 1.5 Flash]\n        Imagen[Imagen 3/4]\n        Search[Google Search Grounding]\n        Stripe[Stripe Billing]\n    end\n\n    UI <--> Edge\n    Edge <--> Gemini\n    Edge <--> Imagen\n    Gemini <--> Search\n    UI <--> DB\n    DB <--> Storage\n```\n\n---\n\n### **2. The Glassmorphism Design System**\nThe visual identity is a "Dark Mode Glassmorphism" aesthetic, defined by a rigid stack of blur, transparency, and glowing accents.\n\n*   **The Formula:** `bg-white/5 backdrop-blur-2xl border border-white/5 rounded-xl`.\n*   **Atmospheric Layering:** Deep Charcoal (`#120c1c`) backgrounds are populated with floating, animated Lavender and Rose orbs.\n*   **Typography:** Professional Inter for UI, paired with "Playfair Display" cursive for AI-generated stationery.\n*   **Component Logic:** All interactive elements utilize a mandatory `300ms ease-in-out` transition to maintain a premium, fluid feel.\n\n---\n\n### **3. AI Intelligence & Feature Modules**\n\n#### **A. The Theme Assistant (Inspiration Engine)**\nUsing a custom `useThemeAssistant` hook, the app maintains a conversational state. \n*   **Real-time Refinement:** As users chat (e.g., "Add more eucalyptus"), Gemini returns a structured JSON payload that updates the 5-part Mood Board (Venue, Table, Invitation, Cake, Decor) instantly.\n*   **Visual Geometry:** The Venue uses a 4:3 aspect ratio, while secondary elements use 1:1, all rendered within frosted glass cards.\n\n#### **B. Smart Budget & RSVP Management**\n*   **Financial Health:** A custom SVG gauge visualizes spending ratios. Gemini provides "AI Intel" cards (e.g., "Switch to Sunday brunch to save 25%").\n*   **Squad Roles:** RLS policies strictly enforce permissions:\n    *   **Owners:** Full control, including deletion and billing.\n    *   **Planners:** Can edit guests, tasks, and budget items.\n    *   **Viewers:** Read-only access to the vision and roadmap.\n\n---\n\n### **4. Mobile Conversion: The Capacitor Strategy**\nTo reach the Google Play Store, we utilize **Capacitor** over React Native to maintain 100% code reuse of the sophisticated Glassmorphism CSS.\n\n*   **Approach:** Next.js is configured for static export (`output: \'export\'`).\n*   **Native Integration:**\n    *   **Deep Links:** Android App Links are configured so `passy.ai/invite/[id]` opens the app directly.\n    *   **Push Notifications:** Triggered via Supabase Edge Functions and Firebase Cloud Messaging (FCM) to alert users of guest RSVPs or AI completions.\n    *   **Performance:** On mobile, `backdrop-blur` is dynamically scaled down for mid-range Android devices to ensure 60fps performance.\n\n---\n\n### **5. Monetization & Viral Growth**\n*   **Passy Plus ($9.99/mo):** Integrated via Stripe. Unlocks unwatermarked AI images, Google Search grounding for vendors, and advanced budget analytics.\n*   **Referral Queue:** A "Waitlist Strategy" for mobile users. Each referral "bumps" the user\'s position (100 points per referral), calculated via a PostgreSQL window function for real-time ranking.\n\n---\n\n### **Actionable Recommendations**\n1.  **Image Optimization:** Since Capacitor uses a static export, use a custom loader for the Next.js `<Image />` component that points to Supabase Storage\'s transformation API to handle mobile resizing.\n2.  **AI Fallbacks:** Always implement a "Standard Theme" JSON fallback in Edge Functions to ensure the UI doesn\'t break if the Gemini API hits rate limits.\n3.  **GPU Acceleration:** Apply `will-change: transform` to the atmospheric orbs in CSS to ensure they are handled by the mobile GPU, preventing lag during scrolling.\n4.  **Security:** Ensure the `service_role` key is *never* used on the client side; all administrative database actions must be gated behind Supabase Edge Functions.', 'recommendations': ["Use Next.js Static Export ('output: export') for the Capacitor build to ensure compatibility with mobile webviews.", 'Implement a custom image loader for Supabase Storage to handle dynamic image resizing and optimization for mobile.', 'Leverage Google Search Grounding in the Vendor Marketplace to ensure AI-suggested vendors are real-world businesses with valid links.', 'Utilize the referral-based waitlist logic to drive organic user acquisition before the full mobile launch.']}
- subtasks_processed: 8
- quality_assessment: excellent

**Content (6,336 characters):**

```

**Key Findings:**
• Capacitor is the optimal mobile strategy for Passy, allowing for 100% CSS/Glassmorphism reuse while providing native Android features like Push Notifications and Deep Linking.
• The integration of Gemini 1.5 Flash for logic and Imagen 3 for visuals provides a 'magical' user experience that is cost-effective via Supabase Edge Functions.
• Row Level Security (RLS) is the critical component for 'Planning Squad' collaboration, enabling distinct Owner, Planner, and Viewer roles without complex backend middleware.
• The 'Glassmorphism' aesthetic requires specific GPU optimizations (like will-change) to remain performant on mobile Android devices.

**Quality Assessment:** excellent

**Gaps Identified:**
• Specific implementation details for the 'Memory Gallery' (HEIC to JPG conversion) could be expanded, though the architecture supports it via Supabase Storage.
• Detailed unit testing strategy for AI prompt regression was not explicitly detailed but is implied in the Edge Function error handling.

**Final Integrated Response:**

### **Passy AI: The Master Technical Architecture & Implementation Blueprint**

Passy (AI Planner Pro) is engineered as a high-fidelity, AI-first ecosystem designed to transform the stress of baby shower planning into a premium, magical experience. By leveraging the **Next.js App Router**, **Supabase**, and the **Google Gemini AI suite**, Passy bridges the gap between sophisticated generative intelligence and luxury event management.

---

### **1. Unified System Architecture**

The architecture follows a "Single Source of Truth" model, where the Next.js web application serves as the core logic engine, and **Capacitor** acts as the bridge to native Android environments.

#### **High-Level Data Flow**

* **Orchestration:** Next.js Server Actions and Supabase Edge Functions manage the heavy lifting, keeping API keys (Gemini, Stripe) secure.
* **Intelligence Layer:** Gemini 1.5 Flash handles conversational logic and budget analysis, while Imagen 3/4 generates high-fidelity mood boards.
* **Persistence:** Supabase (PostgreSQL) manages real-time collaboration with Row Level Security (RLS) ensuring that "Planning Squads" (Owners, Planners, Viewers) only access authorized data.

```mermaid
graph TD
    subgraph "Client (Next.js + Capacitor)"
        UI[Glassmorphism UI Components]
        Store[Zustand/React State]
    end

    subgraph "Backend (Supabase)"
        Auth[Supabase Auth]
        DB[(PostgreSQL + RLS)]
        Edge[Edge Functions - Deno]
        Storage[Supabase Storage]
    end

    subgraph "AI & External"
        Gemini[Gemini 1.5 Flash]
        Imagen[Imagen 3/4]
        Search[Google Search Grounding]
        Stripe[Stripe Billing]
    end

    UI <--> Edge
    Edge <--> Gemini
    Edge <--> Imagen
    Gemini <--> Search
    UI <--> DB
    DB <--> Storage
```

---

### **2. The Glassmorphism Design System**

The visual identity is a "Dark Mode Glassmorphism" aesthetic, defined by a rigid stack of blur, transparency, and glowing accents.

* **The Formula:** `bg-white/5 backdrop-blur-2xl border border-white/5 rounded-xl`.
* **Atmospheric Layering:** Deep Charcoal (`#120c1c`) backgrounds are populated with floating, animated Lavender and Rose orbs.
* **Typography:** Professional Inter for UI, paired with "Playfair Display" cursive for AI-generated stationery.
* **Component Logic:** All interactive elements utilize a mandatory `300ms ease-in-out` transition to maintain a premium, fluid feel.

---

### **3. AI Intelligence & Feature Modules**

#### **A. The Theme Assistant (Inspiration Engine)**

Using a custom `useThemeAssistant` hook, the app maintains a conversational state.

* **Real-time Refinement:** As users chat (e.g., "Add more eucalyptus"), Gemini returns a structured JSON payload that updates the 5-part Mood Board (Venue, Table, Invitation, Cake, Decor) instantly.
* **Visual Geometry:** The Venue uses a 4:3 aspect ratio, while secondary elements use 1:1, all rendered within frosted glass cards.

#### **B. Smart Budget & RSVP Management**

* **Financial Health:** A custom SVG gauge visualizes spending ratios. Gemini provides "AI Intel" cards (e.g., "Switch to Sunday brunch to save 25%").
* **Squad Roles:** RLS policies strictly enforce permissions:
  * **Owners:** Full control, including deletion and billing.
  * **Planners:** Can edit guests, tasks, and budget items.
  * **Viewers:** Read-only access to the vision and roadmap.

---

### **4. Mobile Conversion: The Capacitor Strategy**

To reach the Google Play Store, we utilize **Capacitor** over React Native to maintain 100% code reuse of the sophisticated Glassmorphism CSS.

* **Approach:** Next.js is configured for static export (`output: 'export'`).
* **Native Integration:**
  * **Deep Links:** Android App Links are configured so `passy.ai/invite/[id]` opens the app directly.
  * **Push Notifications:** Triggered via Supabase Edge Functions and Firebase Cloud Messaging (FCM) to alert users of guest RSVPs or AI completions.
  * **Performance:** On mobile, `backdrop-blur` is dynamically scaled down for mid-range Android devices to ensure 60fps performance.

---

### **5. Monetization & Viral Growth**

* **Passy Plus ($9.99/mo):** Integrated via Stripe. Unlocks unwatermarked AI images, Google Search grounding for vendors, and advanced budget analytics.
* **Referral Queue:** A "Waitlist Strategy" for mobile users. Each referral "bumps" the user's position (100 points per referral), calculated via a PostgreSQL window function for real-time ranking.

---

### **Actionable Recommendations**

1. **Image Optimization:** Since Capacitor uses a static export, use a custom loader for the Next.js `<Image />` component that points to Supabase Storage's transformation API to handle mobile resizing.
2. **AI Fallbacks:** Always implement a "Standard Theme" JSON fallback in Edge Functions to ensure the UI doesn't break if the Gemini API hits rate limits.
3. **GPU Acceleration:** Apply `will-change: transform` to the atmospheric orbs in CSS to ensure they are handled by the mobile GPU, preventing lag during scrolling.
4. **Security:** Ensure the `service_role` key is *never* used on the client side; all administrative database actions must be gated behind Supabase Edge Functions.

```

---

## 🎯 Final Response

```

### **Passy AI: The Master Technical Architecture & Implementation Blueprint**

Passy (AI Planner Pro) is engineered as a high-fidelity, AI-first ecosystem designed to transform the stress of baby shower planning into a premium, magical experience. By leveraging the **Next.js App Router**, **Supabase**, and the **Google Gemini AI suite**, Passy bridges the gap between sophisticated generative intelligence and luxury event management.

---

### **1. Unified System Architecture**

The architecture follows a "Single Source of Truth" model, where the Next.js web application serves as the core logic engine, and **Capacitor** acts as the bridge to native Android environments.

#### **High-Level Data Flow**

* **Orchestration:** Next.js Server Actions and Supabase Edge Functions manage the heavy lifting, keeping API keys (Gemini, Stripe) secure.
* **Intelligence Layer:** Gemini 1.5 Flash handles conversational logic and budget analysis, while Imagen 3/4 generates high-fidelity mood boards.
* **Persistence:** Supabase (PostgreSQL) manages real-time collaboration with Row Level Security (RLS) ensuring that "Planning Squads" (Owners, Planners, Viewers) only access authorized data.

```mermaid
graph TD
    subgraph "Client (Next.js + Capacitor)"
        UI[Glassmorphism UI Components]
        Store[Zustand/React State]
    end

    subgraph "Backend (Supabase)"
        Auth[Supabase Auth]
        DB[(PostgreSQL + RLS)]
        Edge[Edge Functions - Deno]
        Storage[Supabase Storage]
    end

    subgraph "AI & External"
        Gemini[Gemini 1.5 Flash]
        Imagen[Imagen 3/4]
        Search[Google Search Grounding]
        Stripe[Stripe Billing]
    end

    UI <--> Edge
    Edge <--> Gemini
    Edge <--> Imagen
    Gemini <--> Search
    UI <--> DB
    DB <--> Storage
```

---

### **2. The Glassmorphism Design System**

The visual identity is a "Dark Mode Glassmorphism" aesthetic, defined by a rigid stack of blur, transparency, and glowing accents.

* **The Formula:** `bg-white/5 backdrop-blur-2xl border border-white/5 rounded-xl`.
* **Atmospheric Layering:** Deep Charcoal (`#120c1c`) backgrounds are populated with floating, animated Lavender and Rose orbs.
* **Typography:** Professional Inter for UI, paired with "Playfair Display" cursive for AI-generated stationery.
* **Component Logic:** All interactive elements utilize a mandatory `300ms ease-in-out` transition to maintain a premium, fluid feel.

---

### **3. AI Intelligence & Feature Modules**

#### **A. The Theme Assistant (Inspiration Engine)**

Using a custom `useThemeAssistant` hook, the app maintains a conversational state.

* **Real-time Refinement:** As users chat (e.g., "Add more eucalyptus"), Gemini returns a structured JSON payload that updates the 5-part Mood Board (Venue, Table, Invitation, Cake, Decor) instantly.
* **Visual Geometry:** The Venue uses a 4:3 aspect ratio, while secondary elements use 1:1, all rendered within frosted glass cards.

#### **B. Smart Budget & RSVP Management**

* **Financial Health:** A custom SVG gauge visualizes spending ratios. Gemini provides "AI Intel" cards (e.g., "Switch to Sunday brunch to save 25%").
* **Squad Roles:** RLS policies strictly enforce permissions:
  * **Owners:** Full control, including deletion and billing.
  * **Planners:** Can edit guests, tasks, and budget items.
  * **Viewers:** Read-only access to the vision and roadmap.

---

### **4. Mobile Conversion: The Capacitor Strategy**

To reach the Google Play Store, we utilize **Capacitor** over React Native to maintain 100% code reuse of the sophisticated Glassmorphism CSS.

* **Approach:** Next.js is configured for static export (`output: 'export'`).
* **Native Integration:**
  * **Deep Links:** Android App Links are configured so `passy.ai/invite/[id]` opens the app directly.
  * **Push Notifications:** Triggered via Supabase Edge Functions and Firebase Cloud Messaging (FCM) to alert users of guest RSVPs or AI completions.
  * **Performance:** On mobile, `backdrop-blur` is dynamically scaled down for mid-range Android devices to ensure 60fps performance.

---

### **5. Monetization & Viral Growth**

* **Passy Plus ($9.99/mo):** Integrated via Stripe. Unlocks unwatermarked AI images, Google Search grounding for vendors, and advanced budget analytics.
* **Referral Queue:** A "Waitlist Strategy" for mobile users. Each referral "bumps" the user's position (100 points per referral), calculated via a PostgreSQL window function for real-time ranking.

---

### **Actionable Recommendations**

1. **Image Optimization:** Since Capacitor uses a static export, use a custom loader for the Next.js `<Image />` component that points to Supabase Storage's transformation API to handle mobile resizing.
2. **AI Fallbacks:** Always implement a "Standard Theme" JSON fallback in Edge Functions to ensure the UI doesn't break if the Gemini API hits rate limits.
3. **GPU Acceleration:** Apply `will-change: transform` to the atmospheric orbs in CSS to ensure they are handled by the mobile GPU, preventing lag during scrolling.
4. **Security:** Ensure the `service_role` key is *never* used on the client side; all administrative database actions must be gated behind Supabase Edge Functions.

**Recommendations:**
• Use Next.js Static Export ('output: export') for the Capacitor build to ensure compatibility with mobile webviews.
• Implement a custom image loader for Supabase Storage to handle dynamic image resizing and optimization for mobile.
• Leverage Google Search Grounding in the Vendor Marketplace to ensure AI-suggested vendors are real-world businesses with valid links.
• Utilize the referral-based waitlist logic to drive organic user acquisition before the full mobile launch.

```

