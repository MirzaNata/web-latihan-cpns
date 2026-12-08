-- SIAP-ASN: Multi-Formation Support (Kemenkum & Radiografer Terampil Kemenkes)
-- Migration: 003_multi_formation_radiografer.sql

ALTER TABLE public.user_profiles
  ADD COLUMN IF NOT EXISTS target_formation TEXT NOT NULL DEFAULT 'KEMENKUM_ADMIN';

-- Update category check constraint on questions to support SKB_RADIOGRAFER
ALTER TABLE public.questions
  DROP CONSTRAINT IF EXISTS questions_category_check;

ALTER TABLE public.questions
  ADD CONSTRAINT questions_category_check
  CHECK (category IN ('TWK', 'TIU', 'TKP', 'SKB_KEMENKUM', 'SKB_RADIOGRAFER'));
