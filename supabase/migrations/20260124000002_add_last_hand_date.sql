-- Add missing last_hand_date column to profiles table
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS last_hand_date TIMESTAMP WITH TIME ZONE;

COMMENT ON COLUMN public.profiles.last_hand_date IS 'Timestamp of the last hand played by the user';
