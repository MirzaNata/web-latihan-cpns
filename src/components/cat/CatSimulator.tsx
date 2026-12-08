import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Keyboard,
  Play,
  ShieldCheck,
  SkipForward,
  User,
} from 'lucide-react';
import {
  ExamMode,
  ExamSession,
  OptionLabel,
  PASSING_GRADES,
  Question,
  QuestionLog,
  TrapReason,
  UserProfile,
} from '../../types';
import { buildExamQuestions } from '../../lib/storage';

interface CatSimulatorProps {
  profile: UserProfile;
  questions: Question[];
  initialMode: ExamMode | null;
  onClearInitialMode: () => void;
  onCompleteExam: (
    session: ExamSession,
    traps: Array<{ question_id: string; reason: TrapReason }>,
    xpEarned: number
  ) => void;
}

const MODE_CONFIG: Record<
  ExamMode,
  {
    title: string;
    subtitle: string;
    durationSeconds: number;
    targetCount: number;
    badge: string;
  }
> = {
  SKD_FULL: {
    title: 'Try Out SKD Full (CAT BKN)',
    subtitle: 'TWK, TIU & TKP berurutan • Target BKN: 110 Soal',
    durationSeconds: 100 * 60,
    targetCount: 110,
    badge: '100 Menit',
  },
  SKB_FULL: {
    title: 'Try Out SKB Kemenkum Full',
    subtitle: 'Pengadministrasi Perkantoran • Target BKN: 100 Soal',
    durationSeconds: 90 * 60,
    targetCount: 100,
    badge: '90 Menit',
  },
  DAILY_SPRINT: {
    title: 'Mode Sprint Harian (30 Menit)',
    subtitle: '30 Soal Campuran (TWK, TIU, TKP, SKB) untuk latihan rutin',
    durationSeconds: 30 * 60,
    targetCount: 30,
    badge: '30 Menit',
  },
};

const OPTION_LABELS: OptionLabel[] = ['A', 'B', 'C', 'D', 'E'];

