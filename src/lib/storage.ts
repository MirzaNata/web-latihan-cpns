import { SEED_QUESTIONS } from '../data/seedQuestions';
import {
  AsnRank,
  BeginnerProgress,
  DailyQuestProgress,
  ExamMode,
  ExamSession,
  Question,
  RANK_TIERS,
  TargetFormation,
  TrapDeckItem,
  TrapReason,
  UserProfile,
} from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

const STORAGE_KEYS = {
  PROFILE: 'siap_asn_profile_v1',
  SESSIONS: 'siap_asn_sessions_v1',
  TRAP_DECK: 'siap_asn_trap_deck_v1',
  BEGINNER: 'siap_asn_beginner_v1',
};

export function getTodayDateStr(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateRank(xp: number): AsnRank {
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (xp >= RANK_TIERS[i].minXp) {
      return RANK_TIERS[i].rank;
    }
  }
  return 'Pelamar Umum';
}

function createDefaultProfile(): UserProfile {
  const today = getTodayDateStr();
  return {
    id: 'local-user-1',
    full_name: 'Peserta CPNS',
    target_formation: 'KEMENKUM_ADMIN',
    xp: 120,
    current_rank: 'Pelamar Umum',
    streak_days: 1,
    last_study_date: today,
    daily_quest: {
      date: today,
      completedSprint: false,
      completedSpeedBlitz: false,
      completedTutorialOrGame: false,
    },
  };
}

export async function getProfile(): Promise<UserProfile> {
  const today = getTodayDateStr();
  let profile: UserProfile | null = null;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        const { data } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();
        if (data) {
          profile = {
            id: data.id,
            full_name: data.full_name,
            target_formation:
              (data.target_formation as TargetFormation | undefined) ??
              'KEMENKUM_ADMIN',
            xp: data.xp,
            current_rank: calculateRank(data.xp),
            streak_days: data.streak_days,
            last_study_date: data.last_study_date,
            daily_quest: data.daily_quest ?? undefined,
          };
        } else {
          // New authenticated user: create fresh profile in Supabase
          const metaName =
            (authData.user.user_metadata?.full_name as string | undefined) ??
            authData.user.email?.split('@')[0] ??
            'Peserta CPNS';
          const metaFormation =
            (authData.user.user_metadata?.target_formation as
              | TargetFormation
              | undefined) ?? 'KEMENKUM_ADMIN';
          const freshProfile: UserProfile = {
            ...createDefaultProfile(),
            id: authData.user.id,
            full_name: metaName,
            target_formation: metaFormation,
            xp: 0,
            current_rank: 'Pelamar Umum',
          };
          await supabase.from('user_profiles').upsert({
            id: authData.user.id,
            full_name: freshProfile.full_name,
            target_formation: freshProfile.target_formation,
            xp: freshProfile.xp,
            current_rank: freshProfile.current_rank,
            streak_days: freshProfile.streak_days,
            last_study_date: freshProfile.last_study_date,
            daily_quest: freshProfile.daily_quest,
          });
          profile = freshProfile;
        }
      }
    } catch {
      // Fallback to localStorage seamlessly
    }
  }

  if (!profile) {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (raw) {
        profile = JSON.parse(raw) as UserProfile;
      }
    } catch {
      profile = null;
    }
  }

  if (!profile) {
    profile = createDefaultProfile();
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }

  if (!profile.target_formation) {
    profile.target_formation = 'KEMENKUM_ADMIN';
  }

  // Ensure daily_quest resets if new day
  if (!profile.daily_quest || profile.daily_quest.date !== today) {
    profile.daily_quest = {
      date: today,
      completedSprint: false,
      completedSpeedBlitz: false,
      completedTutorialOrGame: false,
    };
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }

  return profile;
}

