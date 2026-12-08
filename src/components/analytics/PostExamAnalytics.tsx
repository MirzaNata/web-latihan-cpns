import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  Layers,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { ExamSession, Question, TrapDeckItem } from '../../types';

interface PostExamAnalyticsProps {
  sessions: ExamSession[];
  questions: Question[];
  trapDeck: TrapDeckItem[];
  onToggleMastered: (questionId: string, isMastered: boolean) => void;
}

export const PostExamAnalytics: React.FC<PostExamAnalyticsProps> = ({
  sessions,
  questions,
  trapDeck,
  onToggleMastered,
}) => {
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(
    sessions[0]?.id ?? null
  );
  const [inspectedQuestionId, setInspectedQuestionId] = useState<string | null>(
    null
  );
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState(false);
  const [showMastered, setShowMastered] = useState(false);

  const questionMap = useMemo(() => {
    const map = new Map<string, Question>();
    for (const q of questions) {
      map.set(q.id, q);
    }
    return map;
  }, [questions]);

  const activeSession = useMemo(() => {
    if (sessions.length === 0) return null;
    return sessions.find((s) => s.id === selectedSessionId) ?? sessions[0];
  }, [sessions, selectedSessionId]);

  const filteredTraps = useMemo(() => {
    return trapDeck.filter((t) =>
      showMastered ? t.is_mastered : !t.is_mastered
    );
  }, [trapDeck, showMastered]);

  const safeFlashIndex =
    filteredTraps.length > 0 ? flashcardIndex % filteredTraps.length : 0;
  const currentTrap = filteredTraps[safeFlashIndex];
  const currentTrapQuestion = currentTrap
    ? questionMap.get(currentTrap.question_id)
    : undefined;

  const avgSecondsPerQuestion = useMemo(() => {
    if (!activeSession || activeSession.question_logs.length === 0) return 0;
    const total = activeSession.question_logs.reduce(
      (acc, l) => acc + l.time_spent_seconds,
      0
    );
    return Math.round(total / activeSession.question_logs.length);
  }, [activeSession]);

  const inspectedLog = activeSession?.question_logs.find(
    (l) => l.question_id === inspectedQuestionId
  );
  const inspectedQuestion = inspectedQuestionId
    ? questionMap.get(inspectedQuestionId)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-rose-50 text-rose-600">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Evaluasi Cerdas, Heatmap & Dek Soal Jebakan
            </h1>
            <p className="text-sm text-slate-500">
              Diagnosa akurasi dan kecepatan per nomor soal, serta ulangi soal salah/lambat via Flashcard.
            </p>
          </div>
        </div>

        {sessions.length > 0 && (
          <select
            value={activeSession?.id ?? ''}
            onChange={(e) => {
              setSelectedSessionId(e.target.value);
              setInspectedQuestionId(null);
            }}
            className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-medium text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {sessions.map((s, idx) => (
              <option key={s.id} value={s.id}>
                Sesi #{sessions.length - idx} •{' '}
                {s.mode === 'SKD_FULL'
                  ? 'SKD Full'
                  : s.mode === 'SKB_FULL'
                  ? 'SKB Kemenkum'
                  : 'Sprint Harian'}{' '}
                ({new Date(s.created_at).toLocaleDateString('id-ID')})
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Post-Exam Report & Heatmap */}
      {activeSession ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Score Summary */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Laporan Kelulusan</h2>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  activeSession.is_passed_pg
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-rose-100 text-rose-700'
                }`}
              >
                {activeSession.is_passed_pg
                  ? 'LULUS PASSING GRADE'
                  : 'BELUM LULUS PG'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-100">
                <div className="text-xs text-blue-700 font-medium">Skor TWK</div>
                <div className="text-2xl font-bold text-blue-950">
                  {activeSession.score_twk}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100">
                <div className="text-xs text-indigo-700 font-medium">
                  Skor TIU
                </div>
                <div className="text-2xl font-bold text-indigo-950">
                  {activeSession.score_tiu}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-violet-50 border border-violet-100">
                <div className="text-xs text-violet-700 font-medium">
                  Skor TKP
                </div>
                <div className="text-2xl font-bold text-violet-950">
                  {activeSession.score_tkp}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-100">
                <div className="text-xs text-emerald-700 font-medium">
                  Skor SKB
                </div>
                <div className="text-2xl font-bold text-emerald-950">
                  {activeSession.score_skb}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-slate-700">
                <Clock className="w-4 h-4 text-slate-500" />
                Rata-rata waktu per soal:
              </div>
              <strong className="text-slate-900">
                {avgSecondsPerQuestion} detik
              </strong>
            </div>
          </div>

          {/* Diagnostic Heatmap */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4">
            <div>
              <h2 className="font-bold text-slate-900">
                Heatmap Kecepatan & Akurasi Soal
              </h2>
              <p className="text-xs text-slate-500">
                Klik nomor soal untuk memeriksa trik cepatnya.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-slate-600 pb-3 border-b border-slate-100">
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block" />
                Benar & Cepat (&lt; 45s / Normal)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-amber-500 inline-block" />
                Benar tapi Lambat (&gt; 75s)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-rose-600 inline-block" />
                Salah / Skor Kurang
              </span>
            </div>

            <div className="grid grid-cols-6 sm:grid-cols-10 gap-2">
              {activeSession.question_logs.map((log, idx) => {
                const q = questionMap.get(log.question_id);
                const isRight =
                  q?.category === 'TKP'
                    ? log.score_earned >= 4
                    : log.score_earned === 5;
                const isSlow = log.time_spent_seconds > 75;

                let colorCls = 'bg-rose-600 hover:bg-rose-700';
                if (isRight && isSlow) {
                  colorCls = 'bg-amber-500 hover:bg-amber-600';
                } else if (isRight) {
                  colorCls = 'bg-emerald-600 hover:bg-emerald-700';
                }

                return (
                  <button
                    key={log.question_id}
                    onClick={() => setInspectedQuestionId(log.question_id)}
                    title={`No. ${idx + 1} • ${log.time_spent_seconds}s`}
                    className={`h-10 rounded-lg text-white text-xs font-bold transition ${colorCls} ${
                      inspectedQuestionId === log.question_id
                        ? 'ring-2 ring-offset-2 ring-slate-900'
                        : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {inspectedQuestion && inspectedLog && (
              <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-700">
                    {inspectedQuestion.category} • {inspectedQuestion.sub_topic}
                  </span>
                  <span className="text-xs text-slate-600">
                    Waktu: <strong>{inspectedLog.time_spent_seconds}s</strong> •
                    Jawaban Anda:{' '}
                    <strong>{inspectedLog.selected_option ?? '-'}</strong> (Skor{' '}
                    {inspectedLog.score_earned})
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-900">
                  {inspectedQuestion.question_text}
                </p>
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                  <strong className="flex items-center gap-1 mb-0.5 text-emerald-800">
                    <Zap className="w-3.5 h-3.5" />
                    Trik Kilat:
                  </strong>
                  {inspectedQuestion.explanation_fast_trick}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200">
          <Award className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="font-bold text-slate-800">
            Belum Ada Riwayat Simulasi CAT
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Selesaikan minimal 1 simulasi CAT untuk melihat Laporan Kelulusan dan Heatmap diagnostik.
          </p>
        </div>
      )}

      {/* Dek Soal Jebakan (Flashcard Review) */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Review Kilat: Dek Soal Jebakan (Flashcard)
            </h2>
            <p className="text-xs text-slate-500">
              Soal yang dijawab salah atau terlalu lambat (&gt; 75 detik) otomatis masuk ke dek ini.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowMastered(false);
                setFlashcardIndex(0);
                setFlashcardFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                !showMastered
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              Perlu Diulang ({trapDeck.filter((t) => !t.is_mastered).length})
            </button>
            <button
              onClick={() => {
                setShowMastered(true);
                setFlashcardIndex(0);
                setFlashcardFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                showMastered
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              Sudah Dikuasai ({trapDeck.filter((t) => t.is_mastered).length})
            </button>
          </div>
        </div>

        {currentTrap && currentTrapQuestion ? (
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Kartu {safeFlashIndex + 1} dari {filteredTraps.length}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full font-bold ${
                  currentTrap.reason === 'WRONG_ANSWER'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {currentTrap.reason === 'WRONG_ANSWER' ? (
                  <span className="inline-flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Salah Jawab
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Terlalu Lambat (&gt;75s)
                  </span>
                )}
              </span>
            </div>

            <div className="p-6 rounded-2xl border-2 border-slate-200 bg-slate-50/70 space-y-4">
              <div className="text-xs font-bold text-indigo-700">
                {currentTrapQuestion.category} • {currentTrapQuestion.sub_topic}
              </div>

              {!flashcardFlipped ? (
                <>
                  <p className="text-base font-medium text-slate-900 leading-relaxed">
                    {currentTrapQuestion.question_text}
                  </p>
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <strong>Kata Kunci:</strong> {currentTrapQuestion.hint_keyword}
                  </div>
                  <button
                    onClick={() => setFlashcardFlipped(true)}
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition"
                  >
                    Balik Kartu & Lihat Trik Kilat
                  </button>
                </>
              ) : (
                <>
                  <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950">
                    <strong className="block mb-1 text-emerald-800">
                      Jawaban Terbaik:
                    </strong>
                    {(() => {
                      const best = currentTrapQuestion.options.reduce((a, b) =>
                        b.score > a.score ? b : a
                      );
                      return `${best.label}. ${best.text} (Skor ${best.score})`;
                    })()}
                  </div>

                  <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950">
                    <strong className="block mb-1">Trik Kilat:</strong>
                    {currentTrapQuestion.explanation_fast_trick}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <button
                      onClick={() => setFlashcardFlipped(false)}
                      className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Lihat Soal
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          onToggleMastered(
                            currentTrap.question_id,
                            !currentTrap.is_mastered
                          );
                          setFlashcardFlipped(false);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                          currentTrap.is_mastered
                            ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            : 'bg-emerald-600 text-white hover:bg-emerald-700'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {currentTrap.is_mastered
                          ? 'Kembalikan ke Review'
                          : 'Tandai Sudah Dikuasai'}
                      </button>

                      <button
                        onClick={() => {
                          setFlashcardFlipped(false);
                          setFlashcardIndex((i) => i + 1);
                        }}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                      >
                        Kartu Berikutnya →
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-xl bg-slate-50 border border-dashed border-slate-300 text-center text-sm text-slate-500">
            {showMastered
              ? 'Belum ada kartu yang ditandai sudah dikuasai.'
              : 'Mantap! Tidak ada soal jebakan yang perlu diulang saat ini.'}
          </div>
        )}
      </div>
    </div>
  );
};
