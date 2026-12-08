import React, { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Cloud,
  CloudOff,
  Compass,
  Gamepad2,
  LayoutDashboard,
  LogIn,
  LogOut,
  MonitorCheck,
  Shield,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  AppView,
  BeginnerProgress,
  DailyQuestProgress,
  ExamMode,
  ExamSession,
  FORMATION_OPTIONS,
  Question,
  TargetFormation,
  TrapDeckItem,
  TrapReason,
  UserProfile,
} from './types';
import {
  addXpAndUpdateStreak,
  getBeginnerProgress,
  getDefaultBeginnerProgress,
  getExamSessions,
  getProfile,
  getQuestions,
  getTrapDeck,
  markTrapMastered,
  saveBeginnerProgress,
  saveExamSession,
  saveProfile,
  upsertTrapItems,
} from './lib/storage';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import { AuthModal } from './components/auth/AuthModal';
import { DashboardView } from './components/dashboard/DashboardView';
import { BeginnerPathView } from './components/beginner/BeginnerPathView';
import { TutorialHub } from './components/tutorial/TutorialHub';
import { CatSimulator } from './components/cat/CatSimulator';
import { MiniGamesHub } from './components/minigames/MiniGamesHub';
import { PostExamAnalytics } from './components/analytics/PostExamAnalytics';