export async function saveProfile(profile: UserProfile): Promise<UserProfile> {
  const updated: UserProfile = {
    ...profile,
    current_rank: calculateRank(profile.xp),
  };

  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updated));

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        await supabase.from('user_profiles').upsert({
          id: authData.user.id,
          full_name: updated.full_name,
          target_formation: updated.target_formation,
          xp: updated.xp,
          current_rank: updated.current_rank,
          streak_days: updated.streak_days,
          last_study_date: updated.last_study_date,
          daily_quest: updated.daily_quest ?? null,
        });
      }
    } catch {
      // Ignore remote sync error, localStorage already saved
    }
  }

  return updated;
}

export async function addXpAndUpdateStreak(
  xpDelta: number,
  questKey?: keyof Omit<DailyQuestProgress, 'date'>
): Promise<UserProfile> {
  const profile = await getProfile();
  const today = getTodayDateStr();

  let newStreak = profile.streak_days;
  if (profile.last_study_date !== today) {
    if (profile.last_study_date) {
      const last = new Date(profile.last_study_date);
      const curr = new Date(today);
      const diffDays = Math.round(
        (curr.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
      );
      newStreak = diffDays === 1 ? profile.streak_days + 1 : 1;
    } else {
      newStreak = 1;
    }
  }

  const dailyQuest: DailyQuestProgress = profile.daily_quest ?? {
    date: today,
    completedSprint: false,
    completedSpeedBlitz: false,
    completedTutorialOrGame: false,
  };

  if (questKey) {
    dailyQuest[questKey] = true;
  }

  const nextProfile: UserProfile = {
    ...profile,
    xp: Math.max(0, profile.xp + xpDelta),
    streak_days: newStreak,
    last_study_date: today,
    daily_quest: dailyQuest,
  };

  return saveProfile(nextProfile);
}

export async function getQuestions(): Promise<Question[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('questions').select('*');
      if (!error && data && data.length > 0) {
        return data as Question[];
      }
    } catch {
      // Fallback to seedQuestions
    }
  }
  return SEED_QUESTIONS;
}

export async function getExamSessions(): Promise<ExamSession[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        const { data } = await supabase
          .from('exam_sessions')
          .select('*')
          .eq('user_id', authData.user.id)
          .order('created_at', { ascending: false });
        if (data) {
          return data as ExamSession[];
        }
      }
    } catch {
      // Fallback
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    return raw ? (JSON.parse(raw) as ExamSession[]) : [];
  } catch {
    return [];
  }
}

export async function saveExamSession(session: ExamSession): Promise<void> {
  const existing = await getExamSessions();
  const next = [session, ...existing].slice(0, 50);
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(next));

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        await supabase.from('exam_sessions').insert({
          ...session,
          user_id: authData.user.id,
        });
      }
    } catch {
      // Local fallback already persisted
    }
  }
}

export async function getTrapDeck(): Promise<TrapDeckItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        const { data } = await supabase
          .from('trap_deck')
          .select('*')
          .eq('user_id', authData.user.id);
        if (data) {
          return data as TrapDeckItem[];
        }
      }
    } catch {
      // Fallback
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRAP_DECK);
    return raw ? (JSON.parse(raw) as TrapDeckItem[]) : [];
  } catch {
    return [];
  }
}

export async function upsertTrapItems(
  items: Array<{ question_id: string; reason: TrapReason }>
): Promise<TrapDeckItem[]> {
  if (items.length === 0) return getTrapDeck();

  const existing = await getTrapDeck();
  const map = new Map<string, TrapDeckItem>();
  for (const item of existing) {
    map.set(item.question_id, item);
  }

  const now = new Date().toISOString();
  const toSync: TrapDeckItem[] = [];

  for (const entry of items) {
    const prev = map.get(entry.question_id);
    const updated: TrapDeckItem = {
      id: prev?.id ?? crypto.randomUUID(),
      user_id: prev?.user_id ?? 'local-user-1',
      question_id: entry.question_id,
      reason: entry.reason,
      is_mastered: false,
      created_at: prev?.created_at ?? now,
    };
    map.set(entry.question_id, updated);
    toSync.push(updated);
  }

  const next = Array.from(map.values());
  localStorage.setItem(STORAGE_KEYS.TRAP_DECK, JSON.stringify(next));

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        await supabase.from('trap_deck').upsert(
          toSync.map((t) => ({
            user_id: authData.user!.id,
            question_id: t.question_id,
            reason: t.reason,
            is_mastered: t.is_mastered,
          })),
          { onConflict: 'user_id,question_id' }
        );
      }
    } catch {
      // Fallback saved
    }
  }

  return next;
}

