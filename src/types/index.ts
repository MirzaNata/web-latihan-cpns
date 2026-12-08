export type QuestionCategory =
  | 'TWK'
  | 'TIU'
  | 'TKP'
  | 'SKB_KEMENKUM'
  | 'SKB_RADIOGRAFER';

export type TargetFormation = 'KEMENKUM_ADMIN' | 'KEMENKES_RADIOGRAFER';

export interface FormationMeta {
  id: TargetFormation;
  label: string;
  shortLabel: string;
  agency: string;
  skbCategory: 'SKB_KEMENKUM' | 'SKB_RADIOGRAFER';
}

export const FORMATION_OPTIONS: FormationMeta[] = [
  {
    id: 'KEMENKUM_ADMIN',
    label: 'Pengadministrasi Perkantoran – Kemenkum Kanwil',
    shortLabel: 'Pengadministrasi Kemenkum',
    agency: 'Kementerian Hukum (Kanwil)',
    skbCategory: 'SKB_KEMENKUM',
  },
  {
    id: 'KEMENKES_RADIOGRAFER',
    label: 'Radiografer Terampil – Kemenkes (Ditjen Kesprimkom)',
    shortLabel: 'Radiografer Kemenkes',
    agency: 'Kementerian Kesehatan • Ditjen Kesehatan Primer & Komunitas',
    skbCategory: 'SKB_RADIOGRAFER',
  },
];

export type OptionLabel = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  label: OptionLabel;
  text: string;
  score: number; // TWK/TIU/SKB: 5 or 0; TKP: 1 to 5
}

export interface Question {
  id: string;
  category: QuestionCategory;
  sub_topic: string;
  question_text: string;
  options: QuestionOption[];
  hint_keyword: string;
  hint_elimination: string;
  explanation_standard: string;
  explanation_fast_trick: string;
}

export type ExamMode = 'SKD_FULL' | 'SKB_FULL' | 'DAILY_SPRINT';

export interface QuestionLog {
  question_id: string;
  selected_option: OptionLabel | null;
  score_earned: number;
  time_spent_seconds: number;
}

export interface ExamSession {
  id: string;
  user_id: string;
  mode: ExamMode;
  score_twk: number;
  score_tiu: number;
  score_tkp: number;
  score_skb: number;
  is_passed_pg: boolean;
  duration_seconds: number;
  question_logs: QuestionLog[];
  created_at: string;
}

export type TrapReason = 'WRONG_ANSWER' | 'SLOW_TIME';

export interface TrapDeckItem {
  id: string;
  user_id: string;
  question_id: string;
  reason: TrapReason;
  is_mastered: boolean;
  created_at?: string;
}

export type AsnRank =
  | 'Pelamar Umum'
  | 'Peserta Lolos Administrasi'
  | 'CPNS Golongan II/a'
  | 'Pengadministrasi Perkantoran Kanwil'
  | 'Kepala Subbagian Tata Usaha';

export interface DailyQuestProgress {
  date: string; // YYYY-MM-DD
  completedSprint: boolean;
  completedSpeedBlitz: boolean;
  completedTutorialOrGame: boolean;
}

export interface UserProfile {
  id: string;
  full_name: string;
  target_formation: TargetFormation;
  xp: number;
  current_rank: AsnRank;
  streak_days: number;
  last_study_date: string | null;
  daily_quest?: DailyQuestProgress;
}

export interface RankTier {
  rank: AsnRank;
  minXp: number;
  maxXp: number | null;
  badgeColor: string;
  description: string;
}

export const RANK_TIERS: RankTier[] = [
  {
    rank: 'Pelamar Umum',
    minXp: 0,
    maxXp: 499,
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-300',
    description: 'Tahap awal mengenal pola soal SKD & SKB Kemenkum.',
  },
  {
    rank: 'Peserta Lolos Administrasi',
    minXp: 500,
    maxXp: 1499,
    badgeColor: 'bg-sky-100 text-sky-700 border-sky-300',
    description: 'Berkas lengkap! Fokus membangun fondasi trik cepat.',
  },
  {
    rank: 'CPNS Golongan II/a',
    minXp: 1500,
    maxXp: 2999,
    badgeColor: 'bg-indigo-100 text-indigo-700 border-indigo-300',
    description: 'Siap tempur menghadapi ambang batas Passing Grade BKN.',
  },
  {
    rank: 'Pengadministrasi Perkantoran Kanwil',
    minXp: 3000,
    maxXp: 4999,
    badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    description: 'Menguasai administrasi perkantoran, arsip, dan BMN Kanwil.',
  },
  {
    rank: 'Kepala Subbagian Tata Usaha',
    minXp: 5000,
    maxXp: null,
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    description: 'Pangkat tertinggi! Konsisten menembus skor aman SKD & SKB.',
  },
];

export const PASSING_GRADES = {
  TWK: 65,
  TIU: 80,
  TKP: 166,
  SKB_TARGET: 350, // Target aman dari 500
};

export type AppView =
  | 'dashboard'
  | 'beginner'
  | 'tutorial'
  | 'cat'
  | 'minigames'
  | 'analytics';

export interface DiagnosticSummary {
  weakestCategory: QuestionCategory;
  accuracyByCategory: Record<QuestionCategory, number>;
  completedAt: string;
}

export interface BeginnerProgress {
  completedSteps: number[]; // 1..8
  activeStep: number; // 1..8
  diagnosticResult: DiagnosticSummary | null;
  checklist: Record<string, boolean>;
}
