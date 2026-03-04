-- Passy AI Baby Shower Planning Ecosystem: Supabase Schema & RLS

-- 1. Core Extensions and Custom Types
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TYPE user_subscription_tier AS ENUM ('free', 'plus');
CREATE TYPE collaboration_role AS ENUM ('owner', 'planner', 'viewer');
CREATE TYPE rsvp_status AS ENUM ('confirmed', 'pending', 'declined');
CREATE TYPE mood_board_category AS ENUM ('venue', 'table', 'invitation', 'cake', 'decor');
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'completed');
CREATE TYPE task_timeline AS ENUM ('3_months_before', '1_month_before', 'week_of', 'day_of');

-- 2. Database Schema

-- 2.1 Profiles & Authentication
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT,
    avatar_url TEXT,
    subscription_tier user_subscription_tier DEFAULT 'free',
    stripe_customer_id TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Trigger for profile creation on signup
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

-- 2.2 Events & Collaboration
CREATE TABLE public.events (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    owner_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    event_date TIMESTAMPTZ,
    location TEXT,
    budget_total NUMERIC(12, 2) DEFAULT 0.00,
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

-- 2.3 AI Mood Boards & Assets
CREATE TABLE public.mood_boards (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    category mood_board_category NOT NULL,
    image_url TEXT NOT NULL,
    prompt_used TEXT,
    color_palette JSONB,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2.4 Guests & RSVP Management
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

-- 2.5 Budgeting & Task Management
CREATE TABLE public.budget_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE NOT NULL,
    category TEXT NOT NULL,
    item_name TEXT NOT NULL,
    amount_planned NUMERIC(12, 2) DEFAULT 0.00,
    amount_spent NUMERIC(12, 2) DEFAULT 0.00,
    notes TEXT,
    ai_optimization_tip TEXT,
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

-- 2.6 Vendor Marketplace
CREATE TABLE public.vendors (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    rating NUMERIC(2, 1),
    website_url TEXT,
    image_url TEXT,
    verified_by_google_grounding BOOLEAN DEFAULT FALSE,
    location_data JSONB,
    tags TEXT[]
);

CREATE TABLE public.event_vendors (
    event_id UUID REFERENCES public.events(id) ON DELETE CASCADE,
    vendor_id UUID REFERENCES public.vendors(id) ON DELETE CASCADE,
    match_score INTEGER,
    PRIMARY KEY (event_id, vendor_id)
);

-- 3. Row Level Security (RLS) Policy Definitions

-- 3.1 Security Helper Function
CREATE OR REPLACE FUNCTION public.get_event_role(check_event_id UUID)
RETURNS collaboration_role AS $$
DECLARE
  user_role collaboration_role;
BEGIN
  IF EXISTS (SELECT 1 FROM public.events WHERE id = check_event_id AND owner_id = auth.uid()) THEN
    RETURN 'owner';
  END IF;

  SELECT role INTO user_role 
  FROM public.collaborators 
  WHERE event_id = check_event_id AND user_id = auth.uid();
  
  RETURN user_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3.2 Table Policies

-- Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Events
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view events they own or collaborate on" ON public.events FOR SELECT USING (owner_id = auth.uid() OR EXISTS (SELECT 1 FROM public.collaborators WHERE event_id = id AND user_id = auth.uid()));
CREATE POLICY "Owners can update event details" ON public.events FOR UPDATE USING (owner_id = auth.uid());
CREATE POLICY "Owners can delete events" ON public.events FOR DELETE USING (owner_id = auth.uid());

-- Guests
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Squad members can view guests" ON public.guests FOR SELECT USING (public.get_event_role(event_id) IS NOT NULL);
CREATE POLICY "Planners and Owners can insert guests" ON public.guests FOR INSERT WITH CHECK (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Planners and Owners can update guests" ON public.guests FOR UPDATE USING (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Only Owners can delete guests" ON public.guests FOR DELETE USING (public.get_event_role(event_id) = 'owner');

-- Budget Items
ALTER TABLE public.budget_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Squad members can view budget items" ON public.budget_items FOR SELECT USING (public.get_event_role(event_id) IS NOT NULL);
CREATE POLICY "Planners and Owners can insert budget items" ON public.budget_items FOR INSERT WITH CHECK (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Planners and Owners can update budget items" ON public.budget_items FOR UPDATE USING (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Only Owners can delete budget items" ON public.budget_items FOR DELETE USING (public.get_event_role(event_id) = 'owner');

-- Tasks
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Squad members can view tasks" ON public.tasks FOR SELECT USING (public.get_event_role(event_id) IS NOT NULL);
CREATE POLICY "Planners and Owners can insert tasks" ON public.tasks FOR INSERT WITH CHECK (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Planners and Owners can update tasks" ON public.tasks FOR UPDATE USING (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Only Owners can delete tasks" ON public.tasks FOR DELETE USING (public.get_event_role(event_id) = 'owner');

-- Mood Boards
ALTER TABLE public.mood_boards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Squad members can view mood boards" ON public.mood_boards FOR SELECT USING (public.get_event_role(event_id) IS NOT NULL);
CREATE POLICY "Planners and Owners can insert mood boards" ON public.mood_boards FOR INSERT WITH CHECK (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Planners and Owners can update mood boards" ON public.mood_boards FOR UPDATE USING (public.get_event_role(event_id) IN ('owner', 'planner'));
CREATE POLICY "Only Owners can delete mood boards" ON public.mood_boards FOR DELETE USING (public.get_event_role(event_id) = 'owner');

-- Vendors (Public)
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view vendors" ON public.vendors FOR SELECT TO authenticated USING (true);

-- 4. Performance Optimization (Indexes)
CREATE INDEX idx_collaborators_user_id ON public.collaborators(user_id);
CREATE INDEX idx_collaborators_event_id ON public.collaborators(event_id);
CREATE INDEX idx_guests_event_id ON public.guests(event_id);
CREATE INDEX idx_tasks_event_id ON public.tasks(event_id);
CREATE INDEX idx_budget_items_event_id ON public.budget_items(event_id);
CREATE INDEX idx_mood_boards_event_id ON public.mood_boards(event_id);
CREATE INDEX idx_events_theme_state ON public.events USING GIN (theme_state);
