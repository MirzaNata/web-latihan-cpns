import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  CheckSquare,
  Clock,
  Compass,
  FileCheck2,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Target,
  Zap,
} from 'lucide-react';
import {
  BeginnerProgress,
  ExamMode,
  OptionLabel,
  PASSING_GRADES,
  Question,
  QuestionCategory,
  TargetFormation,
} from '../../types';
import { getSkbCategoryForFormation } from '../../lib/storage';

interface BeginnerPathViewProps {
  questions: Question[];
  progress: BeginnerProgress;
  targetFormation: TargetFormation;
  onUpdateProgress: (next: BeginnerProgress) => void;
  onEarnXp: (xp: number) => void;
  onStartCat: (mode: ExamMode) => void;
}

type BeginnerSubTab = 'roadmap' | 'glossary' | 'checklist';

interface RoadmapStageMeta {
  step: number;
  title: string;
  shortTitle: string;
  durationHint: string;
}

const ROADMAP_STAGES: RoadmapStageMeta[] = [
  {
    step: 1,
    title: 'Mengenal Aturan Main CAT BKN & Manajemen Waktu',
    shortTitle: 'Aturan CAT BKN',
    durationHint: '5 Menit',
  },
  {
    step: 2,
    title: 'Tes Diagnostik Awal Pemula (15 Soal Tanpa Timer)',
    shortTitle: 'Tes Diagnostik',
    durationHint: '10 Menit',
  },
  {
    step: 3,
    title: 'Dasar TKP: Cara Cepat Menemukan Jawaban Skor 5',
    shortTitle: 'Dasar TKP',
    durationHint: '5 Menit',
  },
  {
    step: 4,
    title: 'Dasar TIU: Pola Deret Angka & Silogisme Pemula',
    shortTitle: 'Dasar TIU',
    durationHint: '7 Menit',
  },
  {
    step: 5,
    title: 'Dasar TWK: Penalaran Kasus Pancasila & Integritas',
    shortTitle: 'Dasar TWK',
    durationHint: '5 Menit',
  },
  {
    step: 6,
    title: 'Pengenalan SKB Pengadministrasi Perkantoran Kemenkum',
    shortTitle: 'Dasar SKB Kemenkum',
    durationHint: '7 Menit',
  },
  {
    step: 7,
    title: 'Mode Latihan Terbimbing (10 Soal Tanpa Timer)',
    shortTitle: 'Latihan Terbimbing',
    durationHint: '10 Menit',
  },
  {
    step: 8,
    title: 'Siap Simulasi CAT: Tantangan Sprint Harian 30 Menit',
    shortTitle: 'Siap Simulasi CAT',
    durationHint: 'Siap Tempur!',
  },
];

const GLOSSARY_ITEMS = [
  {
    term: 'Passing Grade (Ambang Batas)',
    badge: 'Aturan SKD',
    desc: 'Nilai minimal yang wajib dipenuhi peserta pada setiap subtes SKD agar dinyatakan memenuhi syarat (TWK: 65, TIU: 80, TKP: 166). Jika satu subtes saja di bawah ambang batas, peserta otomatis gugur meski total nilai tinggi.',
  },
  {
    term: 'Perangkingan 3x Formasi',
    badge: 'Seleksi Lanjutan',
    desc: 'Peserta yang lolos Passing Grade SKD akan diperingkat berdasarkan total nilai SKD. Hanya peringkat teratas sebanyak maksimal 3 kali jumlah kebutuhan formasi yang berhak melaju ke tahap SKB.',
  },
  {
    term: 'Arsip Dinamis (Aktif & Inaktif)',
    badge: 'Kearsipan SKB',
    desc: 'Arsip yang digunakan secara langsung dalam kegiatan pencipta arsip. Arsip Aktif frekuensi penggunaannya masih tinggi/harian; Arsip Inaktif frekuensi penggunaannya sudah menurun dan disimpan di unit kearsipan.',
  },
  {
    term: 'Arsip Statis',
    badge: 'Kearsipan SKB',
    desc: 'Arsip yang dihasilkan pencipta arsip karena memiliki nilai guna kesejarahan, telah habis retensinya, dan berketerangan dipermanenkan setelah diverifikasi oleh lembaga kearsipan (ANRI/Daerah).',
  },
  {
    term: 'Tata Naskah Dinas',
    badge: 'Administrasi Kemenkum',
    desc: 'Pengelolaan informasi tertulis yang meliputi pengaturan jenis, format, penyiapan, pengamanan, pengabsahan, distribusi, dan penyimpanan naskah dinas resmi di lingkungan Kementerian Hukum.',
  },
  {
    term: 'Lembar Disposisi',
    badge: 'Persuratan Dinas',
    desc: 'Lembar petunjuk/arahan tertulis dari pimpinan (misalnya Kepala Kanwil atau Kabag TU) kepada pejabat atau pelaksana di bawahnya mengenai tindak lanjut penyelesaian suatu surat masuk.',
  },
  {
    term: 'Jadwal Retensi Arsip (JRA)',
    badge: 'Kearsipan SKB',
    desc: 'Daftar yang berisi jangka waktu penyimpanan minimal suatu jenis arsip serta rekomendasi penetapan nasib akhirnya: dimusnahkan, dinilai kembali, atau dipermanenkan.',
  },
  {
    term: 'Barang Milik Negara (BMN)',
    badge: 'Aset Kanwil',
    desc: 'Semua barang yang dibeli atau diperoleh atas beban APBN atau berasal dari perolehan lainnya yang sah, yang wajib diinventarisasi dan ditatausahakan secara tertib.',
  },
];

