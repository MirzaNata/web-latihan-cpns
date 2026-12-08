import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  Filter,
  Lightbulb,
  Sparkles,
  Zap,
} from 'lucide-react';
import { OptionLabel, Question, QuestionCategory } from '../../types';

interface TutorialHubProps {
  questions: Question[];
  onEarnXp: (xp: number, markTutorialQuest?: boolean) => void;
}

interface CheatSheetSection {
  title: string;
  points: string[];
}

const CHEAT_SHEETS: Record<QuestionCategory, CheatSheetSection[]> = {
  TWK: [
    {
      title: 'Penalaran Pancasila & UUD 1945',
      points: [
        'Sila ke-2: Kemanusiaan, HAM, kesetaraan, empati pada disabilitas/lansia.',
        'Sila ke-5: Keadilan sosial, pemerataan ekonomi, fasilitas publik.',
        'Pasal 1 ayat (3): Negara Hukum -> setiap tindakan pejabat wajib berdasar hukum.',
        'Pasal 27 ayat (3): Bela Negara -> bagi ASN wujudnya adalah pengabdian profesional sesuai profesi.',
      ],
    },
    {
      title: 'Integritas & Netralitas ASN',
      points: [
        'Gratifikasi (amplop/hadiah terkait layanan) = wajib ditolak dengan sopan dan edukatif.',
        'Netralitas Pilkada/Pemilu berlaku 24 jam termasuk di media sosial (dilarang like, share, komentar dukungan).',
      ],
    },
  ],
  TIU: [
    {
      title: 'Trik Silogisme & Analitis Cepat',
      points: [
        'Semua + Sebagian = Sebagian (coret kata yang sama, gabung sisanya diawali "Sebagian").',
        'Modus Tollens: Jika P -> Q, lalu terjadi ~Q, maka kesimpulannya ~P.',
        'Penalaran analitis urutan: gambar slot [1][2][3][4][5] lalu isi posisi pasti dulu.',
      ],
    },
    {
      title: 'Pecahan Istimewa & Deret Angka',
      points: [
        'Hafalkan: 12,5% = 1/8 | 25% = 1/4 | 37,5% = 3/8 | 62,5% = 5/8 | 75% = 3/4.',
        'Deret naik-turun drastis biasanya pola 2 larik (lompat 1 suku).',
        'Perbandingan berbalik nilai (jumlah pekerja vs hari): kalikan awal lalu bagi total pekerja baru.',
      ],
    },
  ],
  TKP: [
    {
      title: 'Kata Kunci Opsi Skor 5 TKP',
      points: [
        'Pelayanan Publik: Ramah, empati, memandu langsung hingga tuntas, tanpa diskriminasi.',
        'TIK: Adaptif terhadap e-Office/aplikasi baru, membuat panduan untuk rekan, lapor tim IT jika ada phishing.',
        'Profesionalisme: Dahulukan tugas mendesak pimpinan, akui kesalahan & segera perbaiki sesuai prosedur.',
        'Jejaring Kerja: Komunikasi proaktif antarunit, lapang dada menerima keputusan rapat.',
      ],
    },
  ],
  SKB_KEMENKUM: [
    {
      title: 'Tata Naskah Dinas & Kearsipan',
      points: [
        'Kop Surat Kanwil: Nama Kementerian + Nama Kanwil + Alamat/Kontak Resmi.',
        'Lembar Disposisi: Arahan tertulis pimpinan atas tindak lanjut surat masuk.',
        'Arsip Aktif (sering dipakai harian) -> Inaktif (menurun) -> Statis (permanen/sejarah).',
        'JRA (Jadwal Retensi Arsip): Daftar jangka waktu simpan & rekomendasi musnah/permanen.',
      ],
    },
    {
      title: 'BMN & Tusi Kanwil Kemenkum',
      points: [
        'Inventarisasi BMN: Pendataan jumlah, nilai, kondisi, dan lokasi aset secara berkala.',
        'BMN rusak berat tidak boleh dibuang/dijual pribadi -> usulkan Penghapusan BMN dengan Berita Acara.',
        'Urusan TU, Kepegawaian, Keuangan, Perlengkapan/BMN di Kanwil -> Bagian Tata Usaha & Umum.',
        'AHU (Administrasi Hukum Umum): Badan hukum (PT/Yayasan), Notaris, Kewarganegaraan.',
      ],
    },
  ],
  SKB_RADIOGRAFER: [
    {
      title: 'Proteksi Radiasi & Fisika Eksposi',
      points: [
        '3 Pilar ALARA: Waktu (sesingkat mungkin), Jarak (sejauh mungkin), Shielding (Pb/beton).',
        'NBD Pekerja Radiasi: 20 mSv/tahun (rata-rata 5 thn) | Masyarakat Umum: 1 mSv/tahun.',
        'kVp = Kualitas (daya tembus & kontras citra) | mAs = Kuantitas (jumlah foton & densitas).',
        'Apron Pb wajib digantung tegak pada hanger khusus (jangan dilipat agar timbal tidak retak).',
      ],
    },
    {
      title: 'Teknik Radiografi, QC & Tusi Kemenkes',
      points: [
        'Thoraks rutin CTR/jantung: Proyeksi PA + FFD 150–180 cm + inspirasi penuh.',
        'Pneumoperitoneum (udara bebas): Abdomen Erect atau Left Lateral Decubitus (LLD).',
        'Grid: Menyerap radiasi hambur (scatter) pada objek tebal agar kontras meningkat.',
        'Wanita usia subur foto abdomen/pelvis: wajib skrining HPHT/kehamilan. Dosimeter pribadi: TLD/Film Badge.',
      ],
    },
  ],
};

