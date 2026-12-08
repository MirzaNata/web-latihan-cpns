import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Flame,
  Gamepad2,
  RotateCcw,
  Sparkles,
  Timer,
  XCircle,
  Zap,
} from 'lucide-react';
import { DailyQuestProgress } from '../../types';

interface MiniGamesHubProps {
  onEarnXp: (
    xp: number,
    questKey?: keyof Omit<DailyQuestProgress, 'date'>
  ) => void;
}

type ActiveGame = 'blitz' | 'kanwil' | 'tkp_flip';

// ==========================================
// 1. TIU SPEED BLITZ DATA GENERATOR
// ==========================================
interface BlitzQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  tag: string;
}

function generateBlitzQuestion(): BlitzQuestion {
  const type = Math.floor(Math.random() * 3);
  if (type === 0) {
    // Hitung cepat / pecahan istimewa
    const presets: BlitzQuestion[] = [
      { prompt: '25% dari 160 = ...', options: ['30', '40', '45', '50'], correctIndex: 1, tag: 'Hitung Cepat' },
      { prompt: '12,5% dari 240 = ...', options: ['24', '30', '36', '40'], correctIndex: 1, tag: 'Pecahan Istimewa' },
      { prompt: '37,5% dari 80 = ...', options: ['25', '30', '35', '40'], correctIndex: 1, tag: 'Pecahan Istimewa' },
      { prompt: '75% dari 120 = ...', options: ['80', '85', '90', '95'], correctIndex: 2, tag: 'Hitung Cepat' },
      { prompt: '15 x 14 = ...', options: ['190', '200', '210', '220'], correctIndex: 2, tag: 'Perkalian Cepat' },
      { prompt: '18² - 12² = ...', options: ['160', '180', '200', '216'], correctIndex: 1, tag: 'Aljabar (a+b)(a-b)' },
    ];
    return presets[Math.floor(Math.random() * presets.length)];
  }
  if (type === 1) {
    // Deret angka
    const series: BlitzQuestion[] = [
      { prompt: 'Deret: 2, 6, 12, 20, 30, ...', options: ['40', '42', '44', '46'], correctIndex: 1, tag: 'Deret Angka' },
      { prompt: 'Deret: 5, 10, 20, 40, ...', options: ['60', '70', '80', '90'], correctIndex: 2, tag: 'Deret Angka' },
      { prompt: 'Deret: 3, 7, 11, 15, ...', options: ['18', '19', '20', '21'], correctIndex: 1, tag: 'Deret Angka' },
      { prompt: 'Deret: 100, 95, 85, 70, ...', options: ['50', '55', '60', '45'], correctIndex: 0, tag: 'Deret Angka' },
    ];
    return series[Math.floor(Math.random() * series.length)];
  }
  // Analogi kata
  const analogies: BlitzQuestion[] = [
    { prompt: 'ARSIP : MAP = SURAT : ...', options: ['PENA', 'AMPLOP', 'MEJA', 'CAP'], correctIndex: 1, tag: 'Analogi' },
    { prompt: 'HAKIM : PENGADILAN = DOKTER : ...', options: ['OBAT', 'RUMAH SAKIT', 'RESEP', 'PERAWAT'], correctIndex: 1, tag: 'Analogi' },
    { prompt: 'UNDANG-UNDANG : DPR = PERDA : ...', options: ['DPRD', 'PRESIDEN', 'CAMAT', 'LURAH'], correctIndex: 0, tag: 'Analogi' },
    { prompt: 'KERTAS : RIM = PAKAIAN : ...', options: ['KODI', 'LITER', 'GRAM', 'METER'], correctIndex: 0, tag: 'Analogi' },
  ];
  return analogies[Math.floor(Math.random() * analogies.length)];
}

