-- ============================================================================
-- CLEAN RESET - Drop and Recreate All Schema
-- ============================================================================
-- This safely drops all existing schema elements and recreates them fresh
-- Run this in your Supabase SQL Editor

-- ============================================================================
-- DROP EXISTING SCHEMA (in correct dependency order)
-- ============================================================================

-- Drop policies first
DROP POLICY IF EXISTS "Users can view own roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can update own hands" ON public.game_hands;
DROP POLICY IF EXISTS "Users can insert own hands" ON public.game_hands;
DROP POLICY IF EXISTS "Users can view own hands" ON public.game_hands;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;

-- Drop triggers
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Drop functions
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.has_role(_role app_role, _user_id UUID) CASCADE;

-- Drop indexes
DROP INDEX IF EXISTS public.idx_user_roles_user_id;
DROP INDEX IF EXISTS public.idx_game_hands_created_at;
DROP INDEX IF EXISTS public.idx_game_hands_user_id;

-- Drop tables
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP TABLE IF EXISTS public.game_hands CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Drop types
DROP TYPE IF EXISTS facing_action_type CASCADE;
DROP TYPE IF EXISTS player_action CASCADE;
DROP TYPE IF EXISTS poker_street CASCADE;
DROP TYPE IF EXISTS app_role CASCADE;

-- ============================================================================
-- CREATE FRESH SCHEMA
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- ENUMS
-- ============================================================================

CREATE TYPE app_role AS ENUM ('admin', 'user');
CREATE TYPE poker_street AS ENUM ('preflop', 'flop', 'turn', 'river');
CREATE TYPE player_action AS ENUM ('fold', 'check', 'call', 'bet', 'raise', 'open', 'shove', '3bet', 'allin');
CREATE TYPE facing_action_type AS ENUM ('none', 'bet', 'raise', 'all_in');

-- ============================================================================
-- PROFILES TABLE
-- ============================================================================

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT,
    current_streak INTEGER DEFAULT 0 NOT NULL,
    best_streak INTEGER DEFAULT 0 NOT NULL,
    total_sessions INTEGER DEFAULT 0 NOT NULL,
    last_session_date DATE,
    last_completed_day DATE,
    xp INTEGER DEFAULT 0 NOT NULL,
    xp_awarded_today BOOLEAN DEFAULT false NOT NULL,
    xp_awarded_at TIMESTAMP WITH TIME ZONE,
    hands_today INTEGER DEFAULT 0 NOT NULL,
    timezone TEXT DEFAULT 'UTC' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- ============================================================================
-- GAME HANDS TABLE
-- ============================================================================

CREATE TABLE public.game_hands (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    session_id UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
    answered_at TIMESTAMP WITH TIME ZONE,

    -- Game Context
    street poker_street DEFAULT 'preflop' NOT NULL,
    spot_type TEXT NOT NULL,
    stack_bb DECIMAL(10,2) NOT NULL,

    -- Position
    hero_position TEXT NOT NULL,
    villain_position TEXT,
    num_players INTEGER DEFAULT 9,

    -- Action Facing Hero
    facing_action facing_action_type DEFAULT 'none' NOT NULL,
    facing_amount_bb DECIMAL(10,2),

    -- Hand
    hand_notation TEXT NOT NULL,

    -- Answer
    correct_action player_action NOT NULL,
    correct_sizing_bb DECIMAL(10,2),
    user_action player_action,
    user_sizing_bb DECIMAL(10,2),
    is_correct BOOLEAN,

    -- Board (for postflop)
    board_cards TEXT[] DEFAULT ARRAY[]::TEXT[],
    pot_bb DECIMAL(10,2),

    -- Explanation
    explanation TEXT
);

ALTER TABLE public.game_hands ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own hands"
    ON public.game_hands FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own hands"
    ON public.game_hands FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own hands"
    ON public.game_hands FOR UPDATE
    USING (auth.uid() = user_id);

-- ============================================================================
-- USER ROLES TABLE
-- ============================================================================

CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
    UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own roles"
    ON public.user_roles FOR SELECT
    USING (auth.uid() = user_id);

-- ============================================================================
-- HELPER FUNCTIONS
-- ============================================================================

-- Function to check if user has a role
CREATE OR REPLACE FUNCTION public.has_role(_role app_role, _user_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

GRANT EXECUTE ON FUNCTION public.has_role(_role app_role, _user_id UUID) TO authenticated;

-- Handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO public.profiles (id, created_at, updated_at)
  VALUES (NEW.id, NOW(), NOW())
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- Trigger on auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- INDEXES
-- ============================================================================

CREATE INDEX idx_game_hands_user_id ON public.game_hands(user_id);
CREATE INDEX idx_game_hands_created_at ON public.game_hands(created_at);
CREATE INDEX idx_user_roles_user_id ON public.user_roles(user_id);

-- ============================================================================
-- DONE!
-- ============================================================================

COMMENT ON TABLE public.profiles IS 'User profiles with progression tracking';
COMMENT ON TABLE public.game_hands IS 'Individual poker hands played by users';
COMMENT ON TABLE public.user_roles IS 'User role assignments (admin, user)';