function formatTimer(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export const CatSimulator: React.FC<CatSimulatorProps> = ({
  profile,
  questions,
  initialMode,
  onClearInitialMode,
  onCompleteExam,
}) => {
  const [activeMode, setActiveMode] = useState<ExamMode | null>(null);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionLabel>>({});
  const [timeSpentMap, setTimeSpentMap] = useState<Record<string, number>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [confirmFinish, setConfirmFinish] = useState(false);

  const hasSubmittedRef = useRef(false);

  const startExam = useCallback(
    (mode: ExamMode) => {
      const built = buildExamQuestions(
        mode,
        questions,
        profile.target_formation
      );
      setExamQuestions(built);
      setActiveMode(mode);
      setCurrentIndex(0);
      setAnswers({});
      setTimeSpentMap({});
      setRemainingSeconds(MODE_CONFIG[mode].durationSeconds);
      setConfirmFinish(false);
      hasSubmittedRef.current = false;
    },
    [profile.target_formation, questions]
  );

  useEffect(() => {
    if (initialMode) {
      startExam(initialMode);
      onClearInitialMode();
    }
  }, [initialMode, onClearInitialMode, startExam]);

  const submitExam = useCallback(() => {
    if (!activeMode || hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;

    const totalDuration =
      MODE_CONFIG[activeMode].durationSeconds - remainingSeconds;

    let scoreTwk = 0;
    let scoreTiu = 0;
    let scoreTkp = 0;
    let scoreSkb = 0;

    const logs: QuestionLog[] = [];
    const traps: Array<{ question_id: string; reason: TrapReason }> = [];

    for (const q of examQuestions) {
      const selected = answers[q.id] ?? null;
      const opt = selected
        ? q.options.find((o) => o.label === selected)
        : undefined;
      const scoreEarned = opt ? opt.score : 0;
      const timeSpent = timeSpentMap[q.id] ?? 0;

      if (q.category === 'TWK') scoreTwk += scoreEarned;
      else if (q.category === 'TIU') scoreTiu += scoreEarned;
      else if (q.category === 'TKP') scoreTkp += scoreEarned;
      else if (
        q.category === 'SKB_KEMENKUM' ||
        q.category === 'SKB_RADIOGRAFER'
      ) {
        scoreSkb += scoreEarned;
      }

      logs.push({
        question_id: q.id,
        selected_option: selected,
        score_earned: scoreEarned,
        time_spent_seconds: timeSpent,
      });

      const isWrong =
        q.category === 'TKP' ? scoreEarned < 4 : scoreEarned < 5;
      const isSlow = timeSpent > 75;

      if (isWrong) {
        traps.push({ question_id: q.id, reason: 'WRONG_ANSWER' });
      } else if (isSlow) {
        traps.push({ question_id: q.id, reason: 'SLOW_TIME' });
      }
    }

    // Evaluate Passing Grade (proportional if bank size < official target)
    const twkCount = examQuestions.filter((q) => q.category === 'TWK').length;
    const tiuCount = examQuestions.filter((q) => q.category === 'TIU').length;
    const tkpCount = examQuestions.filter((q) => q.category === 'TKP').length;
    const skbCount = examQuestions.filter(
      (q) =>
        q.category === 'SKB_KEMENKUM' || q.category === 'SKB_RADIOGRAFER'
    ).length;

    const pgTwk = twkCount > 0 ? Math.round((PASSING_GRADES.TWK / 30) * twkCount) : 0;
    const pgTiu = tiuCount > 0 ? Math.round((PASSING_GRADES.TIU / 35) * tiuCount) : 0;
    const pgTkp = tkpCount > 0 ? Math.round((PASSING_GRADES.TKP / 45) * tkpCount) : 0;
    const pgSkb = skbCount > 0 ? Math.round((PASSING_GRADES.SKB_TARGET / 100) * skbCount) : 0;

    let isPassedPg = false;
    if (activeMode === 'SKD_FULL') {
      isPassedPg = scoreTwk >= pgTwk && scoreTiu >= pgTiu && scoreTkp >= pgTkp;
    } else if (activeMode === 'SKB_FULL') {
      isPassedPg = scoreSkb >= pgSkb;
    } else {
      isPassedPg =
        scoreTwk >= pgTwk &&
        scoreTiu >= pgTiu &&
        scoreTkp >= pgTkp &&
        scoreSkb >= pgSkb;
    }

    const session: ExamSession = {
      id: crypto.randomUUID(),
      user_id: profile.id,
      mode: activeMode,
      score_twk: scoreTwk,
      score_tiu: scoreTiu,
      score_tkp: scoreTkp,
      score_skb: scoreSkb,
      is_passed_pg: isPassedPg,
      duration_seconds: Math.max(1, totalDuration),
      question_logs: logs,
      created_at: new Date().toISOString(),
    };

    const answeredCount = Object.keys(answers).length;
    const xpEarned = 30 + answeredCount * 3 + (isPassedPg ? 50 : 0);

    setActiveMode(null);
    onCompleteExam(session, traps, xpEarned);
  }, [
    activeMode,
    answers,
    examQuestions,
    onCompleteExam,
    profile.id,
    remainingSeconds,
    timeSpentMap,
  ]);

  // Countdown & silent per-question timer
  useEffect(() => {
    if (!activeMode || examQuestions.length === 0) return;

    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          submitExam();
          return 0;
        }
        return prev - 1;
      });

      const currentQ = examQuestions[currentIndex];
      if (currentQ) {
        setTimeSpentMap((prev) => ({
          ...prev,
          [currentQ.id]: (prev[currentQ.id] ?? 0) + 1,
        }));
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [activeMode, currentIndex, examQuestions, submitExam]);

  // Keyboard shortcuts: A-E / 1-5 to select, Enter to Save & Next
  useEffect(() => {
    if (!activeMode || examQuestions.length === 0) return;

    const currentQ = examQuestions[currentIndex];
    if (!currentQ) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = e.key.toUpperCase();
      const numMap: Record<string, OptionLabel> = {
        '1': 'A',
        '2': 'B',
        '3': 'C',
        '4': 'D',
        '5': 'E',
      };

      if (OPTION_LABELS.includes(key as OptionLabel)) {
        setAnswers((prev) => ({ ...prev, [currentQ.id]: key as OptionLabel }));
      } else if (numMap[key]) {
        setAnswers((prev) => ({ ...prev, [currentQ.id]: numMap[key] }));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentIndex < examQuestions.length - 1) {
          setCurrentIndex((i) => i + 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeMode, currentIndex, examQuestions]);

  // Mode Selection Screen
  if (!activeMode) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Simulasi Ujian CAT BKN Asli
              </h1>
              <p className="text-sm text-slate-500">
                Pilih mode simulasi. Timer otomatis berjalan, dukungan pintasan keyboard A–E / 1–5 & Enter, serta pelacak waktu per soal.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {(Object.keys(MODE_CONFIG) as ExamMode[]).map((mode) => {
            const cfg = MODE_CONFIG[mode];
            const availableCount = buildExamQuestions(
              mode,
              questions,
              profile.target_formation
            ).length;
            const title =
              mode === 'SKB_FULL' &&
              profile.target_formation === 'KEMENKES_RADIOGRAFER'
                ? 'Try Out SKB Radiografer Kemenkes'
                : cfg.title;
            const subtitle =
              mode === 'SKB_FULL' &&
              profile.target_formation === 'KEMENKES_RADIOGRAFER'
                ? 'Radiografer Terampil (Kemenkes) • Target BKN: 100 Soal'
                : cfg.subtitle;
            return (
              <div
                key={mode}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between hover:border-blue-400 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                      {cfg.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {availableCount} Soal Aktif
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                  <p className="text-sm text-slate-500 mt-1.5">{subtitle}</p>
                  {availableCount < cfg.targetCount && (
                    <p className="mt-3 text-[11px] bg-slate-50 text-slate-600 p-2.5 rounded-lg border border-slate-200">
                      Menggunakan {availableCount} soal dari Bank Soal saat ini (Passing Grade disesuaikan proporsional).
                    </p>
                  )}
                </div>

                <button
                  onClick={() => startExam(mode)}
                  className="mt-6 w-full py-3 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Play className="w-4 h-4" />
                  Mulai Simulasi CAT
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const currentQuestion = examQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const isLowTime = remainingSeconds <= 120;

  return (
    <div className="space-y-4">
      {/* Formal CAT BKN Header */}
      <div className="bg-slate-900 text-white rounded-xl px-5 py-3.5 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-sky-400" />
            <span className="text-sm font-semibold">{profile.full_name}</span>
          </div>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="text-xs sm:text-sm text-sky-300 font-medium">
            {MODE_CONFIG[activeMode].title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-mono text-base font-bold ${
              isLowTime
                ? 'bg-rose-600 text-white animate-pulse'
                : 'bg-slate-800 text-emerald-400 border border-slate-700'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTimer(remainingSeconds)}
          </div>

          <button
            onClick={() => setConfirmFinish(true)}
            className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 transition"
          >
            <Flag className="w-3.5 h-3.5" />
            Selesai Ujian
          </button>
        </div>
      </div>

      {/* Confirmation Banner */}
      {confirmFinish && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-amber-900 text-sm">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              Anda telah menjawab <strong>{answeredCount}</strong> dari{' '}
              <strong>{examQuestions.length}</strong> soal. Yakin ingin mengakhiri simulasi sekarang?
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setConfirmFinish(false)}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              Lanjut Mengerjakan
            </button>
            <button
              onClick={submitExam}
              className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
            >
              Ya, Kumpulkan Jawaban
            </button>
          </div>
        </div>
      )}

      {/* Main CAT Split Layout */}
      {currentQuestion && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Panel: Question & Options */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-300 shadow-sm p-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 mb-5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded bg-slate-900 text-white text-xs font-bold">
                    Soal No. {currentIndex + 1} / {examQuestions.length}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-blue-50 text-blue-800 text-xs font-semibold border border-blue-200">
                    {currentQuestion.category} • {currentQuestion.sub_topic}
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Keyboard className="w-3.5 h-3.5" />
                  Pintasan: A–E / 1–5 & Enter
                </div>
              </div>

              <p className="text-slate-900 text-base leading-relaxed font-medium mb-6">
                {currentQuestion.question_text}
              </p>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt) => {
                  const isSelected = answers[currentQuestion.id] === opt.label;
                  return (
                    <button
                      key={opt.label}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: opt.label,
                        }))
                      }
                      className={`w-full text-left px-4 py-3.5 rounded-lg border transition flex items-start gap-3 ${
                        isSelected
                          ? 'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-blue-700 text-white'
                            : 'bg-slate-100 text-slate-700 border border-slate-300'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span className="text-sm leading-snug">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => {
                  if (currentIndex < examQuestions.length - 1) {
                    setCurrentIndex((i) => i + 1);
                  }
                }}
                disabled={currentIndex >= examQuestions.length - 1}
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 text-slate-700 text-sm font-semibold flex items-center gap-2 transition"
              >
                <SkipForward className="w-4 h-4" />
                Lewatkan Soal
              </button>

              {currentIndex < examQuestions.length - 1 ? (
                <button
                  onClick={() => setCurrentIndex((i) => i + 1)}
                  className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center gap-2 transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Simpan dan Lanjutkan
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setConfirmFinish(true)}
                  className="px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold flex items-center gap-2 transition"
                >
                  <Flag className="w-4 h-4" />
                  Tinjau & Selesaikan Ujian
                </button>
              )}
            </div>
          </div>

          {/* Right Panel: Question Number Matrix (Hijau / Merah) */}
          <div className="lg:col-span-4 bg-white rounded-xl border border-slate-300 shadow-sm p-5 h-fit">
            <h3 className="font-bold text-slate-900 text-sm mb-3">
              Matriks Nomor Soal
            </h3>

            <div className="flex items-center gap-4 text-xs text-slate-600 mb-4 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block" />
                Dijawab ({answeredCount})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-rose-600 inline-block" />
                Belum ({examQuestions.length - answeredCount})
              </div>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {examQuestions.map((q, idx) => {
                const isAnswered = Boolean(answers[q.id]);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-lg text-xs font-bold text-white transition ${
                      isAnswered
                        ? 'bg-emerald-600 hover:bg-emerald-700'
                        : 'bg-rose-600 hover:bg-rose-700'
                    } ${
                      isCurrent
                        ? 'ring-2 ring-offset-2 ring-slate-900 scale-105'
                        : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