// ==========================================
// 2. SIMULASI MEJA KERJA KANWIL KEMENKUM
// ==========================================
interface KanwilTask {
  id: string;
  sender: string;
  subject: string;
  detail: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const KANWIL_TASKS: KanwilTask[] = [
  {
    id: 'k1',
    sender: 'Bagian Kepegawaian Kanwil',
    subject: 'Daftar Hadir & Berkas Cuti Bulan Berjalan',
    detail: 'Dokumen ini masih digunakan setiap hari oleh Subbagian Kepegawaian untuk rekapitulasi tunjangan kinerja bulan ini.',
    question: 'Klasifikasi arsip yang paling tepat untuk dokumen tersebut adalah...',
    options: ['Arsip Aktif', 'Arsip Inaktif', 'Arsip Statis', 'Arsip Musnah'],
    correctIndex: 0,
    explanation: 'Frekuensi penggunaannya masih tinggi dan langsung dipakai operasional harian -> Arsip Aktif.',
  },
  {
    id: 'k2',
    sender: 'Notaris Wilayah Provinsi',
    subject: 'Permohonan Pelantikan & Pengawasan Majelis Notaris',
    detail: 'Surat resmi masuk melalui loket persuratan Kanwil Kemenkum.',
    question: 'Unit tujuan disposisi paling tepat di Kanwil Kemenkum adalah...',
    options: [
      'Divisi Pelayanan Hukum (Bidang AHU)',
      'Subbagian Keuangan & Perlengkapan',
      'Bagian Rumah Tangga & BMN',
      'Unit Layanan Kesehatan Kantor',
    ],
    correctIndex: 0,
    explanation: 'Kenotariatan dan badan hukum termasuk layanan Administrasi Hukum Umum (AHU) di Divisi Pelayanan Hukum.',
  },
  {
    id: 'k3',
    sender: 'Staf Magang Tata Usaha',
    subject: 'Draft Surat Undangan Rapat Eksternal',
    detail: 'Pada draft tertulis: Kop surat mencantumkan logo pribadi staf, tidak ada nomor surat, dan penutup ditandatangani tanpa stempel/TTE.',
    question: 'Kesalahan fatal Tata Naskah Dinas pada draft tersebut adalah...',
    options: [
      'Menggunakan kertas ukuran A4',
      'Kop tidak resmi, tanpa nomor registrasi surat, dan tanpa otentikasi pejabat/TTE',
      'Menyebutkan tanggal dan jam rapat',
      'Mencantumkan perihal undangan',
    ],
    correctIndex: 1,
    explanation: 'Surat dinas resmi wajib menggunakan kop instansi, nomor surat resmi, dan tanda tangan pejabat berwenang/TTE.',
  },
  {
    id: 'k4',
    sender: 'Arsiparis Kanwil',
    subject: 'Piagam Pendirian Kanwil Tahun 1978',
    detail: 'Dokumen memiliki nilai sejarah tinggi bagi instansi dan disimpan permanen di lembaga kearsipan.',
    question: 'Kategori arsip untuk piagam bersejarah tersebut adalah...',
    options: ['Arsip Aktif', 'Arsip Inaktif', 'Arsip Statis', 'Arsip Sementara'],
    correctIndex: 2,
    explanation: 'Arsip bernilai guna kesejarahan yang dipermanenkan setelah habis masa retensinya disebut Arsip Statis.',
  },
];

// ==========================================
// 3. TKP FLIP CARD SKOR 5
// ==========================================
interface TkpFlipScenario {
  id: string;
  aspect: string;
  scenario: string;
  options: Array<{
    label: string;
    text: string;
    score: number;
    reason: string;
  }>;
}

const TKP_FLIP_SCENARIOS: TkpFlipScenario[] = [
  {
    id: 'f1',
    aspect: 'Pelayanan Publik',
    scenario:
      'Loket layanan hampir tutup pukul 15.55 WIB, namun seorang pemohon dari luar kota datang terengah-engah membawa berkas legalisasi yang lengkap.',
    options: [
      {
        label: 'A',
        text: 'Menolak karena loket 5 menit lagi tutup.',
        score: 1,
        reason: 'Kurang berorientasi pada pelayanan prima masyarakat.',
      },
      {
        label: 'B',
        text: 'Menyuruhnya kembali besok pagi pukul 08.00.',
        score: 2,
        reason: 'Merugikan pemohon yang sudah jauh-jauh datang dengan berkas lengkap.',
      },
      {
        label: 'C',
        text: 'Tetap melayani dengan ramah hingga berkas terverifikasi tuntas.',
        score: 5,
        reason: 'Skor 5! Menunjukkan dedikasi tinggi, empati, dan pelayanan publik prima selama jam layanan masih berlangsung.',
      },
      {
        label: 'D',
        text: 'Menerima berkas tapi baru memprosesnya minggu depan.',
        score: 3,
        reason: 'Membantu menerima, namun menunda kepastian layanan.',
      },
    ],
  },
  {
    id: 'f2',
    aspect: 'TIK & Keamanan Data',
    scenario:
      'Aplikasi persuratan e-Office tiba-tiba mengalami gangguan jaringan saat pimpinan meminta pengiriman surat segera.',
    options: [
      {
        label: 'A',
        text: 'Berdiam diri menunggu jaringan pulih sendiri tanpa melapor.',
        score: 1,
        reason: 'Pasif dan menghambat tugas kedinasan.',
      },
      {
        label: 'B',
        text: 'Segera menghubungi tim IT untuk penanganan sekaligus menyiapkan alternatif pengiriman resmi sesuai arahan pimpinan.',
        score: 5,
        reason: 'Skor 5! Cepat tanggap, solutif, kolaboratif dengan tim IT, dan menjaga kelancaran tugas.',
      },
      {
        label: 'C',
        text: 'Mengeluh di grup kantor bahwa sistem IT selalu bermasalah.',
        score: 2,
        reason: 'Tidak solutif dan menurunkan moral kerja tim.',
      },
      {
        label: 'D',
        text: 'Mengirimkan dokumen rahasia lewat akun media sosial pribadi.',
        score: 3,
        reason: 'Berinisiatif, namun berisiko melanggar keamanan informasi negara.',
      },
    ],
  },
];

export const MiniGamesHub: React.FC<MiniGamesHubProps> = ({ onEarnXp }) => {
  const [activeGame, setActiveGame] = useState<ActiveGame>('blitz');

  // --- State: TIU Speed Blitz ---
  const [blitzRunning, setBlitzRunning] = useState(false);
  const [blitzTime, setBlitzTime] = useState(60);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzCombo, setBlitzCombo] = useState(0);
  const [blitzQ, setBlitzQ] = useState<BlitzQuestion>(() =>
    generateBlitzQuestion()
  );
  const [blitzFeedback, setBlitzFeedback] = useState<string | null>(null);
  const [blitzFinished, setBlitzFinished] = useState(false);