const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  TWK: 'TWK (Wawasan Kebangsaan)',
  TIU: 'TIU (Intelegensia Umum)',
  TKP: 'TKP (Karakteristik Pribadi)',
  SKB_KEMENKUM: 'SKB Pengadministrasi Kemenkum',
  SKB_RADIOGRAFER: 'SKB Radiografer Kemenkes',
};

export const TutorialHub: React.FC<TutorialHubProps> = ({
  questions,
  onEarnXp,
}) => {
  const [activeCategory, setActiveCategory] = useState<QuestionCategory>('TWK');
  const [hintStageMap, setHintStageMap] = useState<Record<string, number>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, OptionLabel>
  >({});
  const [rewardedIds, setRewardedIds] = useState<Record<string, boolean>>({});

  const filteredQuestions = useMemo(
    () => questions.filter((q) => q.category === activeCategory),
    [questions, activeCategory]
  );

  const unlockHintStage = (questionId: string, stage: number) => {
    setHintStageMap((prev) => ({
      ...prev,
      [questionId]: Math.max(prev[questionId] ?? 0, stage),
    }));
    onEarnXp(0, true); // Marks tutorial daily quest
  };

  const handleSelectOption = (question: Question, label: OptionLabel) => {
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: label }));
    const chosen = question.options.find((o) => o.label === label);
    const isBest =
      question.category === 'TKP'
        ? chosen?.score === 5
        : chosen?.score === 5;

    if (isBest && !rewardedIds[question.id]) {
      setRewardedIds((prev) => ({ ...prev, [question.id]: true }));
      onEarnXp(15, true);
    } else {
      onEarnXp(0, true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Buku Saku Trik Kilat & Progressive Hint
              </h1>
              <p className="text-sm text-slate-500">
                Pelajari pola cepat & uji pemahaman dengan 3 tahap petunjuk bertahap sebelum membuka pembahasan.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-full">
            <Sparkles className="w-4 h-4" />
            +15 XP per soal latihan terjawab tepat
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {(Object.keys(CATEGORY_LABELS) as QuestionCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Cheat Sheet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CHEAT_SHEETS[activeCategory].map((sheet) => (
          <div
            key={sheet.title}
            className="bg-gradient-to-br from-indigo-50/70 to-white rounded-2xl p-5 border border-indigo-100"
          >
            <div className="flex items-center gap-2 text-indigo-900 font-bold mb-3">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              {sheet.title}
            </div>
            <ul className="space-y-2">
              {sheet.points.map((pt, idx) => (
                <li
                  key={idx}
                  className="text-sm text-slate-700 flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Interactive Progressive Hint Practice List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Filter className="w-5 h-5 text-indigo-600" />
          Latihan Terbimbing ({filteredQuestions.length} Soal {activeCategory})
        </h2>

        {filteredQuestions.map((q, index) => {
          const hintStage = hintStageMap[q.id] ?? 0;
          const selected = selectedAnswers[q.id];
          const bestOption = q.options.reduce((best, curr) =>
            curr.score > best.score ? curr : best
          );

          return (
            <div
              key={q.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                    Soal #{index + 1}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    {q.sub_topic}
                  </span>
                </div>
                {rewardedIds[q.id] && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    +15 XP Diraih
                  </span>
                )}
              </div>

              <p className="text-slate-800 font-medium leading-relaxed">
                {q.question_text}
              </p>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt) => {
                  const isSelected = selected === opt.label;
                  const showResult = Boolean(selected) || hintStage >= 3;
                  const isBest = opt.label === bestOption.label;

                  let btnClass =
                    'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700';
                  if (showResult && isBest) {
                    btnClass =
                      'border-emerald-400 bg-emerald-50 text-emerald-900 font-medium';
                  } else if (isSelected && !isBest) {
                    btnClass =
                      q.category === 'TKP'
                        ? 'border-amber-400 bg-amber-50 text-amber-900'
                        : 'border-rose-400 bg-rose-50 text-rose-900';
                  }

                  return (
                    <button
                      key={opt.label}
                      onClick={() => handleSelectOption(q, opt.label)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition flex items-start justify-between gap-3 ${btnClass}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-bold shrink-0">{opt.label}.</span>
                        <span>{opt.text}</span>
                      </div>
                      {showResult && (
                        <span className="text-xs font-bold shrink-0 px-2 py-0.5 rounded bg-white/80 border border-current/15">
                          Skor {opt.score}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* 3-Stage Progressive Hint Controls */}
              <div className="pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => unlockHintStage(q.id, 1)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      hintStage >= 1
                        ? 'bg-amber-50 border-amber-300 text-amber-800'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    Tahap 1: Kata Kunci / Rumus
                  </button>

                  <button
                    onClick={() => unlockHintStage(q.id, 2)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      hintStage >= 2
                        ? 'bg-sky-50 border-sky-300 text-sky-800'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Filter className="w-3.5 h-3.5" />
                    Tahap 2: Eliminasi 2 Pengecoh
                  </button>

                  <button
                    onClick={() => unlockHintStage(q.id, 3)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      hintStage >= 3
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Tahap 3: Cara Kilat vs Cara Biasa
                  </button>
                </div>

                {/* Revealed Hint Panels */}
                {hintStage >= 1 && (
                  <div className="mt-3 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900">
                    <strong className="block mb-0.5">
                      Tahap 1 — Kata Kunci / Rumus:
                    </strong>
                    {q.hint_keyword}
                  </div>
                )}

                {hintStage >= 2 && (
                  <div className="mt-2 p-3.5 rounded-xl bg-sky-50/80 border border-sky-200 text-xs text-sky-900">
                    <strong className="block mb-0.5">
                      Tahap 2 — Eliminasi Pengecoh:
                    </strong>
                    {q.hint_elimination}
                  </div>
                )}

                {hintStage >= 3 && (
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                      <strong className="flex items-center gap-1 mb-1 text-emerald-800">
                        <Zap className="w-3.5 h-3.5" />
                        Cara Kilat (&lt; 30 Detik):
                      </strong>
                      {q.explanation_fast_trick}
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
                      <strong className="block mb-1 text-slate-900">
                        Pembahasan Konsep (Cara Biasa):
                      </strong>
                      {q.explanation_standard}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