export function App() {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [pendingCatMode, setPendingCatMode] = useState<ExamMode | null>(null);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [sessions, setSessions] = useState<ExamSession[]>([]);
  const [trapDeck, setTrapDeck] = useState<TrapDeckItem[]>([]);
  const [beginnerProgress, setBeginnerProgress] = useState<BeginnerProgress>(() =>
    getDefaultBeginnerProgress()
  );
  const [authEmail, setAuthEmail] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3500);
  }, []);

  const loadAllData = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.auth.getUser();
      setAuthEmail(data.user?.email ?? null);
    } else {
      setAuthEmail(null);
    }

    const [p, q, s, t, b] = await Promise.all([
      getProfile(),
      getQuestions(),
      getExamSessions(),
      getTrapDeck(),
      getBeginnerProgress(),
    ]);
    setProfile(p);
    setQuestions(q);
    setSessions(s);
    setTrapDeck(t);
    setBeginnerProgress(b);
  }, []);

  useEffect(() => {
    loadAllData();
    if (isSupabaseConfigured && supabase) {
      const { data: sub } = supabase.auth.onAuthStateChange(() => {
        void loadAllData();
      });
      return () => {
        sub.subscription.unsubscribe();
      };
    }
  }, [loadAllData]);

  const handleLogout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
      showToast('Anda telah keluar dari akun.');
    }
  }, [showToast]);

  const handleEarnXp = useCallback(
    async (
      xp: number,
      questKey?: keyof Omit<DailyQuestProgress, 'date'>
    ) => {
      const updated = await addXpAndUpdateStreak(xp, questKey);
      setProfile(updated);
      if (xp > 0) {
        showToast(`+${xp} XP! Pangkat: ${updated.current_rank}`);
      }
    },
    [showToast]
  );

  const handleUpdateName = useCallback(
    async (name: string) => {
      if (!profile) return;
      const updated = await saveProfile({ ...profile, full_name: name });
      setProfile(updated);
      showToast('Nama peserta diperbarui.');
    },
    [profile, showToast]
  );

  const handleChangeFormation = useCallback(
    async (formation: TargetFormation) => {
      if (!profile) return;
      const updated = await saveProfile({
        ...profile,
        target_formation: formation,
      });
      setProfile(updated);
      const label =
        FORMATION_OPTIONS.find((f) => f.id === formation)?.shortLabel ??
        formation;
      showToast(`Target formasi diubah ke ${label}.`);
    },
    [profile, showToast]
  );

  const handleStartCat = useCallback((mode: ExamMode) => {
    setPendingCatMode(mode);
    setActiveView('cat');
  }, []);

  const handleCompleteExam = useCallback(
    async (
      session: ExamSession,
      traps: Array<{ question_id: string; reason: TrapReason }>,
      xpEarned: number
    ) => {
      await saveExamSession(session);
      const updatedSessions = await getExamSessions();
      setSessions(updatedSessions);

      if (traps.length > 0) {
        const updatedTraps = await upsertTrapItems(traps);
        setTrapDeck(updatedTraps);
      }

      const questKey: keyof Omit<DailyQuestProgress, 'date'> | undefined =
        session.mode === 'DAILY_SPRINT' ? 'completedSprint' : undefined;
      const updatedProfile = await addXpAndUpdateStreak(xpEarned, questKey);
      setProfile(updatedProfile);

      setActiveView('analytics');
      showToast(
        `Simulasi selesai! +${xpEarned} XP (${traps.length} soal masuk Dek Jebakan).`
      );
    },
    [showToast]
  );

  const handleToggleMastered = useCallback(
    async (questionId: string, isMastered: boolean) => {
      const updated = await markTrapMastered(questionId, isMastered);
      setTrapDeck(updated);
      if (isMastered) {
        const updatedProfile = await addXpAndUpdateStreak(10);
        setProfile(updatedProfile);
        showToast('Soal dikuasai! +10 XP');
      }
    },
    [showToast]
  );

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 text-sm font-medium">
        Memuat SIAP-ASN Kemenkum...
      </div>
    );
  }

  const navItems: Array<{
    id: AppView;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'beginner',
      label: 'Jalur Pemula',
      icon: <Compass className="w-4 h-4" />,
    },
    {
      id: 'tutorial',
      label: 'Buku Saku',
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: 'cat',
      label: 'CAT BKN',
      icon: <MonitorCheck className="w-4 h-4" />,
    },
    {
      id: 'minigames',
      label: 'Mini-Game',
      icon: <Gamepad2 className="w-4 h-4" />,
    },
    {
      id: 'analytics',
      label: 'Analitik',
      icon: <BarChart3 className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-700 to-blue-600 text-white flex items-center justify-center shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-slate-900 leading-none text-base">
                SIAP-ASN <span className="text-indigo-600">Kemenkum</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5 hidden sm:block">
                Simulasi CAT & Belajar CPNS
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                  activeView === item.id
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Auth & Storage Mode Controls */}
          <div className="flex items-center gap-2">
            <div
              title={
                isSupabaseConfigured
                  ? 'Terhubung ke Supabase'
                  : 'Mode Lokal (localStorage fallback aktif)'
              }
              className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border ${
                isSupabaseConfigured
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {isSupabaseConfigured ? (
                <>
                  <Cloud className="w-3.5 h-3.5" />
                  Supabase Sync
                </>
              ) : (
                <>
                  <CloudOff className="w-3.5 h-3.5" />
                  Mode Lokal
                </>
              )}
            </div>

            {authEmail ? (
              <div className="flex items-center gap-1.5">
                <span
                  title={authEmail}
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-200 max-w-[140px] truncate"
                >
                  <UserCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{authEmail.split('@')[0]}</span>
                </span>
                <button
                  onClick={handleLogout}
                  title="Keluar Akun"
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Keluar</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition shadow-sm"
              >
                <LogIn className="w-3.5 h-3.5" />
                Masuk / Daftar
              </button>
            )}
          </div>
        </div>

        {/* Mobile Bottom-style Subnav inside Header */}
        <div className="md:hidden flex items-center gap-1 px-3 pb-2 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 transition ${
                activeView === item.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeView === 'dashboard' && (
          <DashboardView
            profile={profile}
            sessions={sessions}
            trapDeck={trapDeck}
            onNavigate={setActiveView}
            onStartCat={handleStartCat}
            onUpdateName={handleUpdateName}
            onChangeFormation={handleChangeFormation}
          />
        )}

        {activeView === 'beginner' && (
          <BeginnerPathView
            questions={questions}
            progress={beginnerProgress}
            targetFormation={profile.target_formation}
            onUpdateProgress={(next) => {
              setBeginnerProgress(next);
              void saveBeginnerProgress(next);
            }}
            onEarnXp={(xp) => handleEarnXp(xp)}
            onStartCat={handleStartCat}
          />
        )}

        {activeView === 'tutorial' && (
          <TutorialHub
            questions={questions}
            onEarnXp={(xp, markQuest) =>
              handleEarnXp(
                xp,
                markQuest ? 'completedTutorialOrGame' : undefined
              )
            }
          />
        )}

        {activeView === 'cat' && (
          <CatSimulator
            profile={profile}
            questions={questions}
            initialMode={pendingCatMode}
            onClearInitialMode={() => setPendingCatMode(null)}
            onCompleteExam={handleCompleteExam}
          />
        )}

        {activeView === 'minigames' && (
          <MiniGamesHub onEarnXp={handleEarnXp} />
        )}

        {activeView === 'analytics' && (
          <PostExamAnalytics
            sessions={sessions}
            questions={questions}
            trapDeck={trapDeck}
            onToggleMastered={handleToggleMastered}
          />
        )}
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={(msg) => {
          showToast(msg);
          void loadAllData();
        }}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 flex items-center gap-2 text-xs font-semibold">
          <Sparkles className="w-4 h-4 text-amber-400" />
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