export async function markTrapMastered(
  questionId: string,
  isMastered: boolean
): Promise<TrapDeckItem[]> {
  const existing = await getTrapDeck();
  const next = existing.map((item) =>
    item.question_id === questionId ? { ...item, is_mastered: isMastered } : item
  );
  localStorage.setItem(STORAGE_KEYS.TRAP_DECK, JSON.stringify(next));

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        await supabase
          .from('trap_deck')
          .update({ is_mastered: isMastered })
          .eq('user_id', authData.user.id)
          .eq('question_id', questionId);
      }
    } catch {
      // Fallback saved
    }
  }

  return next;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getSkbCategoryForFormation(
  formation: TargetFormation = 'KEMENKUM_ADMIN'
): 'SKB_KEMENKUM' | 'SKB_RADIOGRAFER' {
  return formation === 'KEMENKES_RADIOGRAFER'
    ? 'SKB_RADIOGRAFER'
    : 'SKB_KEMENKUM';
}

export function buildExamQuestions(
  mode: ExamMode,
  allQuestions: Question[],
  formation: TargetFormation = 'KEMENKUM_ADMIN'
): Question[] {
  const skbCat = getSkbCategoryForFormation(formation);
  const twk = shuffleArray(allQuestions.filter((q) => q.category === 'TWK'));
  const tiu = shuffleArray(allQuestions.filter((q) => q.category === 'TIU'));
  const tkp = shuffleArray(allQuestions.filter((q) => q.category === 'TKP'));
  const skb = shuffleArray(allQuestions.filter((q) => q.category === skbCat));

  if (mode === 'SKD_FULL') {
    // Official BKN order: TWK -> TIU -> TKP (up to 30/35/45; uses available bank)
    return [...twk.slice(0, 30), ...tiu.slice(0, 35), ...tkp.slice(0, 45)];
  }

  if (mode === 'SKB_FULL') {
    return skb.slice(0, 100);
  }

  // DAILY_SPRINT: 30 mixed questions (8 TWK, 8 TIU, 7 TKP, 7 SKB)
  return [
    ...twk.slice(0, 8),
    ...tiu.slice(0, 8),
    ...tkp.slice(0, 7),
    ...skb.slice(0, 7),
  ];
}

export function getDefaultBeginnerProgress(): BeginnerProgress {
  return {
    completedSteps: [],
    activeStep: 1,
    diagnosticResult: null,
    checklist: {},
  };
}

export async function getBeginnerProgress(): Promise<BeginnerProgress> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        const { data } = await supabase
          .from('user_profiles')
          .select('beginner_progress')
          .eq('id', authData.user.id)
          .single();
        if (data?.beginner_progress) {
          return data.beginner_progress as BeginnerProgress;
        }
        return getDefaultBeginnerProgress();
      }
    } catch {
      // Fallback to localStorage
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BEGINNER);
    if (raw) {
      return JSON.parse(raw) as BeginnerProgress;
    }
  } catch {
    // fallback to default
  }
  return getDefaultBeginnerProgress();
}

export async function saveBeginnerProgress(
  progress: BeginnerProgress
): Promise<BeginnerProgress> {
  localStorage.setItem(STORAGE_KEYS.BEGINNER, JSON.stringify(progress));

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData.user) {
        await supabase
          .from('user_profiles')
          .update({ beginner_progress: progress })
          .eq('id', authData.user.id);
      }
    } catch {
      // Local fallback already persisted
    }
  }

  return progress;
}
