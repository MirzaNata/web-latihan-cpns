import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Edit3,
  Flame,
  Gamepad2,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  AppView,
  ExamMode,
  ExamSession,
  FORMATION_OPTIONS,
  PASSING_GRADES,
  RANK_TIERS,
  TargetFormation,
  TrapDeckItem,
  UserProfile,
} from '../../types';

interface DashboardViewProps {
  profile: UserProfile;
  sessions: ExamSession[];
  trapDeck: TrapDeckItem[];
  onNavigate: (view: AppView) => void;
  onStartCat: (mode: ExamMode) => void;
  onUpdateName: (name: string) => void;
  onChangeFormation: (formation: TargetFormation) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  sessions,
  trapDeck,
  onNavigate,
  onStartCat,
  onUpdateName,
  onChangeFormation,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.full_name);

  const currentTierIndex = RANK_TIERS.findIndex(
    (t) => t.rank === profile.current_rank
  );
  const currentTier = RANK_TIERS[Math.max(0, currentTierIndex)];
  const nextTier =
    currentTierIndex >= 0 && currentTierIndex < RANK_TIERS.length - 1
      ? RANK_TIERS[currentTierIndex + 1]
      : null;

  const progressPercent = nextTier
    ? Math.min(
        100,
        Math.round(
          ((profile.xp - currentTier.minXp) /
            (nextTier.minXp - currentTier.minXp)) *
            100
        )
      )
    : 100;

  // Compute average scores from sessions
  const skdSessions = sessions.filter(
    (s) => s.mode === 'SKD_FULL' || s.mode === 'DAILY_SPRINT'
  );
  const skbSessions = sessions.filter(
    (s) => s.mode === 'SKB_FULL' || s.mode === 'DAILY_SPRINT'
  );

  const avgTwk = skdSessions.length
    ? Math.round(
        skdSessions.reduce((acc, s) => acc + s.score_twk, 0) / skdSessions.length
      )
    : 0;
  const avgTiu = skdSessions.length
    ? Math.round(
        skdSessions.reduce((acc, s) => acc + s.score_tiu, 0) / skdSessions.length
      )
    : 0;
  const avgTkp = skdSessions.length
    ? Math.round(
        skdSessions.reduce((acc, s) => acc + s.score_tkp, 0) / skdSessions.length
      )
    : 0;
  const avgSkb = skbSessions.length
    ? Math.round(
        skbSessions.reduce((acc, s) => acc + s.score_skb, 0) / skbSessions.length
      )
    : 0;

  const passingMetrics = [
    {
      label: 'TWK',
      current: avgTwk,
      target: PASSING_GRADES.TWK,
      maxScale: 150,
      color: 'bg-blue-600',
    },
    {
      label: 'TIU',
      current: avgTiu,
      target: PASSING_GRADES.TIU,
      maxScale: 175,
      color: 'bg-indigo-600',
    },
    {
      label: 'TKP',
      current: avgTkp,
      target: PASSING_GRADES.TKP,
      maxScale: 225,
      color: 'bg-violet-600',
    },
    {
      label: 'SKB',
      current: avgSkb,
      target: PASSING_GRADES.SKB_TARGET,
      maxScale: 500,
      color: 'bg-emerald-600',
    },
  ];

  const unmasteredTraps = trapDeck.filter((t) => !t.is_mastered).length;
  const quest = profile.daily_quest;

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed) {
      onUpdateName(trimmed);
    }
    setEditingName(false);
  };

  return (
    <div className="space-y-6">
      {/* Hero & Rank Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white rounded-2xl p-6 shadow-lg border border-indigo-800/50">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <select
                    value={profile.target_formation}
                    onChange={(e) =>
                      onChangeFormation(e.target.value as TargetFormation)
                    }
                    aria-label="Pilih Target Formasi"
                    className="bg-transparent text-indigo-100 font-semibold focus:outline-none cursor-pointer"
                  >
                    {FORMATION_OPTIONS.map((opt) => (
                      <option
                        key={opt.id}
                        value={opt.id}
                        className="text-slate-900 bg-white"
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {editingName ? (
                <form onSubmit={handleSaveName} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-white/15 border border-white/30 text-white text-lg font-bold focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-xs font-semibold"
                  >
                    Simpan
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                    {profile.full_name}
                  </h1>
                  <button
                    onClick={() => {
                      setNameInput(profile.full_name);
                      setEditingName(true);
                    }}
                    title="Ubah Nama Peserta"
                    className="p-1.5 rounded-lg hover:bg-white/10 text-indigo-200 transition"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <p className="text-indigo-200 text-sm mt-1">
                {currentTier.description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2.5 text-center border border-white/10">
                <div className="flex items-center justify-center gap-1 text-amber-400 font-bold text-xl">
                  <Flame className="w-5 h-5 fill-amber-400" />
                  {profile.streak_days}
                </div>
                <div className="text-[11px] text-indigo-200 font-medium">
                  Hari Streak
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-2.5 text-center border border-white/10">
                <div className="text-emerald-300 font-bold text-xl">
                  {profile.xp.toLocaleString('id-ID')}
                </div>
                <div className="text-[11px] text-indigo-200 font-medium">
                  Total XP
                </div>
              </div>
            </div>
          </div>

          {/* Rank Progress Bar */}
          <div className="mt-6 bg-white/10 rounded-xl p-4 border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300" />
                <span className="text-sm font-semibold">
                  Pangkat Saat Ini:{' '}
                  <span className="text-amber-300">{profile.current_rank}</span>
                </span>
              </div>
              <span className="text-xs text-indigo-200">
                {nextTier
                  ? `${nextTier.minXp - profile.xp} XP lagi menuju ${nextTier.rank}`
                  : 'Pangkat Tertinggi Tercapai!'}
              </span>
            </div>

            <div className="w-full h-3 bg-slate-900/60 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {RANK_TIERS.map((tier) => {
                const isActive = tier.rank === profile.current_rank;
                const isUnlocked = profile.xp >= tier.minXp;
                return (
                  <span
                    key={tier.rank}
                    className={`text-[11px] px-2.5 py-0.5 rounded-full border transition ${
                      isActive
                        ? 'bg-amber-400 text-slate-900 border-amber-300 font-bold'
                        : isUnlocked
                        ? 'bg-white/15 text-white border-white/20'
                        : 'bg-white/5 text-indigo-300/60 border-white/10'
                    }`}
                  >
                    {tier.rank}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Daily Quest Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">Misi Harian</h2>
                  <p className="text-xs text-slate-500">
                    Sesi ringan 30–60 menit
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                +{[
                  quest?.completedSprint,
                  quest?.completedSpeedBlitz,
                  quest?.completedTutorialOrGame,
                ].filter(Boolean).length}
                /3 Selesai
              </span>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => onStartCat('DAILY_SPRINT')}
                className="w-full text-left flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition"
              >
                {quest?.completedSprint ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    1 Sesi Sprint Harian (30 Menit)
                  </div>
                  <div className="text-xs text-slate-500">
                    30 soal campuran TWK, TIU, TKP & SKB
                  </div>
                </div>
              </button>

              <button
                onClick={() => onNavigate('minigames')}
                className="w-full text-left flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition"
              >
                {quest?.completedSpeedBlitz ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    1 Ronde TIU Speed Blitz (60 Detik)
                  </div>
                  <div className="text-xs text-slate-500">
                    Latih kecepatan hitung & deret dengan combo XP
                  </div>
                </div>
              </button>

              <button
                onClick={() => onNavigate('tutorial')}
                className="w-full text-left flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition"
              >
                {quest?.completedTutorialOrGame ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-sm font-semibold text-slate-800">
                    Baca Buku Saku Trik Kilat
                  </div>
                  <div className="text-xs text-slate-500">
                    Buka minimal 1 latihan Progressive Hint
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Dek Soal Jebakan aktif:</span>
            <button
              onClick={() => onNavigate('analytics')}
              className="font-semibold text-rose-600 hover:underline"
            >
              {unmasteredTraps} soal perlu diulang →
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <button
          onClick={() => onStartCat('SKD_FULL')}
          className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
              <Play className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700">
              100 Menit
            </span>
          </div>
          <h3 className="font-bold text-slate-900">Try Out SKD Full</h3>
          <p className="text-xs text-slate-500 mt-1">
            Antarmuka CAT BKN asli (TWK, TIU, TKP) dengan pintasan keyboard.
          </p>
        </button>

        <button
          onClick={() => onStartCat('SKB_FULL')}
          className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-400 hover:shadow-md transition text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
              90 Menit
            </span>
          </div>
          <h3 className="font-bold text-slate-900">
            {profile.target_formation === 'KEMENKES_RADIOGRAFER'
              ? 'Try Out SKB Radiografer'
              : 'Try Out SKB Kemenkum'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {profile.target_formation === 'KEMENKES_RADIOGRAFER'
              ? 'Proteksi Radiasi, Fisika Eksposi, Teknik Radiografi & Tusi Kemenkes.'
              : 'Tata Naskah Dinas, Kearsipan, BMN & Tusi Kanwil Kemenkum.'}
          </p>
        </button>

        <button
          onClick={() => onNavigate('tutorial')}
          className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-400 hover:shadow-md transition text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
              3-Tahap Hint
            </span>
          </div>
          <h3 className="font-bold text-slate-900">Buku Saku Trik Kilat</h3>
          <p className="text-xs text-slate-500 mt-1">
            Materi ringkas pemula + petunjuk bertahap sebelum lihat jawaban.
          </p>
        </button>

        <button
          onClick={() => onNavigate('minigames')}
          className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-amber-400 hover:shadow-md transition text-left"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-700">
              3 Mini-Game
            </span>
          </div>
          <h3 className="font-bold text-slate-900">Arena Anti-Bosan</h3>
          <p className="text-xs text-slate-500 mt-1">
            TIU Speed Blitz, Meja Kerja Kanwil & TKP Flip Card Skor 5.
          </p>
        </button>
      </div>

      {/* Passing Grade Readiness Chart & Recent Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">
                  Ringkasan Kesiapan Passing Grade
                </h2>
                <p className="text-xs text-slate-500">
                  Perbandingan rata-rata skor Anda vs Ambang Batas Resmi BKN
                </p>
              </div>
            </div>
            <span className="text-xs text-slate-500">
              Berdasarkan {sessions.length} sesi simulasi
            </span>
          </div>

          <div className="space-y-4">
            {passingMetrics.map((m) => {
              const currentPct = Math.min(100, Math.round((m.current / m.maxScale) * 100));
              const targetPct = Math.min(100, Math.round((m.target / m.maxScale) * 100));
              const passed = m.current >= m.target;
              return (
                <div key={m.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800 w-10">
                        {m.label}
                      </span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                          m.current === 0
                            ? 'bg-slate-100 text-slate-500'
                            : passed
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {m.current === 0
                          ? 'Belum ada data'
                          : passed
                          ? 'Melampaui Target'
                          : 'Perlu Ditingkatkan'}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-slate-600">
                      Skor: <strong className="text-slate-900">{m.current}</strong> /{' '}
                      Target <strong className="text-indigo-700">{m.target}</strong>{' '}
                      <span className="text-slate-400">(Maks {m.maxScale})</span>
                    </div>
                  </div>
                  <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${m.color} rounded-full transition-all duration-500`}
                      style={{ width: `${currentPct}%` }}
                    />
                    <div
                      title={`Passing Grade: ${m.target}`}
                      className="absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10"
                      style={{ left: `${targetPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <span className="inline-block w-3 h-0.5 bg-rose-500" />
            Garis merah menandakan ambang batas Passing Grade SKD (TWK 65, TIU 80, TKP 166) & target aman SKB (350).
          </div>
        </div>

        {/* Analytics & Trap Deck Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Evaluasi & Dek Jebakan</h2>
                <p className="text-xs text-slate-500">
                  Heatmap kecepatan & flashcard review
                </p>
              </div>
            </div>

            {sessions.length > 0 ? (
              <div className="space-y-2.5">
                {sessions.slice(0, 3).map((s) => (
                  <div
                    key={s.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-800">
                        {s.mode === 'SKD_FULL'
                          ? 'Try Out SKD Full'
                          : s.mode === 'SKB_FULL'
                          ? 'Try Out SKB Kemenkum'
                          : 'Sprint Harian'}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {new Date(s.created_at).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        s.is_passed_pg
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {s.is_passed_pg ? 'LULUS PG' : 'BELUM PG'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center">
                <TrendingUp className="w-7 h-7 text-slate-400 mx-auto mb-2" />
                <p className="text-xs text-slate-600">
                  Belum ada riwayat simulasi. Mulai <strong>Sprint Harian</strong> untuk melihat heatmap analitik Anda!
                </p>
              </div>
            )}
          </div>

          <button
            onClick={() => onNavigate('analytics')}
            className="mt-4 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition"
          >
            Buka Analitik & Flashcard ({unmasteredTraps})
          </button>
        </div>
      </div>
    </div>
  );
};