const CHECKLIST_GROUPS = [
  {
    id: 'berkas',
    title: 'Kelengkapan Berkas Administrasi (SSCASN)',
    items: [
      { id: 'doc_ktp', label: 'Scan KTP Elektronik asli & Kartu Keluarga (KK) terbaru' },
      { id: 'doc_ijazah', label: 'Scan Ijazah asli SLTA/SMK sederajat & Transkrip/Daftar Nilai' },
      { id: 'doc_foto', label: 'Pasfoto formal terbaru berlatar belakang merah sesuai ukuran SSCASN' },
      { id: 'doc_lamaran', label: 'Surat Lamaran & Surat Pernyataan format resmi Kemenkum (bermeterai)' },
      { id: 'doc_sscasn', label: 'Cek kesesuaian NIK, nama, dan tanggal lahir pada akun SSCASN' },
    ],
  },
  {
    id: 'hari_h',
    title: 'Persiapan Hari-H Tes CAT BKN',
    items: [
      { id: 'h_kartu', label: 'Cetak Kartu Tanda Peserta Ujian dari SSCASN & bawa KTP asli' },
      { id: 'h_pakaian', label: 'Siapkan kemeja putih polos, celana/rok kain hitam, & sepatu tertutup hitam' },
      { id: 'h_lokasi', label: 'Survei lokasi titik ujian BKN & hadir minimal 60–90 menit sebelum sesi' },
      { id: 'h_pin', label: 'Pahami alur registrasi PIN CAT BKN & aturan penitipan barang' },
      { id: 'h_strategi', label: 'Kuasa pintasan keyboard (A-E / 1-5 & Enter) serta target < 50 detik/soal' },
    ],
  },
];

const CATEGORY_NAMES: Record<QuestionCategory, string> = {
  TWK: 'TWK (Wawasan Kebangsaan)',
  TIU: 'TIU (Intelegensia Umum)',
  TKP: 'TKP (Karakteristik Pribadi)',
  SKB_KEMENKUM: 'SKB Kemenkum',
  SKB_RADIOGRAFER: 'SKB Radiografer Kemenkes',
};