  // --- State: Meja Kerja Kanwil ---
  const [kanwilIdx, setKanwilIdx] = useState(0);
  const [kanwilSelected, setKanwilSelected] = useState<number | null>(null);
  const [kanwilCorrectCount, setKanwilCorrectCount] = useState(0);

  // --- State: TKP Flip Card ---
  const [flipIdx, setFlipIdx] = useState(0);
  const [flippedChoice, setFlippedChoice] = useState<number | null>(null);

  useEffect(() => {
    if (!blitzRunning) return;
    const timer = window.setInterval(() => {
      setBlitzTime((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setBlitzRunning(false);
          setBlitzFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [blitzRunning]);

  const startBlitz = () => {
    setBlitzTime(60);
    setBlitzScore(0);
    setBlitzCombo(0);
    setBlitzFeedback(null);
    setBlitzFinished(false);
    setBlitzQ(generateBlitzQuestion());
    setBlitzRunning(true);
  };

  const answerBlitz = (idx: number) => {
    if (!blitzRunning) return;
    if (idx === blitzQ.correctIndex) {
      const nextCombo = blitzCombo + 1;
      const multiplier = nextCombo >= 5 ? 3 : nextCombo >= 2 ? 2 : 1;
      const earned = 10 * multiplier;
      setBlitzCombo(nextCombo);
      setBlitzScore((s) => s + earned);
      setBlitzTime((t) => t + 3);
      setBlitzFeedback(`Benar! +${earned} XP (${multiplier}x) & +3 detik`);
      onEarnXp(earned, 'completedSpeedBlitz');
    } else {
      setBlitzCombo(0);
      setBlitzFeedback('Kurang tepat! Combo reset ke 1x');
    }
    setBlitzQ(generateBlitzQuestion());
  };

  const currentKanwil = KANWIL_TASKS[kanwilIdx];
  const handleKanwilAnswer = (idx: number) => {
    if (kanwilSelected !== null) return;
    setKanwilSelected(idx);
    if (idx === currentKanwil.correctIndex) {
      setKanwilCorrectCount((c) => c + 1);
      onEarnXp(20, 'completedTutorialOrGame');
    } else {
      onEarnXp(5, 'completedTutorialOrGame');
    }
  };

  const currentFlip = TKP_FLIP_SCENARIOS[flipIdx];
  const handleFlipPick = (idx: number) => {
    setFlippedChoice(idx);
    const chosen = currentFlip.options[idx];
    if (chosen.score === 5) {
      onEarnXp(25, 'completedTutorialOrGame');
    } else {
      onEarnXp(5, 'completedTutorialOrGame');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Arena Mini-Game Anti-Bosan
              </h1>
              <p className="text-sm text-slate-500">
                Latih refleks berhitung, ketepatan tata naskah Kanwil, dan insting skor 5 TKP.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveGame('blitz')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
              activeGame === 'blitz'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Zap className="w-4 h-4" />
            TIU Speed Blitz (60s)
          </button>
          <button
            onClick={() => setActiveGame('kanwil')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
              activeGame === 'kanwil'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Meja Kerja Kanwil (SKB)
          </button>
          <button
            onClick={() => setActiveGame('tkp_flip')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition ${
              activeGame === 'tkp_flip'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            TKP Flip Card Skor 5
          </button>
        </div>
      </div>

      {/* GAME 1: TIU Speed Blitz */}
      {activeGame === 'blitz' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-mono font-bold flex items-center gap-2">
                <Timer className="w-4 h-4 text-amber-400" />
                {blitzTime}s
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-bold flex items-center gap-1">
                <Flame className="w-4 h-4 text-amber-500" />
                Combo {blitzCombo}x
              </div>
            </div>
            <div className="text-sm font-bold text-indigo-700">
              Skor Ronde: {blitzScore} XP
            </div>
          </div>

          {!blitzRunning && !blitzFinished ? (
            <div className="text-center py-8 space-y-4">
              <Zap className="w-12 h-12 text-amber-500 mx-auto" />
              <h2 className="text-xl font-bold text-slate-900">
                Siap Adu Cepat TIU 60 Detik?
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Jawab cepat soal hitung, deret, dan analogi! Setiap jawaban benar memberi bonus <strong>+3 detik</strong> dan mengaktifkan <strong>Combo Multiplier (2x, 3x XP)</strong>.
              </p>
              <button
                onClick={startBlitz}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm transition"
              >
                Mulai Speed Blitz
              </button>
            </div>
          ) : blitzFinished ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h2 className="text-xl font-bold text-slate-900">
                Waktu Habis!
              </h2>
              <p className="text-sm text-slate-600">
                Total XP diraih pada ronde ini:{' '}
                <strong className="text-indigo-700">{blitzScore} XP</strong>
              </p>
              <button
                onClick={startBlitz}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm inline-flex items-center gap-2 transition"
              >
                <RotateCcw className="w-4 h-4" />
                Main Lagi
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="text-center">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3">
                  {blitzQ.tag}
                </span>
                <div className="text-2xl font-bold text-slate-900">
                  {blitzQ.prompt}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {blitzQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => answerBlitz(idx)}
                    className="py-4 px-4 rounded-xl border-2 border-slate-200 hover:border-amber-400 hover:bg-amber-50/60 font-bold text-slate-800 transition"
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {blitzFeedback && (
                <div className="text-center text-xs font-semibold text-indigo-700 bg-indigo-50 py-2 rounded-lg">
                  {blitzFeedback}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* GAME 2: Meja Kerja Kanwil Kemenkum */}
      {activeGame === 'kanwil' && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
              Dokumen Masuk #{kanwilIdx + 1} dari {KANWIL_TASKS.length}
            </span>
            <span className="text-xs font-semibold text-slate-500">
              Tepat: {kanwilCorrectCount} / {KANWIL_TASKS.length}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="text-xs text-slate-500">
              Pengirim: <strong className="text-slate-700">{currentKanwil.sender}</strong>
            </div>
            <div className="text-base font-bold text-slate-900">
              Perihal: {currentKanwil.subject}
            </div>
            <p className="text-sm text-slate-600">{currentKanwil.detail}</p>
          </div>

          <div className="font-semibold text-slate-900 text-sm">
            {currentKanwil.question}
          </div>

          <div className="space-y-2">
            {currentKanwil.options.map((opt, idx) => {
              const isSelected = kanwilSelected === idx;
              const isCorrect = idx === currentKanwil.correctIndex;
              let cls =
                'border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/40 text-slate-800';
              if (kanwilSelected !== null) {
                if (isCorrect)
                  cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                else if (isSelected)
                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleKanwilAnswer(idx)}
                  disabled={kanwilSelected !== null}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {kanwilSelected !== null && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                {kanwilSelected === currentKanwil.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Klasifikasi Tepat! (+20 XP)
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600" />
                    Belum Tepat (+5 XP partisipasi)
                  </>
                )}
              </div>
              <p className="text-xs text-emerald-900">{currentKanwil.explanation}</p>
              <button
                onClick={() => {
                  setKanwilSelected(null);
                  setKanwilIdx((i) => (i + 1) % KANWIL_TASKS.length);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Ambil Dokumen Berikutnya →
              </button>
            </div>
          )}
        </div>
      )}

      {/* GAME 3: TKP Flip Card Skor 5 */}
      {activeGame === 'tkp_flip' && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Skenario {flipIdx + 1} / {TKP_FLIP_SCENARIOS.length} •{' '}
              <strong>{currentFlip.aspect}</strong>
            </span>
            <span>Klik salah satu reaksi untuk membalik kartu</span>
          </div>

          <div className="perspective-1000">
            <div
              className={`relative transition-transform duration-500 preserve-3d ${
                flippedChoice !== null ? 'rotate-y-180' : ''
              }`}
              style={{ minHeight: '360px' }}
            >
              {/* Front Face */}
              <div className="backface-hidden bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-5">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
                  {currentFlip.aspect}
                </span>
                <p className="text-base font-semibold text-slate-900 leading-relaxed">
                  {currentFlip.scenario}
                </p>
                <div className="space-y-2.5">
                  {currentFlip.options.map((opt, idx) => (
                    <button
                      key={opt.label}
                      onClick={() => handleFlipPick(idx)}
                      className="w-full text-left px-4 py-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-sm text-slate-800 transition flex items-start gap-2.5"
                    >
                      <span className="font-bold text-indigo-700">
                        {opt.label}.
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Back Face */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-lg flex flex-col justify-between">
                {flippedChoice !== null && (
                  <>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                          Hasil Evaluasi Psikologis TKP
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-bold ${
                            currentFlip.options[flippedChoice].score === 5
                              ? 'bg-emerald-400 text-slate-950'
                              : 'bg-amber-400 text-slate-950'
                          }`}
                        >
                          Skor: {currentFlip.options[flippedChoice].score} / 5
                        </span>
                      </div>

                      <div className="p-4 rounded-xl bg-white/10 border border-white/15">
                        <div className="text-xs text-indigo-200 mb-1">
                          Pilihan Anda ({currentFlip.options[flippedChoice].label}):
                        </div>
                        <div className="text-sm font-medium">
                          {currentFlip.options[flippedChoice].text}
                        </div>
                      </div>

                      <p className="text-sm text-indigo-100 leading-relaxed">
                        {currentFlip.options[flippedChoice].reason}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <span className="text-xs text-emerald-300 font-semibold">
                        {currentFlip.options[flippedChoice].score === 5
                          ? '+25 XP diraih!'
                          : '+5 XP partisipasi'}
                      </span>
                      <button
                        onClick={() => {
                          setFlippedChoice(null);
                          setFlipIdx(
                            (i) => (i + 1) % TKP_FLIP_SCENARIOS.length
                          );
                        }}
                        className="px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold hover:bg-indigo-50 transition"
                      >
                        Skenario Berikutnya →
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
