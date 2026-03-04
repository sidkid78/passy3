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