export const BeginnerPathView: React.FC<BeginnerPathViewProps> = ({
  questions,
  progress,
  targetFormation,
  onUpdateProgress,
  onEarnXp,
  onStartCat,
}) => {
  const skbCategory = getSkbCategoryForFormation(targetFormation);
  const [subTab, setSubTab] = useState<BeginnerSubTab>('roadmap');
  const [viewingStep, setViewingStep] = useState<number>(progress.activeStep);

  // Stage 2: 15-question Diagnostic Test state
  const diagnosticQuestions = useMemo(() => {
    const twk = questions.filter((q) => q.category === 'TWK').slice(0, 4);
    const tiu = questions.filter((q) => q.category === 'TIU').slice(0, 4);
    const tkp = questions.filter((q) => q.category === 'TKP').slice(0, 4);
    const skb = questions.filter((q) => q.category === skbCategory).slice(0, 3);
    return [...twk, ...tiu, ...tkp, ...skb];
  }, [questions, skbCategory]);

  const [diagIndex, setDiagIndex] = useState(0);
  const [diagAnswers, setDiagAnswers] = useState<Record<string, OptionLabel>>({});

  // Stage 7: 10-question Guided Practice state
  const guidedQuestions = useMemo(() => {
    const twk = questions.filter((q) => q.category === 'TWK').slice(4, 7);
    const tiu = questions.filter((q) => q.category === 'TIU').slice(4, 7);
    const tkp = questions.filter((q) => q.category === 'TKP').slice(4, 6);
    const skb = questions.filter((q) => q.category === skbCategory).slice(3, 5);
    return [...twk, ...tiu, ...tkp, ...skb];
  }, [questions, skbCategory]);

  const [guidedIndex, setGuidedIndex] = useState(0);
  const [guidedAnswers, setGuidedAnswers] = useState<Record<string, OptionLabel>>({});

  // Stage 1 interactive time calculator state
  const [skdMinutes, setSkdMinutes] = useState({ twk: 25, tiu: 40, tkp: 35 });

  const highestUnlockedStep = useMemo(() => {
    if (progress.completedSteps.length === 0) return 1;
    const maxDone = Math.max(...progress.completedSteps);
    return Math.min(8, maxDone + 1);
  }, [progress.completedSteps]);

  const getStepStatus = (step: number): 'done' | 'active' | 'locked' => {
    if (progress.completedSteps.includes(step)) return 'done';
    if (step <= highestUnlockedStep) return 'active';
    return 'locked';
  };

  const handleCompleteStep = (step: number) => {
    const alreadyDone = progress.completedSteps.includes(step);
    const nextCompleted = alreadyDone
      ? progress.completedSteps
      : [...progress.completedSteps, step].sort((a, b) => a - b);
    const nextStep = Math.min(8, step + 1);

    onUpdateProgress({
      ...progress,
      completedSteps: nextCompleted,
      activeStep: nextStep,
    });

    if (!alreadyDone) {
      onEarnXp(step === 8 ? 50 : 20);
    }
    if (step < 8) {
      setViewingStep(nextStep);
    }
  };

  const handleFinishDiagnostic = () => {
    const cats: QuestionCategory[] = ['TWK', 'TIU', 'TKP', skbCategory];
    const accuracyByCategory = {
      TWK: 0,
      TIU: 0,
      TKP: 0,
      SKB_KEMENKUM: 0,
      SKB_RADIOGRAFER: 0,
    } as Record<QuestionCategory, number>;

    let weakest: QuestionCategory = 'TIU';
    let lowestPct = 101;

    for (const cat of cats) {
      const catQs = diagnosticQuestions.filter((q) => q.category === cat);
      const maxPossible = catQs.length * 5;
      const earned = catQs.reduce((sum, q) => {
        const picked = diagAnswers[q.id];
        const opt = q.options.find((o) => o.label === picked);
        return sum + (opt?.score ?? 0);
      }, 0);
      const pct = maxPossible > 0 ? Math.round((earned / maxPossible) * 100) : 0;
      accuracyByCategory[cat] = pct;
      if (pct < lowestPct) {
        lowestPct = pct;
        weakest = cat;
      }
    }

    onUpdateProgress({
      ...progress,
      diagnosticResult: {
        weakestCategory: weakest,
        accuracyByCategory,
        completedAt: new Date().toISOString(),
      },
    });
  };

  const handleToggleChecklist = (itemId: string) => {
    const nextChecklist = {
      ...progress.checklist,
      [itemId]: !progress.checklist[itemId],
    };
    onUpdateProgress({
      ...progress,
      checklist: nextChecklist,
    });
  };

  const totalChecklistItems = CHECKLIST_GROUPS.reduce(
    (sum, g) => sum + g.items.length,
    0
  );
  const completedChecklistCount = CHECKLIST_GROUPS.reduce(
    (sum, g) => sum + g.items.filter((i) => progress.checklist[i.id]).length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Jalur Pemula CPNS Kemenkum
              </h1>
              <p className="text-sm text-slate-500">
                Panduan terstruktur dari nol hingga siap simulasi CAT BKN, lengkap dengan glosarium & checklist berkas.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              Roadmap: {progress.completedSteps.length} / 8 Tahap
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700">
              Checklist: {completedChecklistCount} / {totalChecklistItems}
            </div>
          </div>
        </div>

        {/* Sub-navigation tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => setSubTab('roadmap')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
              subTab === 'roadmap'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Target className="w-4 h-4" />
            Roadmap 8 Tahap
          </button>
          <button
            onClick={() => setSubTab('glossary')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
              subTab === 'glossary'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            Glosarium Pemula
          </button>
          <button
            onClick={() => setSubTab('checklist')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
              subTab === 'checklist'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileCheck2 className="w-4 h-4" />
            Checklist Persiapan CPNS
          </button>
        </div>
      </div>

      {/* =========================================================
          SUBTAB 1: 8-STEP LEARNING ROADMAP
         ========================================================= */}
      {subTab === 'roadmap' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Stepper List */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-5 shadow-sm border border-slate-200 h-fit space-y-2.5">
            <h2 className="font-bold text-slate-900 text-sm mb-3">
              Peta Belajar 8 Tahap
            </h2>
            {ROADMAP_STAGES.map((stage) => {
              const status = getStepStatus(stage.step);
              const isViewing = viewingStep === stage.step;
              return (
                <button
                  key={stage.step}
                  disabled={status === 'locked'}
                  onClick={() => setViewingStep(stage.step)}
                  className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between gap-3 ${
                    isViewing
                      ? 'border-indigo-500 bg-indigo-50/70 ring-1 ring-indigo-500'
                      : status === 'locked'
                      ? 'border-slate-100 bg-slate-50 text-slate-400 cursor-not-allowed'
                      : 'border-slate-200 hover:border-indigo-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        status === 'done'
                          ? 'bg-emerald-600 text-white'
                          : status === 'active'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {status === 'done' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : status === 'locked' ? (
                        <Lock className="w-3.5 h-3.5" />
                      ) : (
                        stage.step
                      )}
                    </div>
                    <div className="truncate">
                      <div className="text-xs font-bold text-slate-900 truncate">
                        Tahap {stage.step}: {stage.shortTitle}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {status === 'done'
                          ? 'Selesai'
                          : status === 'active'
                          ? 'Sedang Dipelajari'
                          : 'Terkunci'}{' '}
                        • {stage.durationHint}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Stage Content */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                  Tahap {viewingStep} dari 8
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                  {ROADMAP_STAGES[viewingStep - 1].title}
                </h2>
              </div>
              {progress.completedSteps.includes(viewingStep) && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Selesai
                </span>
              )}
            </div>

            {/* TAHAP 1: Aturan Main CAT BKN & Manajemen Waktu */}
            {viewingStep === 1 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="text-xs font-bold text-blue-700">
                      TWK (30 Soal)
                    </div>
                    <div className="text-xl font-extrabold text-blue-950 mt-1">
                      PG: {PASSING_GRADES.TWK}
                    </div>
                    <div className="text-[11px] text-blue-800 mt-1">
                      Benar = +5 • Salah = 0
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                    <div className="text-xs font-bold text-indigo-700">
                      TIU (35 Soal)
                    </div>
                    <div className="text-xl font-extrabold text-indigo-950 mt-1">
                      PG: {PASSING_GRADES.TIU}
                    </div>
                    <div className="text-[11px] text-indigo-800 mt-1">
                      Benar = +5 • Salah = 0
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-violet-50 border border-violet-100">
                    <div className="text-xs font-bold text-violet-700">
                      TKP (45 Soal)
                    </div>
                    <div className="text-xl font-extrabold text-violet-950 mt-1">
                      PG: {PASSING_GRADES.TKP}
                    </div>
                    <div className="text-[11px] text-violet-800 mt-1">
                      Skor bertingkat 1 s.d. 5 (tidak ada 0)
                    </div>
                  </div>
                </div>

                {/* Interactive Time Budget Simulator */}
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Clock className="w-4 h-4 text-indigo-600" />
                      Strategi Alokasi Waktu SKD (Total 100 Menit untuk 110 Soal)
                    </h3>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        skdMinutes.twk + skdMinutes.tiu + skdMinutes.tkp === 100
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      Total: {skdMinutes.twk + skdMinutes.tiu + skdMinutes.tkp}{' '}
                      Menit
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        TWK: {skdMinutes.twk} menit (
                        {Math.round((skdMinutes.twk * 60) / 30)}s/soal)
                      </label>
                      <input
                        type="range"
                        min={15}
                        max={40}
                        value={skdMinutes.twk}
                        onChange={(e) =>
                          setSkdMinutes((p) => ({
                            ...p,
                            twk: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-blue-600"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        TIU: {skdMinutes.tiu} menit (
                        {Math.round((skdMinutes.tiu * 60) / 35)}s/soal)
                      </label>
                      <input
                        type="range"
                        min={25}
                        max={55}
                        value={skdMinutes.tiu}
                        onChange={(e) =>
                          setSkdMinutes((p) => ({
                            ...p,
                            tiu: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-indigo-600"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        TKP: {skdMinutes.tkp} menit (
                        {Math.round((skdMinutes.tkp * 60) / 45)}s/soal)
                      </label>
                      <input
                        type="range"
                        min={20}
                        max={45}
                        value={skdMinutes.tkp}
                        onChange={(e) =>
                          setSkdMinutes((p) => ({
                            ...p,
                            tkp: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-violet-600"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>Aturan Emas:</strong> Tidak ada pengurangan nilai (minus). Jangan pernah kosongkan jawaban! Jika soal TIU hitungan terasa macet &gt; 60 detik, klik <em>Lewatkan Soal</em> dan lanjut dulu.
                  </p>
                </div>
              </div>
            )}

            {/* TAHAP 2: Tes Diagnostik Awal Pemula (15 Soal Tanpa Timer) */}
            {viewingStep === 2 && (
              <div className="space-y-5">
                {progress.diagnosticResult ? (
                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-indigo-50 border border-indigo-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-indigo-950">
                          Hasil Tes Diagnostik Anda
                        </h3>
                        <button
                          onClick={() => {
                            setDiagIndex(0);
                            setDiagAnswers({});
                            onUpdateProgress({
                              ...progress,
                              diagnosticResult: null,
                            });
                          }}
                          className="text-xs font-semibold text-indigo-700 hover:underline inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Ulangi Diagnostik
                        </button>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {(['TWK', 'TIU', 'TKP', skbCategory] as QuestionCategory[]).map((cat) => {
                          const pct =
                            progress.diagnosticResult!.accuracyByCategory[cat] ?? 0;
                          const isWeakest =
                            progress.diagnosticResult!.weakestCategory === cat;
                          return (
                            <div
                              key={cat}
                              className={`p-3 rounded-xl border ${
                                isWeakest
                                  ? 'bg-rose-50 border-rose-300'
                                  : 'bg-white border-indigo-100'
                              }`}
                            >
                              <div className="text-[11px] font-bold text-slate-600">
                                {cat === 'SKB_KEMENKUM' ? 'SKB' : cat}
                              </div>
                              <div className="text-xl font-extrabold text-slate-900">
                                {pct}%
                              </div>
                              {isWeakest && (
                                <span className="text-[10px] font-bold text-rose-600">
                                  Perlu Prioritas
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-xs text-indigo-900">
                        Subtes terlemah Anda saat ini:{' '}
                        <strong>
                          {
                            CATEGORY_NAMES[
                              progress.diagnosticResult.weakestCategory
                            ]
                          }
                        </strong>
                        . Tahap 3–6 akan membantu memperkuat fondasi semua subtes tersebut.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>
                        Soal Diagnostik{' '}
                        <strong>
                          {diagIndex + 1} / {diagnosticQuestions.length}
                        </strong>{' '}
                        • Tanpa Timer
                      </span>
                      <span>
                        Terjawab: {Object.keys(diagAnswers).length} /{' '}
                        {diagnosticQuestions.length}
                      </span>
                    </div>

                    {diagnosticQuestions[diagIndex] && (
                      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                        <span className="inline-block px-2.5 py-0.5 rounded bg-slate-900 text-white text-[11px] font-bold">
                          {diagnosticQuestions[diagIndex].category} •{' '}
                          {diagnosticQuestions[diagIndex].sub_topic}
                        </span>
                        <p className="text-sm font-medium text-slate-900 leading-relaxed">
                          {diagnosticQuestions[diagIndex].question_text}
                        </p>
                        <div className="space-y-2">
                          {diagnosticQuestions[diagIndex].options.map((opt) => {
                            const selected =
                              diagAnswers[diagnosticQuestions[diagIndex].id] ===
                              opt.label;
                            return (
                              <button
                                key={opt.label}
                                onClick={() =>
                                  setDiagAnswers((prev) => ({
                                    ...prev,
                                    [diagnosticQuestions[diagIndex].id]:
                                      opt.label,
                                  }))
                                }
                                className={`w-full text-left px-4 py-2.5 rounded-lg border text-xs sm:text-sm transition flex items-start gap-2.5 ${
                                  selected
                                    ? 'bg-indigo-50 border-indigo-600 text-indigo-950 font-medium'
                                    : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-800'
                                }`}
                              >
                                <span className="font-bold">{opt.label}.</span>
                                <span>{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <button
                            disabled={diagIndex === 0}
                            onClick={() => setDiagIndex((i) => i - 1)}
                            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold disabled:opacity-40"
                          >
                            ← Sebelumnya
                          </button>
                          {diagIndex < diagnosticQuestions.length - 1 ? (
                            <button
                              onClick={() => setDiagIndex((i) => i + 1)}
                              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold"
                            >
                              Berikutnya →
                            </button>
                          ) : (
                            <button
                              onClick={handleFinishDiagnostic}
                              className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                            >
                              Lihat Hasil Diagnostik
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TAHAP 3: Dasar TKP */}
            {viewingStep === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  Pada TKP, semua opsi bernilai 1–5. Anda tidak perlu menghafal pasal—cukup kenali <strong>sikap ASN ideal</strong> untuk meraih skor 5 secara konsisten:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1">
                    <strong className="text-emerald-900 block">
                      Pelayanan Publik
                    </strong>
                    <span className="text-emerald-800">
                      Pilih kalimat paling ramah, solutif, dan memandu pemohon hingga tuntas tanpa melempar tanggung jawab.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs space-y-1">
                    <strong className="text-sky-900 block">
                      TIK & Digitalisasi
                    </strong>
                    <span className="text-sky-800">
                      Selalu dukung penggunaan aplikasi e-Office baru, buat panduan bagi rekan senior, dan lapor tim IT jika ada indikasi phishing.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs space-y-1">
                    <strong className="text-indigo-900 block">
                      Profesionalisme
                    </strong>
                    <span className="text-indigo-800">
                      Dahulukan tugas dinas mendesak, akui jika keliru, dan segera ajukan perbaikan sesuai prosedur resmi.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-1">
                    <strong className="text-amber-900 block">
                      Jejaring & Sosial Budaya
                    </strong>
                    <span className="text-amber-800">
                      Komunikasi proaktif lintas unit, hormati keberagaman daerah penempatan, dan terima keputusan rapat dengan lapang dada.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAHAP 4: Dasar TIU */}
            {viewingStep === 4 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  TIU sering menjadi momok karena waktu habis di soal hitungan. Kuasai 2 pola paling sering keluar terlebih dahulu:
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs text-slate-800">
                  <div>
                    <strong className="text-indigo-700 block mb-1">
                      1. Silogisme 3 Detik
                    </strong>
                    <p>
                      • <strong>Semua + Sebagian = Sebagian</strong> (coret kata yang sama).
                      <br />• <strong>Jika P → Q</strong>, lalu terjadi <strong>Tidak Q</strong>, maka pasti <strong>Tidak P</strong> (Modus Tollens).
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200">
                    <strong className="text-indigo-700 block mb-1">
                      2. Deret Angka Pemula
                    </strong>
                    <p>
                      • Jika angka naik teratur: cek selisihnya (+3, +5, +7, ...).
                      <br />• Jika angka naik-turun drastis: pasti <strong>pola 2 larik</strong> (lompat 1 angka).
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAHAP 5: Dasar TWK */}
            {viewingStep === 5 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  TWK modern berfokus pada <strong>penalaran kasus</strong>, bukan sekadar hafalan tanggal sejarah.
                </p>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  <li className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <strong>Pancasila Sila ke-2 vs Sila ke-5:</strong> Sila ke-2 tentang kemanusiaan, empati, kesetaraan hak (misal antrean khusus disabilitas/lansia). Sila ke-5 tentang keadilan sosial & pemerataan fasilitas/ekonomi.
                  </li>
                  <li className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <strong>Integritas & Gratifikasi:</strong> Segala pemberian dari pemohon layanan (amplop, hadiah) wajib ditolak dengan sopan sambil menjelaskan layanan bebas pungli.
                  </li>
                  <li className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <strong>Netralitas ASN:</strong> Berlaku 24 jam termasuk di media sosial—tidak boleh unggah, share, like, atau komentar mendukung paslon Pilkada/Pemilu.
                  </li>
                </ul>
              </div>
            )}

            {/* TAHAP 6: Pengenalan SKB (Sesuai Formasi) */}
            {viewingStep === 6 && targetFormation === 'KEMENKES_RADIOGRAFER' && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  Sebagai calon <strong>Radiografer Terampil Kemenkes (Ditjen Kesehatan Primer &amp; Komunitas)</strong>, ada 4 pilar materi SKB yang wajib Anda kuasai:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      1. Proteksi Radiasi &amp; ALARA
                    </strong>
                    <span className="text-emerald-800">
                      Prinsip Waktu, Jarak, Shielding; NBD Pekerja Radiasi (20 mSv/thn) vs Umum (1 mSv/thn); serta pemakaian TLD Badge &amp; Apron Pb.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      2. Fisika Radiasi &amp; Faktor Eksposi
                    </strong>
                    <span className="text-emerald-800">
                      Peran kVp (daya tembus &amp; kontras), mAs (kuantitas &amp; densitas), serta fungsi Grid untuk menyerap radiasi hambur.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      3. Teknik Radiografi &amp; Keselamatan Pasien
                    </strong>
                    <span className="text-emerald-800">
                      Proyeksi Thoraks PA (FFD 150–180 cm), Abdomen Erect/LLD untuk pneumoperitoneum, serta skrining kehamilan pada wanita usia subur.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      4. Tusi Kemenkes (Kesprimkom)
                    </strong>
                    <span className="text-emerald-800">
                      Dukungan radiografi diagnostik dasar di layanan primer/komunitas (seperti skrining TB paru) secara bermutu dan aman.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {viewingStep === 6 && targetFormation !== 'KEMENKES_RADIOGRAFER' && (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  Sebagai calon <strong>Pengadministrasi Perkantoran Kanwil Kemenkum</strong>, ada 4 pilar materi SKB yang wajib Anda pahami:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      1. Tata Naskah Dinas
                    </strong>
                    <span className="text-emerald-800">
                      Kop surat resmi Kanwil, penomoran surat, Lembar Disposisi pimpinan, dan Tanda Tangan Elektronik (TTE).
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      2. Manajemen Kearsipan
                    </strong>
                    <span className="text-emerald-800">
                      Beda Arsip Aktif, Inaktif, dan Statis, serta Jadwal Retensi Arsip (JRA) untuk penyusutan/pemusnahan.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      3. Pengelolaan BMN
                    </strong>
                    <span className="text-emerald-800">
                      Inventarisasi aset kantor secara berkala & prosedur Penghapusan BMN untuk barang rusak berat.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <strong className="text-emerald-900 block mb-1">
                      4. Tusi Kanwil Kemenkum
                    </strong>
                    <span className="text-emerald-800">
                      Peran Bagian Tata Usaha & Umum vs Divisi Pelayanan Hukum (AHU & Kekayaan Intelektual).
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAHAP 7: Mode Latihan Terbimbing (10 Soal Tanpa Timer) */}
            {viewingStep === 7 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    Latihan Terbimbing{' '}
                    <strong>
                      {guidedIndex + 1} / {guidedQuestions.length}
                    </strong>{' '}
                    • Tanpa Timer
                  </span>
                  <span className="text-indigo-600 font-semibold">
                    Langsung tampilkan pembahasan setelah memilih
                  </span>
                </div>

                {guidedQuestions[guidedIndex] && (() => {
                  const q = guidedQuestions[guidedIndex];
                  const picked = guidedAnswers[q.id];
                  const pickedOpt = q.options.find((o) => o.label === picked);
                  const bestOpt = q.options.reduce((a, b) =>
                    b.score > a.score ? b : a
                  );
                  const isCorrect = picked
                    ? q.category === 'TKP'
                      ? (pickedOpt?.score ?? 0) >= 4
                      : pickedOpt?.score === 5
                    : false;

                  return (
                    <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                      <span className="inline-block px-2.5 py-0.5 rounded bg-indigo-600 text-white text-[11px] font-bold">
                        {q.category} • {q.sub_topic}
                      </span>
                      <p className="text-sm font-medium text-slate-900 leading-relaxed">
                        {q.question_text}
                      </p>

                      <div className="space-y-2">
                        {q.options.map((opt) => {
                          const isPicked = picked === opt.label;
                          const isBest = opt.label === bestOpt.label;
                          let cls =
                            'bg-white border-slate-200 hover:bg-slate-100 text-slate-800';
                          if (picked) {
                            if (isBest) {
                              cls =
                                'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                            } else if (isPicked) {
                              cls =
                                'bg-rose-50 border-rose-400 text-rose-900';
                            }
                          }
                          return (
                            <button
                              key={opt.label}
                              disabled={Boolean(picked)}
                              onClick={() =>
                                setGuidedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: opt.label,
                                }))
                              }
                              className={`w-full text-left px-4 py-2.5 rounded-lg border text-xs sm:text-sm transition flex items-start justify-between gap-2 ${cls}`}
                            >
                              <div className="flex items-start gap-2.5">
                                <span className="font-bold">{opt.label}.</span>
                                <span>{opt.text}</span>
                              </div>
                              {picked && (
                                <span className="text-[11px] font-bold shrink-0">
                                  Skor {opt.score}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {picked && (
                        <div className="space-y-2.5 pt-2">
                          <div
                            className={`p-3.5 rounded-xl border text-xs ${
                              isCorrect
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                                : 'bg-rose-50 border-rose-200 text-rose-950'
                            }`}
                          >
                            <div className="font-bold flex items-center gap-1.5 mb-1">
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                  Tepat! (Skor {pickedOpt?.score})
                                </>
                              ) : (
                                <>
                                  <AlertCircle className="w-4 h-4 text-rose-600" />
                                  Kurang Tepat (Skor {pickedOpt?.score}) — Jawaban terbaik: {bestOpt.label}
                                </>
                              )}
                            </div>
                            <p className="mb-2">{q.explanation_standard}</p>
                            <div className="p-2.5 rounded-lg bg-white/70 border border-current/15">
                              <strong className="inline-flex items-center gap-1 text-emerald-800">
                                <Zap className="w-3.5 h-3.5" />
                                Cara Kilat:
                              </strong>{' '}
                              {q.explanation_fast_trick}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <button
                              disabled={guidedIndex === 0}
                              onClick={() => setGuidedIndex((i) => i - 1)}
                              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold disabled:opacity-40"
                            >
                              ← Sebelumnya
                            </button>
                            {guidedIndex < guidedQuestions.length - 1 ? (
                              <button
                                onClick={() => setGuidedIndex((i) => i + 1)}
                                className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold"
                              >
                                Soal Berikutnya →
                              </button>
                            ) : (
                              <span className="text-xs font-bold text-emerald-700">
                                Semua 10 soal terbimbing selesai!
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* TAHAP 8: Siap Simulasi CAT */}
            {viewingStep === 8 && (
              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900 to-blue-900 text-white space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold text-amber-300">
                  <Sparkles className="w-4 h-4" />
                  Tahap Terakhir Jalur Pemula
                </div>
                <h3 className="text-xl font-bold">
                  Anda Siap Mencoba Simulasi CAT BKN!
                </h3>
                <p className="text-sm text-indigo-100 leading-relaxed">
                  Mulailah dengan <strong>Mode Sprint Harian (30 Menit)</strong> berisi 30 soal campuran untuk membiasakan diri dengan timer, matriks nomor Hijau/Merah, dan pintasan keyboard A–E / 1–5.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    onClick={() => {
                      handleCompleteStep(8);
                      onStartCat('DAILY_SPRINT');
                    }}
                    className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm inline-flex items-center gap-2 transition"
                  >
                    <Play className="w-4 h-4" />
                    Mulai Sprint Harian (30 Menit)
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Navigation & Complete Button */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                Progres otomatis tersimpan di perangkat Anda.
              </div>
              <button
                onClick={() => handleCompleteStep(viewingStep)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold inline-flex items-center gap-2 transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                {progress.completedSteps.includes(viewingStep)
                  ? viewingStep < 8
                    ? 'Lanjut ke Tahap Berikutnya'
                    : 'Tahap Sudah Selesai'
                  : viewingStep < 8
                  ? 'Tandai Selesai & Lanjut (+20 XP)'
                  : 'Selesaikan Jalur Pemula (+50 XP)'}
                {viewingStep < 8 && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          SUBTAB 2: GLOSARIUM SINGKAT PEMULA
         ========================================================= */}
      {subTab === 'glossary' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GLOSSARY_ITEMS.map((item) => (
            <div
              key={item.term}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-slate-900 text-base">
                  {item.term}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold shrink-0">
                  {item.badge}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================
          SUBTAB 3: CHECKLIST PERSIAPAN CPNS
         ========================================================= */}
      {subTab === 'checklist' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Progres Kelengkapan Persiapan CPNS
              </span>
              <span className="text-xs font-bold text-indigo-700">
                {completedChecklistCount} / {totalChecklistItems} Item Siap
              </span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{
                  width: `${Math.round(
                    (completedChecklistCount / totalChecklistItems) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CHECKLIST_GROUPS.map((group) => (
              <div
                key={group.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4"
              >
                <h3 className="font-bold text-slate-900 text-base">
                  {group.title}
                </h3>
                <div className="space-y-2.5">
                  {group.items.map((item) => {
                    const checked = Boolean(progress.checklist[item.id]);
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleToggleChecklist(item.id)}
                        className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-3 ${
                          checked
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                            : 'bg-slate-50/60 border-slate-200 hover:border-indigo-300 text-slate-800'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm ${
                            checked ? 'line-through text-slate-500' : ''
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
