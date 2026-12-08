PRODUCT REQUIREMENTS DOCUMENT (PRD)
Nama Aplikasi: SIAP-ASN Kemenkum (Sistem Simulasi CAT & Belajar Interaktif CPNS)

Target Pengguna: Pelamar CPNS Formasi Pengadministrasi Perkantoran – Kementerian Hukum (Kemenkum) Kantor Wilayah (Lulusan SLTA/SMK)

Tech Stack: React, TypeScript, Vite, Tailwind CSS, Lucide React, dan Supabase (PostgreSQL + Auth)

1. Tujuan & Konsep Utama
Membangun platform belajar mandiri dan simulasi ujian berbasis web yang menggabungkan antarmuka realistis CAT BKN dengan metode belajar bertahap untuk pemula dan mini-game interaktif. Aplikasi dirancang ringan, responsif (mobile & desktop friendly), serta mendukung sesi belajar singkat (30–60 menit di malam hari) maupun simulasi penuh di akhir pekan.

2. Arsitektur & Skema Database (Supabase)
Buat migrasi SQL awal di Supabase dengan 4 tabel utama berikut (sertakan Row Level Security yang sesuai):

user_profiles

id (uuid, primary key, referensi auth.users)

full_name (text)

xp (int, default: 0)

current_rank (text, default: 'Pelamar Umum')

streak_days (int, default: 0)

last_study_date (date)

questions (Bank Soal SKD & SKB)

id (uuid, primary key)

category (text: 'TWK', 'TIU', 'TKP', 'SKB_KEMENKUM')

sub_topic (text: misal 'Deret Angka', 'Silogisme', 'Tata Naskah Dinas', 'Kearsipan', 'BMN', 'Tusi Kemenkum')

question_text (text)

options (jsonb: array berisi 5 objek { label: 'A'-'E', text: string, score: number } — untuk TWK/TIU/SKB benar = 5 & salah = 0; untuk TKP skor = 1 sampai 5)

hint_keyword (text — petunjuk rumus/kata kunci untuk pemula)

hint_elimination (text — petunjuk mengeliminasi 2 opsi pengecoh)

explanation_standard (text — pembahasan konsep dasar)

explanation_fast_trick (text — cara cepat < 30 detik)

exam_sessions (Riwayat Simulasi CAT)

id (uuid, primary key)

user_id (uuid, referensi user_profiles)

mode (text: 'SKD_FULL', 'SKB_FULL', 'DAILY_SPRINT')

score_twk (int), score_tiu (int), score_tkp (int), score_skb (int)

is_passed_pg (boolean)

duration_seconds (int)

question_logs (jsonb: menyimpan array { question_id, selected_option, score_earned, time_spent_seconds })

created_at (timestamp)

trap_deck (Dek Soal Jebakan / Salah / Lambat)

id (uuid, primary key)

user_id (uuid)

question_id (uuid, referensi questions)

reason (text: 'WRONG_ANSWER' atau 'SLOW_TIME')

is_mastered (boolean, default: false)

3. Spesifikasi Fitur Utama
A. Dashboard & Sistem Gamifikasi ("Kenaikan Pangkat ASN")
Visualisasi Pangkat & XP: Menampilkan progres bar kenaikan pangkat otomatis berdasarkan total XP yang dikumpulkan dari latihan:

0 – 499 XP: Pelamar Umum

500 – 1.499 XP: Peserta Lolos Administrasi

1.500 – 2.999 XP: CPNS Golongan II/a

3.000 – 4.999 XP: Pengadministrasi Perkantoran Kanwil

≥ 5.000 XP: Kepala Subbagian Tata Usaha

Daily Quest & Streak: Menampilkan misi harian ringan (contoh: "Selesaikan 1 sesi Sprint Harian & 1 ronde TIU Speed Blitz") dan penghitung streak hari belajar berturut-turut.

Ringkasan Kesiapan Passing Grade: Grafik batang sederhana yang membandingkan rata-rata skor pengguna saat ini dengan ambang batas resmi SKD (TWK: 65, TIU: 80, TKP: 166) dan target skor aman SKB (≥ 350 dari 500).

B. Modul Tutorial Pemula ("Buku Saku Trik Kilat")
Materi Terstruktur & Ringkas:

SKD (TWK, TIU, TKP): Trik silogisme, pola deret angka, perbandingan kuantitatif tanpa hitung rumit, penalaran pasal UUD 1945 & Pancasila, serta kata kunci opsi bernilai 5 pada TKP.

SKB Pengadministrasi Perkantoran Kemenkum: Ringkasan Tata Naskah Dinas (kop surat, penomoran, disposisi), Manajemen Kearsipan (arsip aktif, inaktif, statis, jadwal retensi arsip), Pengelolaan Barang Milik Negara (BMN), administrasi perkantoran digital, serta struktur tugas & fungsi Kementerian Hukum dan Kantor Wilayah.

Fitur Interaktif Progressive Hint (Buka Petunjuk Bertahap):
Pada setiap contoh soal di dalam tutorial, jawaban tidak langsung dibuka. Pengguna diberikan 3 tombol bertahap:

Tahap 1: Lihat Kata Kunci / Rumus

Tahap 2: Eliminasi 2 Jawaban Pengecoh

Tahap 3: Buka Cara Kilat (< 30 Detik) vs Cara Biasa

C. Simulasi Ujian CAT BKN Asli
Pilihan Mode Ujian:

Try Out SKD Full (Asli BKN): 110 soal (30 TWK, 35 TIU, 45 TKP) – Timer 100 menit.

Try Out SKB Kemenkum Full: 100 soal Pengadministrasi Perkantoran – Timer 90 menit.

Mode Sprint Harian (30 Menit): 30 soal campuran (TWK, TIU, TKP, SKB) – Timer 30 menit untuk latihan malam hari.

Antarmuka & Kontrol CAT BKN:

Header menampilkan sisa waktu hitung mundur (auto-submit saat waktu habis), nama peserta, dan jenis tes.

Panel kiri berisi teks soal dan opsi jawaban A–E.

Panel kanan menampilkan Matriks Nomor Soal dengan kode warna: Hijau (sudah dijawab) dan Merah (belum dijawab/dilewati).

Tombol aksi utama: "Simpan dan Lanjutkan" serta "Lewatkan Soal".

Dukungan Pintasan Keyboard: Tekan tombol A/B/C/D/E atau 1/2/3/4/5 untuk memilih jawaban, dan tekan Enter untuk menyimpan dan lanjut ke nomor berikutnya.

Pelacak Waktu Diam-Diam: Mencatat durasi detik yang dihabiskan pada setiap nomor soal.

D. 3 Mini-Game Interaktif (Mode Anti-Bosan)
TIU Speed Blitz (Time-Attack 60 Detik):

Soal berhitung cepat, deret angka, dan analogi kata muncul satu per satu.

Jawaban benar berturut-turut mengaktifkan Combo Multiplier (2x, 3x XP) dan menambah bonus waktu +3 detik.

Simulasi "Meja Kerja Kanwil Kemenkum" (Khusus SKB):

Mini-game studi kasus cepat: Pengguna bertindak sebagai Pengadministrasi Perkantoran yang menerima dokumen/surat masuk di meja kerja, lalu harus cepat mengklasifikasikan:

Kategori arsip (Arsip Aktif, Inaktif, atau Statis),

Unit tujuan disposisi di Kanwil Kemenkum, atau

Menemukan kesalahan format pada draft tata naskah dinas.

TKP "Pilih Skor 5" (Flip Card Decision):

Menampilkan kartu skenario pelayanan publik / masalah IT perkantoran. Saat pengguna memilih salah satu opsi reaksi, kartu beranimasi membalik (flip) dan menampilkan poin asli opsi tersebut (1 sampai 5) beserta alasan psikologis penilaiannya.

E. Evaluasi Cerdas & Heatmap Pasca-Simulasi
Laporan Kelulusan: Menampilkan skor per subtes, status LULUS / TIDAK LULUS Passing Grade, dan rata-rata detik per soal.

Heatmap Kecepatan & Akurasi Soal: Matriks nomor soal setelah ujian selesai diberi warna diagnostik:

Hijau: Benar & cepat (< 45 detik).

Kuning: Benar tetapi lambat (> 75 detik — butuh trik cepat).

Merah: Salah.

Otomatisasi "Dek Soal Jebakan": Semua soal berstatus Merah dan Kuning otomatis masuk ke menu Review Kilat berupa kartu flashcard interaktif agar bisa diulang keesokan harinya sampai dikuasai (is_mastered = true).

4. Kebutuhan Data Awal (Seed Data)
Agar aplikasi langsung dapat diuji coba begitu selesai dibangun, sertakan file seedQuestions.ts (dan opsi sinkronisasi ke Supabase) berisi minimal 40 soal berkualitas lengkap dengan petunjuk bertahap dan cara cepat, terdiri dari:

10 soal TWK (penalaran Pancasila, UUD 1945, Integritas, Bela Negara).

10 soal TIU (silogisme, analitis, deret angka, perbandingan kuantitatif).

10 soal TKP (pelayanan publik, TIK, jejaring kerja, profesionalisme dengan bobot skor 1–5).

10 soal SKB Pengadministrasi Perkantoran Kemenkum (tata naskah dinas, kearsipan dinamis/statis, inventarisasi BMN, administrasi perkantoran, dan fungsi Kanwil Kemenkum).

5. Instruksi Eksekusi untuk AI Builder (Antigravity)
Bangun antarmuka dengan desain bersih, modern, dan nyaman di mata (clean slate/blue-indigo palette untuk dashboard, serta gaya formal bersih untuk mode CAT BKN).

Gunakan fallback penyimpanan lokal (localStorage) jika variabel environment Supabase belum diisi, sehingga aplikasi tetap berjalan mulus tanpa blank screen sejak pertama kali dijalankan.

Implementasikan fitur secara modular (pisahkan komponen CatSimulator, TutorialHub, MiniGames, dan PostExamAnalytics) agar mudah dikembangkan dan ditambah bank soalnya di kemudian hari.