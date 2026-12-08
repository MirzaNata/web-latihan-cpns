-- SIAP-ASN Kemenkum: Initial Database Schema & RLS Policies
-- Migration: 001_initial_schema.sql

-- Enable pgcrypto for gen_random_uuid() if not already enabled
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Table: user_profiles
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT 'Peserta CPNS',
  xp INTEGER NOT NULL DEFAULT 0 CHECK (xp >= 0),
  current_rank TEXT NOT NULL DEFAULT 'Pelamar Umum',
  streak_days INTEGER NOT NULL DEFAULT 0 CHECK (streak_days >= 0),
  last_study_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Table: questions (Bank Soal SKD & SKB)
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL CHECK (category IN ('TWK', 'TIU', 'TKP', 'SKB_KEMENKUM')),
  sub_topic TEXT NOT NULL,
  question_text TEXT NOT NULL,
  options JSONB NOT NULL, -- Array of 5 objects: [{ label: 'A'-'E', text: string, score: number }]
  hint_keyword TEXT NOT NULL,
  hint_elimination TEXT NOT NULL,
  explanation_standard TEXT NOT NULL,
  explanation_fast_trick TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Table: exam_sessions (Riwayat Simulasi CAT)
CREATE TABLE IF NOT EXISTS public.exam_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  mode TEXT NOT NULL CHECK (mode IN ('SKD_FULL', 'SKB_FULL', 'DAILY_SPRINT')),
  score_twk INTEGER NOT NULL DEFAULT 0,
  score_tiu INTEGER NOT NULL DEFAULT 0,
  score_tkp INTEGER NOT NULL DEFAULT 0,
  score_skb INTEGER NOT NULL DEFAULT 0,
  is_passed_pg BOOLEAN NOT NULL DEFAULT FALSE,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  question_logs JSONB NOT NULL DEFAULT '[]'::jsonb, -- [{ question_id, selected_option, score_earned, time_spent_seconds }]
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Table: trap_deck (Dek Soal Jebakan / Salah / Lambat)
CREATE TABLE IF NOT EXISTS public.trap_deck (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  reason TEXT NOT NULL CHECK (reason IN ('WRONG_ANSWER', 'SLOW_TIME')),
  is_mastered BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, question_id)
);

-- Indexes for query performance
CREATE INDEX IF NOT EXISTS idx_questions_category ON public.questions(category);
CREATE INDEX IF NOT EXISTS idx_exam_sessions_user_id ON public.exam_sessions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_trap_deck_user_id ON public.trap_deck(user_id, is_mastered);

-- Enable Row Level Security (RLS)
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trap_deck ENABLE ROW LEVEL SECURITY;

-- RLS Policies: user_profiles
DROP POLICY IF EXISTS "Users can view own profile" ON public.user_profiles;
CREATE POLICY "Users can view own profile"
  ON public.user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.user_profiles;
CREATE POLICY "Users can insert own profile"
  ON public.user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.user_profiles;
CREATE POLICY "Users can update own profile"
  ON public.user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- RLS Policies: questions (public read-only bank soal)
DROP POLICY IF EXISTS "Anyone can read questions" ON public.questions;
CREATE POLICY "Anyone can read questions"
  ON public.questions
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies: exam_sessions
DROP POLICY IF EXISTS "Users can view own exam sessions" ON public.exam_sessions;
CREATE POLICY "Users can view own exam sessions"
  ON public.exam_sessions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own exam sessions" ON public.exam_sessions;
CREATE POLICY "Users can insert own exam sessions"
  ON public.exam_sessions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own exam sessions" ON public.exam_sessions;
CREATE POLICY "Users can delete own exam sessions"
  ON public.exam_sessions
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies: trap_deck
DROP POLICY IF EXISTS "Users can view own trap deck" ON public.trap_deck;
CREATE POLICY "Users can view own trap deck"
  ON public.trap_deck
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own trap deck" ON public.trap_deck;
CREATE POLICY "Users can insert own trap deck"
  ON public.trap_deck
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own trap deck" ON public.trap_deck;
CREATE POLICY "Users can update own trap deck"
  ON public.trap_deck
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own trap deck" ON public.trap_deck;
CREATE POLICY "Users can delete own trap deck"
  ON public.trap_deck
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
