-- Add missing columns and tables for full app functionality

-- Add correct_streak to profiles
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS correct_streak INTEGER DEFAULT 0 NOT NULL;

COMMENT ON COLUMN public.profiles.correct_streak IS 'Consecutive correct answers streak';

-- Add missing XP columns if not already added
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS last_completed_day DATE,
ADD COLUMN IF NOT EXISTS xp INTEGER DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS xp_awarded_today BOOLEAN DEFAULT false NOT NULL,
ADD COLUMN IF NOT EXISTS xp_awarded_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS username TEXT;

-- Create sessions table
CREATE TABLE IF NOT EXISTS public.sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    session_date DATE,
    completed BOOLEAN DEFAULT false,
    score INTEGER,
    hands JSON
);

-- Enable RLS on sessions
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;

-- RLS policies for sessions
DROP POLICY IF EXISTS "Users can view own sessions" ON public.sessions;
CREATE POLICY "Users can view own sessions"
    ON public.sessions FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own sessions" ON public.sessions;
CREATE POLICY "Users can insert own sessions"
    ON public.sessions FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own sessions" ON public.sessions;
CREATE POLICY "Users can update own sessions"
    ON public.sessions FOR UPDATE
    USING (auth.uid() = user_id);

-- Create index for sessions
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON public.sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_session_date ON public.sessions(session_date);

-- Add is_admin_action column to game_hands if missing
ALTER TABLE public.game_hands
ADD COLUMN IF NOT EXISTS is_admin_action BOOLEAN DEFAULT false;

COMMENT ON COLUMN public.game_hands.is_admin_action IS 'Whether this hand was played by an admin for testing';
