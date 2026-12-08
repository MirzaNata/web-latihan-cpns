-- SIAP-ASN Kemenkum: Sync Beginner Progress & Daily Quest per User
-- Migration: 002_beginner_progress_and_auth.sql

ALTER TABLE public.user_profiles
  ADD COLUMN IF NOT EXISTS daily_quest JSONB DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS beginner_progress JSONB DEFAULT NULL;
