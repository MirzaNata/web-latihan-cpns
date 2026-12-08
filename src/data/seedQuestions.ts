import { Question } from '../types';

export const SEED_QUESTIONS: Question[] = [
  // ==========================================
  // 10 SOAL TWK (Pancasila, UUD 1945, Integritas, Bela Negara)
  // ==========================================
  {
    id: '10000000-0000-4000-8000-000000000001',
    category: 'TWK',
    sub_topic: 'Pancasila',
    question_text:
      'Seorang petugas layanan administrasi di Kantor Wilayah Kemenkum memprioritaskan pelayanan bagi penyandang disabilitas dan lansia dengan menyediakan jalur antrean khusus tanpa memungut biaya tambahan. Tindakan tersebut mencerminkan pengamalan Pancasila khususnya sila ke-...',
    options: [
      { label: 'A', text: 'Pertama, karena menolong sesama adalah ibadah', score: 0 },
      { label: 'B', text: 'Kedua, karena menjunjung tinggi nilai kemanusiaan dan kesetaraan hak', score: 5 },
      { label: 'C', text: 'Ketiga, karena menjaga persatuan pengunjung kantor', score: 0 },
      { label: 'D', text: 'Keempat, karena merupakan hasil musyawarah kantor', score: 0 },
      { label: 'E', text: 'Kelima, karena berkaitan dengan pembagian kerja pegawai', score: 0 },
    ],
    hint_keyword: 'Fokus pada frasa "memprioritaskan penyandang disabilitas dan lansia" = perlakuan adil terhadap harkat dan martabat manusia.',
    hint_elimination: 'Eliminasi A (tidak menyinggung ketuhanan/agama) dan D (tidak ada proses musyawarah mufakat).',
    explanation_standard:
      'Sila Kedua Pancasila (Kemanusiaan yang Adil dan Beradab) menekankan pengakuan terhadap persamaan derajat, hak, dan kewajiban asasi setiap manusia serta sikap tenggang rasa dan kepedulian terhadap kelompok rentan.',
    explanation_fast_trick:
      'Trik Kilat: Jika soal tentang empati, HAM, disabilitas, atau memperlakukan manusia secara bermartabat -> langsung pilih Sila ke-2. (Sila ke-5 lebih ke pemerataan ekonomi/sumber daya/fasilitas umum).',
  },
  {
    id: '10000000-0000-4000-8000-000000000002',
    category: 'TWK',
    sub_topic: 'UUD 1945',
    question_text:
      'Menurut Pasal 27 ayat (3) UUD NRI Tahun 1945, setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Wujud bela negara yang paling tepat bagi seorang Pengadministrasi Perkantoran di instansi pemerintah adalah...',
    options: [
      { label: 'A', text: 'Mengikuti wajib militer penuh selama dua tahun di perbatasan', score: 0 },
      { label: 'B', text: 'Bekerja secara profesional, disiplin, dan menjaga kerahasiaan arsip negara', score: 5 },
      { label: 'C', text: 'Mengkritik seluruh kebijakan pemerintah di media sosial secara terbuka', score: 0 },
      { label: 'D', text: 'Hanya melayani tamu yang memiliki surat pengantar dari pejabat tinggi', score: 0 },
      { label: 'E', text: 'Mengutamakan kepentingan golongan di atas kepentingan instansi', score: 0 },
    ],
    hint_keyword: 'Pasal 27 ayat (3) UUD 1945 + "pengabdian sesuai profesi".',
    hint_elimination: 'Eliminasi D dan E karena bertentangan dengan netralitas dan integritas ASN.',
    explanation_standard:
      'Berdasarkan UU No. 3 Tahun 2002 tentang Pertahanan Negara, keikutsertaan warga negara dalam upaya bela negara salah satunya diselenggarakan melalui pengabdian sesuai dengan profesi masing-masing.',
    explanation_fast_trick:
      'Trik Kilat: Soal Bela Negara untuk ASN/CPNS hampir selalu jawabannya adalah "pengabdian sesuai profesi" (profesional, jujur, jaga rahasia negara, taat aturan).',
  },
  {
    id: '10000000-0000-4000-8000-000000000003',
    category: 'TWK',
    sub_topic: 'Integritas',
    question_text:
      'Saat menginput data inventaris Barang Milik Negara (BMN), Anda menemukan selisih jumlah printer antara catatan sistem dan fisik gudang. Rekan senior menyarankan agar data disesuaikan saja agar laporan cepat selesai. Sikap berintegritas yang harus Anda ambil adalah...',
    options: [
      { label: 'A', text: 'Mengikuti saran senior demi menjaga keharmonisan tim kerja', score: 0 },
      { label: 'B', text: 'Mencatat sesuai fakta fisik dan melaporkan temuan selisih kepada atasan langsung untuk ditelusuri', score: 5 },
      { label: 'C', text: 'Membeli printer baru dengan uang pribadi agar jumlahnya cocok', score: 0 },
      { label: 'D', text: 'Menunda pelaporan BMN tanpa batas waktu hingga printer ditemukan', score: 0 },
      { label: 'E', text: 'Menyalahkan petugas gudang sebelumnya di grup pesan kantor', score: 0 },
    ],
    hint_keyword: 'Kata kunci integritas: jujur, objektif, sesuai fakta, akuntabel.',
    hint_elimination: 'Eliminasi A (kompromi kecurangan) dan C (tidak menyelesaikan akar masalah akuntabilitas).',
    explanation_standard:
      'Nilai dasar integritas ASN menuntut kejujuran dan akuntabilitas dalam pengelolaan aset negara. Manipulasi data BMN merupakan pelanggaran disiplin dan berpotensi merugikan keuangan negara.',
    explanation_fast_trick:
      'Trik Kilat: Dalam soal Integritas, pilih opsi yang memuat "sesuai fakta/prosedur" + "lapor ke atasan/pihak berwenang" tanpa menyalahkan orang lain secara tidak etis.',
  },
  {
    id: '10000000-0000-4000-8000-000000000004',
    category: 'TWK',
    sub_topic: 'UUD 1945',
    question_text:
      'Berdasarkan Pasal 1 ayat (3) UUD NRI Tahun 1945, Negara Indonesia adalah negara hukum. Konsekuensi utama prinsip tersebut dalam penyelenggaraan administrasi pemerintahan adalah...',
    options: [
      { label: 'A', text: 'Pejabat bebas membuat aturan lisan tanpa dasar hukum tertulis', score: 0 },
      { label: 'B', text: 'Setiap tindakan dan keputusan administrasi pejabat harus berlandaskan peraturan perundang-undangan', score: 5 },
      { label: 'C', text: 'Hukum hanya berlaku bagi masyarakat sipil dan bukan aparatur negara', score: 0 },
      { label: 'D', text: 'Keputusan pimpinan instansi lebih tinggi kedudukannya daripada undang-undang', score: 0 },
      { label: 'E', text: 'Pelayanan publik dapat dilaksanakan tanpa standar operasional prosedur', score: 0 },
    ],
    hint_keyword: 'Pasal 1 ayat (3) = Negara Hukum (Rechtsstaat) -> asas legalitas.',
    hint_elimination: 'Eliminasi A, C, dan D karena jelas menyalahi supremasi hukum.',
    explanation_standard:
      'Prinsip negara hukum menuntut adanya asas legalitas, yaitu setiap penyelenggaraan pemerintahan dan tindakan administrasi negara harus memiliki dasar hukum yang sah dan dapat dipertanggungjawabkan.',
    explanation_fast_trick:
      'Trik Kilat: Pasal 1(3) = Negara Hukum = Supremasi hukum / berlandaskan peraturan perundang-undangan.',
  },
  {
    id: '10000000-0000-4000-8000-000000000005',
    category: 'TWK',
    sub_topic: 'Bela Negara',
    question_text:
      'Ancaman non-militer di era digital yang dapat melemahkan ketahanan nasional melalui penyebaran berita bohong (hoaks) dan ujaran kebencian di lingkungan kerja dapat dicegah oleh ASN dengan cara...',
    options: [
      { label: 'A', text: 'Menghapus seluruh aplikasi perpesanan di ponsel pribadi', score: 0 },
      { label: 'B', text: 'Melakukan literasi digital, memverifikasi sumber resmi, dan tidak meneruskan informasi yang belum jelas kebenarannya', score: 5 },
      { label: 'C', text: 'Langsung membagikan informasi viral ke grup kantor agar cepat diketahui', score: 0 },
      { label: 'D', text: 'Memblokir semua akun berita nasional', score: 0 },
      { label: 'E', text: 'Membiarkan saja karena bukan tugas bidang kehumasan', score: 0 },
    ],
    hint_keyword: 'Pencegahan hoaks = saring sebelum sharing / verifikasi sumber resmi.',
    hint_elimination: 'Eliminasi C (menyebarkan hoaks) dan E (sikap apatis).',
    explanation_standard:
      'ASN wajib menjaga ruang digital tetap kondusif sebagai bagian dari kewaspadaan nasional terhadap ancaman siber/informasi dengan menerapkan literasi digital dan verifikasi fakta.',
    explanation_fast_trick:
      'Trik Kilat: Soal ancaman non-militer hoaks -> cari kata "verifikasi", "literasi digital", atau "saring sebelum berbagi".',
  },
  {
    id: '10000000-0000-4000-8000-000000000006',
    category: 'TWK',
    sub_topic: 'Pancasila',
    question_text:
      'Kedudukan Pancasila sebagai sumber dari segala sumber hukum negara Indonesia mengandung makna bahwa...',
    options: [
      { label: 'A', text: 'Pancasila boleh diubah melalui peraturan pemerintah jika situasi mendesak', score: 0 },
      { label: 'B', text: 'Seluruh peraturan perundang-undangan di Indonesia tidak boleh bertentangan dengan nilai-nilai Pancasila', score: 5 },
      { label: 'C', text: 'Pancasila kedudukannya lebih rendah daripada ketetapan menteri', score: 0 },
      { label: 'D', text: 'Hukum adat daerah tidak perlu selaras dengan nilai Pancasila', score: 0 },
      { label: 'E', text: 'Pancasila hanya berlaku sebagai slogan upacara hari Senin', score: 0 },
    ],
    hint_keyword: 'Sumber dari segala sumber hukum = norma tertinggi / batu uji peraturan.',
    hint_elimination: 'Eliminasi A, C, E yang merendahkan kedudukan Pancasila.',
    explanation_standard:
      'Sesuai Pasal 2 UU No. 12 Tahun 2011, Pancasila merupakan sumber segala sumber hukum negara sehingga setiap produk hukum dari UUD hingga Perda wajib selaras dengan Pancasila.',
    explanation_fast_trick:
      'Trik Kilat: "Sumber segala sumber hukum" selalu berpasangan dengan frasa "tidak boleh bertentangan dengan Pancasila".',
  },
  {
    id: '10000000-0000-4000-8000-000000000007',
    category: 'TWK',
    sub_topic: 'Integritas',
    question_text:
      'Setelah membantu pemohon menyelesaikan legalisasi dokumen tepat waktu, pemohon tersebut menyelipkan amplop berisi uang terima kasih di atas meja Anda. Tindakan yang paling mencerminkan nilai antikorupsi adalah...',
    options: [
      { label: 'A', text: 'Menerimanya karena sudah bekerja keras di luar jam istirahat', score: 0 },
      { label: 'B', text: 'Menolaknya dengan sopan serta menjelaskan bahwa seluruh layanan sudah sesuai ketentuan tanpa biaya tambahan', score: 5 },
      { label: 'C', text: 'Menerima lalu membagikannya kepada petugas kebersihan kantor', score: 0 },
      { label: 'D', text: 'Meminta pemohon mentransfer ke rekening pribadi agar tidak terlihat CCTV', score: 0 },
      { label: 'E', text: 'Menerima sementara lalu mengembalikannya bulan depan', score: 0 },
    ],
    hint_keyword: 'Gratifikasi terkait jabatan wajib ditolak secara tegas namun santun.',
    hint_elimination: 'Eliminasi A, C, D karena tetap termasuk penerimaan gratifikasi yang dilarang.',
    explanation_standard:
      'Berdasarkan UU Tipikor, pemberian yang berhubungan dengan jabatan dan berlawanan dengan kewajiban/tugas merupakan gratifikasi ilegal. ASN wajib menolak secara santun dan edukatif.',
    explanation_fast_trick:
      'Trik Kilat: Amplop/hadiah dari pemohon layanan = Gratifikasi. Jawaban pasti: "Tolak dengan sopan + jelaskan prosedur resmi".',
  },
  {
    id: '10000000-0000-4000-8000-000000000008',
    category: 'TWK',
    sub_topic: 'Bhinneka Tunggal Ika',
    question_text:
      'Kantor Wilayah Kemenkum melayani masyarakat dari berbagai latar belakang suku, agama, dan bahasa daerah. Agar prinsip Bhinneka Tunggal Ika terwujud dalam pelayanan, sikap pegawai yang tepat adalah...',
    options: [
      { label: 'A', text: 'Menggunakan bahasa daerah sendiri kepada semua tamu kantor', score: 0 },
      { label: 'B', text: 'Memberikan pelayanan prima yang sama tanpa membeda-bedakan latar belakang pemohon', score: 5 },
      { label: 'C', text: 'Mengelompokkan loket pelayanan berdasarkan suku bangsa', score: 0 },
      { label: 'D', text: 'Memprioritaskan pemohon yang berasal dari daerah yang sama dengan pegawai', score: 0 },
      { label: 'E', text: 'Menghindari berkomunikasi dengan pemohon yang berlogat berbeda', score: 0 },
    ],
    hint_keyword: 'Bhinneka Tunggal Ika dalam layanan publik = non-diskriminatif.',
    hint_elimination: 'Eliminasi C dan D karena bersifat diskriminatif dan nepotis.',
    explanation_standard:
      'Prinsip Bhinneka Tunggal Ika menuntut aparatur negara bersikap inklusif, menghormati keberagaman, dan memberikan pelayanan publik secara adil tanpa diskriminasi.',
    explanation_fast_trick:
      'Trik Kilat: Keberagaman di kantor -> pilih opsi "pelayanan sama tanpa membeda-bedakan" (non-diskriminatif).',
  },
  {
    id: '10000000-0000-4000-8000-000000000009',
    category: 'TWK',
    sub_topic: 'UUD 1945',
    question_text:
      'Dalam sistem pemerintahan presidensial menurut UUD NRI Tahun 1945 hasil amandemen, menteri-menteri negara diangkat dan diberhentikan oleh...',
    options: [
      { label: 'A', text: 'Dewan Perwakilan Rakyat (DPR)', score: 0 },
      { label: 'B', text: 'Majelis Permusyawaratan Rakyat (MPR)', score: 0 },
      { label: 'C', text: 'Presiden sebagai kepala pemerintahan', score: 5 },
      { label: 'D', text: 'Mahkamah Agung atas usul DPD', score: 0 },
      { label: 'E', text: 'Komisi Pemilihan Umum', score: 0 },
    ],
    hint_keyword: 'Pasal 17 ayat (2) UUD 1945 tentang Menteri Negara.',
    hint_elimination: 'Eliminasi D dan E yang merupakan lembaga yudikatif dan penyelenggara pemilu.',
    explanation_standard:
      'Pasal 17 ayat (2) UUD NRI Tahun 1945 menyatakan bahwa menteri-menteri itu diangkat dan diberhentikan oleh Presiden. Ini adalah ciri utama sistem presidensial.',
    explanation_fast_trick:
      'Trik Kilat: Sistem Presidensial -> Menteri pembantu Presiden -> diangkat & diberhentikan oleh Presiden (Pasal 17).',
  },
  {
    id: '10000000-0000-4000-8000-000000000010',
    category: 'TWK',
    sub_topic: 'Integritas',
    question_text:
      'Menjelang pemilihan kepala daerah, seorang ASN diminta oleh kerabatnya untuk ikut membagikan materi kampanye salah satu pasangan calon melalui status WhatsApp. Sikap yang wajib diambil ASN tersebut adalah...',
    options: [
      { label: 'A', text: 'Membagikannya hanya untuk kontak keluarga dekat', score: 0 },
      { label: 'B', text: 'Menolak dengan baik dan menjaga netralitas ASN baik di dunia nyata maupun media sosial', score: 5 },
      { label: 'C', text: 'Membagikannya di luar jam kerja karena merupakan hak pribadi', score: 0 },
      { label: 'D', text: 'Menggunakan akun anonim agar tidak diketahui atasan', score: 0 },
      { label: 'E', text: 'Menyukai dan berkomentar mendukung agar tetap sopan pada kerabat', score: 0 },
    ],
    hint_keyword: 'Asas Netralitas ASN (UU ASN) berlaku 24 jam termasuk di media sosial.',
    hint_elimination: 'Eliminasi C, D, E karena like, komentar, dan unggahan di luar jam kerja tetap melanggar netralitas ASN.',
    explanation_standard:
      'Berdasarkan UU ASN dan SKB Netralitas ASN, pegawai ASN dilarang memberikan dukungan kepada peserta pemilu/pilkada termasuk melalui media sosial (unggah, like, share, komentar).',
    explanation_fast_trick:
      'Trik Kilat: Soal Pilkada/Pemilu + ASN = mutlak harus NETRAL, termasuk tidak boleh like/share/komen di medsos meski di luar jam kerja.',
  },

  // ==========================================
  // 10 SOAL TIU (Silogisme, Analitis, Deret Angka, Perbandingan Kuantitatif)
  // ==========================================
  {
    id: '20000000-0000-4000-8000-000000000001',
    category: 'TIU',
    sub_topic: 'Silogisme',
    question_text:
      'Semua arsip vital di Kanwil Kemenkum disimpan dalam brankas tahan api. Sebagian dokumen kepegawaian adalah arsip vital. Simpulan yang paling tepat adalah...',
    options: [
      { label: 'A', text: 'Semua dokumen kepegawaian disimpan dalam brankas tahan api', score: 0 },
      { label: 'B', text: 'Sebagian dokumen kepegawaian disimpan dalam brankas tahan api', score: 5 },
      { label: 'C', text: 'Semua isi brankas tahan api adalah dokumen kepegawaian', score: 0 },
      { label: 'D', text: 'Tidak ada dokumen kepegawaian yang disimpan dalam brankas tahan api', score: 0 },
      { label: 'E', text: 'Sebagian brankas tahan api tidak berisi arsip vital', score: 0 },
    ],
    hint_keyword: 'Rumus Silogisme: Semua A -> B, Sebagian C -> A.',
    hint_elimination: 'Eliminasi A dan C karena memakai kata "Semua" padahal salah satu premisnya "Sebagian".',
    explanation_standard:
      'Premis 1: Semua arsip vital (A) -> disimpan di brankas tahan api (B). Premis 2: Sebagian dokumen kepegawaian (C) -> arsip vital (A). Maka simpulan sahnya adalah sebagian C merupakan B.',
    explanation_fast_trick:
      'Trik Kilat: "Semua + Sebagian = Sebagian". Coret kata yang sama (arsip vital), lalu gabungkan sisanya dengan diawali kata "Sebagian".',
  },
  {
    id: '20000000-0000-4000-8000-000000000002',
    category: 'TIU',
    sub_topic: 'Silogisme',
    question_text:
      'Jika surat masuk memiliki sifat "Sangat Segera", maka surat tersebut harus didisposisi pada hari yang sama. Hari ini surat dari Direktorat Jenderal tidak didisposisi pada hari yang sama. Simpulan yang sah adalah...',
    options: [
      { label: 'A', text: 'Surat tersebut memiliki sifat "Sangat Segera"', score: 0 },
      { label: 'B', text: 'Surat tersebut tidak memiliki sifat "Sangat Segera"', score: 5 },
      { label: 'C', text: 'Petugas tata usaha sedang cuti hari ini', score: 0 },
      { label: 'D', text: 'Semua surat dari Direktorat Jenderal bersifat biasa', score: 0 },
      { label: 'E', text: 'Surat tersebut akan didisposisi minggu depan', score: 0 },
    ],
    hint_keyword: 'Modus Tollens: Jika P maka Q. Tidak Q, maka Tidak P.',
    hint_elimination: 'Eliminasi C, D, E karena menambah asumsi di luar premis.',
    explanation_standard:
      'P = surat bersifat Sangat Segera. Q = didisposisi hari yang sama. Fakta: ~Q (tidak didisposisi hari yang sama). Berdasarkan aturan Modus Tollens, kesimpulannya adalah ~P.',
    explanation_fast_trick:
      'Trik Kilat: Pola "Jika P -> Q" lalu terjadi "Bukan Q", jawabannya pasti "Bukan P" (tidak bersifat Sangat Segera).',
  },
  {
    id: '20000000-0000-4000-8000-000000000003',
    category: 'TIU',
    sub_topic: 'Deret Angka',
    question_text:
      'Tentukan dua angka berikutnya pada deret berikut: 4, 7, 12, 19, 28, ..., ...',
    options: [
      { label: 'A', text: '37, 48', score: 0 },
      { label: 'B', text: '39, 52', score: 5 },
      { label: 'C', text: '38, 50', score: 0 },
      { label: 'D', text: '40, 54', score: 0 },
      { label: 'E', text: '39, 50', score: 0 },
    ],
    hint_keyword: 'Hitung selisih antar angka yang berdekatan secara berurutan.',
    hint_elimination: 'Eliminasi A dan C karena selisihnya tidak mengikuti pola bilangan ganjil bertingkat.',
    explanation_standard:
      'Selisih antar suku: 7-4 = +3, 12-7 = +5, 19-12 = +7, 28-19 = +9. Pola penambahannya adalah bilangan ganjil berurutan (+3, +5, +7, +9, +11, +13). Jadi 28 + 11 = 39, dan 39 + 13 = 52.',
    explanation_fast_trick:
      'Trik Kilat: Cek selisih: +3, +5, +7, +9 -> berikutnya pasti +11 dan +13. 28+11=39, 39+13=52. Selesai dalam 8 detik!',
  },
  {
    id: '20000000-0000-4000-8000-000000000004',
    category: 'TIU',
    sub_topic: 'Deret Angka',
    question_text:
      'Tentukan angka selanjutnya pada deret larik berikut: 3, 20, 6, 17, 12, 14, 24, ..., ...',
    options: [
      { label: 'A', text: '11, 48', score: 5 },
      { label: 'B', text: '12, 36', score: 0 },
      { label: 'C', text: '11, 36', score: 0 },
      { label: 'D', text: '10, 48', score: 0 },
      { label: 'E', text: '13, 42', score: 0 },
    ],
    hint_keyword: 'Gunakan pola 2 larik (lompat 1 angka): suku ganjil dan suku genap.',
    hint_elimination: 'Eliminasi B dan E karena suku genapnya turun tetap -3 (20, 17, 14, ...).',
    explanation_standard:
      'Larik 1 (posisi ganjil): 3, 6, 12, 24 (dikali 2) -> berikutnya 24 x 2 = 48. Larik 2 (posisi genap): 20, 17, 14 (dikurangi 3) -> berikutnya 14 - 3 = 11. Jadi jawabannya 11, 48.',
    explanation_fast_trick:
      'Trik Kilat: Angka naik-turun drastis = 2 larik! Posisi genap: 20, 17, 14 (-3) -> 11. Posisi ganjil: 3, 6, 12, 24 (x2) -> 48.',
  },
  {
    id: '20000000-0000-4000-8000-000000000005',
    category: 'TIU',
    sub_topic: 'Perbandingan Kuantitatif',
    question_text:
      'Sebuah ruang arsip memiliki 120 map dokumen. Sebanyak 25% adalah arsip kepegawaian. Jika X adalah jumlah arsip kepegawaian dan Y = 35, maka hubungan yang tepat antara X dan Y adalah...',
    options: [
      { label: 'A', text: 'X > Y', score: 0 },
      { label: 'B', text: 'X < Y', score: 5 },
      { label: 'C', text: 'X = Y', score: 0 },
      { label: 'D', text: '2X = Y', score: 0 },
      { label: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan', score: 0 },
    ],
    hint_keyword: 'Ingat pecahan istimewa: 25% = 1/4.',
    hint_elimination: 'Eliminasi E karena nilai X dan Y dapat dihitung pasti.',
    explanation_standard:
      'X = 25% dari 120 = (1/4) x 120 = 30. Diketahui Y = 35. Karena 30 < 35, maka X < Y.',
    explanation_fast_trick:
      'Trik Kilat: 25% = bagi 4. 120 / 4 = 30. Bandingkan 30 dengan 35 -> jelas X < Y.',
  },
  {
    id: '20000000-0000-4000-8000-000000000006',
    category: 'TIU',
    sub_topic: 'Perbandingan Kuantitatif',
    question_text:
      'Seorang pengadministrasi dapat memindai (scan) 45 lembar surat dalam waktu 15 menit. Jika kecepatan kerjanya konstan, berapa lembar surat yang dapat dipindai dalam waktu 1 jam 20 menit?',
    options: [
      { label: 'A', text: '180 lembar', score: 0 },
      { label: 'B', text: '210 lembar', score: 0 },
      { label: 'C', text: '240 lembar', score: 5 },
      { label: 'D', text: '270 lembar', score: 0 },
      { label: 'E', text: '300 lembar', score: 0 },
    ],
    hint_keyword: 'Cari kecepatan per menit atau ubah semua waktu ke dalam satuan menit.',
    hint_elimination: 'Eliminasi A (180 lembar hanya untuk 60 menit / 1 jam).',
    explanation_standard:
      'Kecepatan = 45 lembar / 15 menit = 3 lembar/menit. Waktu 1 jam 20 menit = 60 + 20 = 80 menit. Total lembar = 3 x 80 = 240 lembar.',
    explanation_fast_trick:
      'Trik Kilat: 45 lembar per 15 menit = 3 lembar/menit. 1 jam 20 menit = 80 menit. 3 x 80 = 240!',
  },
  {
    id: '20000000-0000-4000-8000-000000000007',
    category: 'TIU',
    sub_topic: 'Penalaran Analitis',
    question_text:
      'Lima berkas (P, Q, R, S, T) harus diproses berurutan. Berkas P diproses sebelum Q. Berkas R diproses tepat setelah S. Berkas T diproses paling akhir. Jika S diproses pada urutan pertama, maka berkas yang diproses pada urutan keempat adalah...',
    options: [
      { label: 'A', text: 'P', score: 0 },
      { label: 'B', text: 'Q', score: 5 },
      { label: 'C', text: 'R', score: 0 },
      { label: 'D', text: 'S', score: 0 },
      { label: 'E', text: 'T', score: 0 },
    ],
    hint_keyword: 'Buat 5 slot: _ _ _ _ _ lalu isi posisi yang sudah pasti terlebih dahulu.',
    hint_elimination: 'Eliminasi D (urutan 1) dan E (urutan 5).',
    explanation_standard:
      'Urutan 5 = T (paling akhir). Urutan 1 = S. Karena R tepat setelah S, maka Urutan 2 = R. Tersisa slot 3 dan 4 untuk P dan Q. Karena P sebelum Q, maka Urutan 3 = P dan Urutan 4 = Q.',
    explanation_fast_trick:
      'Trik Kilat: Slot: [1:S] [2:R] [3:_] [4:_] [5:T]. P sebelum Q -> [3:P] [4:Q]. Jadi urutan ke-4 adalah Q.',
  },
  {
    id: '20000000-0000-4000-8000-000000000008',
    category: 'TIU',
    sub_topic: 'Analogi Kata',
    question_text:
      'ARSIP : MAP = ... : ...',
    options: [
      { label: 'A', text: 'SURAT : AMPLOP', score: 5 },
      { label: 'B', text: 'MEJA : KURSI', score: 0 },
      { label: 'C', text: 'KERTAS : PENA', score: 0 },
      { label: 'D', text: 'PRINTER : TINTA', score: 0 },
      { label: 'E', text: 'BINTANG : MALAM', score: 0 },
    ],
    hint_keyword: 'Buat kalimat penghubung: "ARSIP dimasukkan/disimpan di dalam MAP".',
    hint_elimination: 'Eliminasi B, C, D karena hubungannya berpasangan/alat bantu, bukan wadah.',
    explanation_standard:
      'Hubungan kata: Arsip adalah benda yang disimpan/dimasukkan ke dalam Map (wadah). Analogi yang sepadan adalah Surat disimpan/dimasukkan ke dalam Amplop.',
    explanation_fast_trick:
      'Trik Kilat: Jembatan kalimat "X disimpan di dalam Y". Surat disimpan di dalam Amplop.',
  },
  {
    id: '20000000-0000-4000-8000-000000000009',
    category: 'TIU',
    sub_topic: 'Perbandingan Kuantitatif',
    question_text:
      'Untuk mengarsipkan 300 berkas, 4 orang pegawai membutuhkan waktu 6 hari. Jika pimpinan menambah 2 orang pegawai lagi dengan kecepatan kerja sama, berapa hari pekerjaan tersebut selesai?',
    options: [
      { label: 'A', text: '3 hari', score: 0 },
      { label: 'B', text: '4 hari', score: 5 },
      { label: 'C', text: '5 hari', score: 0 },
      { label: 'D', text: '8 hari', score: 0 },
      { label: 'E', text: '9 hari', score: 0 },
    ],
    hint_keyword: 'Ini adalah perbandingan berbalik nilai (makin banyak orang, makin cepat selesai).',
    hint_elimination: 'Eliminasi D dan E karena waktu tidak mungkin bertambah jika pegawai ditambah.',
    explanation_standard:
      'Total beban kerja = 4 orang x 6 hari = 24 orang-hari. Jumlah pegawai baru = 4 + 2 = 6 orang. Waktu selesai = 24 / 6 = 4 hari.',
    explanation_fast_trick:
      'Trik Kilat: Kalikan awal (4 x 6 = 24), lalu bagi dengan total orang baru (4+2 = 6). 24 / 6 = 4 hari.',
  },
  {
    id: '20000000-0000-4000-8000-000000000010',
    category: 'TIU',
    sub_topic: 'Hitung Cepat',
    question_text:
      'Hasil dari 37,5% dari 240 ditambah 12,5% dari 160 adalah...',
    options: [
      { label: 'A', text: '90', score: 0 },
      { label: 'B', text: '100', score: 0 },
      { label: 'C', text: '110', score: 5 },
      { label: 'D', text: '120', score: 0 },
      { label: 'E', text: '130', score: 0 },
    ],
    hint_keyword: 'Hafalkan pecahan istimewa: 12,5% = 1/8 dan 37,5% = 3/8.',
    hint_elimination: 'Eliminasi A (90 baru hasil dari 37,5% x 240 saja).',
    explanation_standard:
      '37,5% = 3/8 -> (3/8) x 240 = 3 x 30 = 90. 12,5% = 1/8 -> (1/8) x 160 = 20. Total = 90 + 20 = 110.',
    explanation_fast_trick:
      'Trik Kilat: 3/8 x 240 = 90, 1/8 x 160 = 20. Jumlahkan: 90 + 20 = 110.',
  },

  // ==========================================
  // 10 SOAL TKP (Pelayanan Publik, TIK, Jejaring Kerja, Profesionalisme - Skor 1-5)
  // ==========================================
  {
    id: '30000000-0000-4000-8000-000000000001',
    category: 'TKP',
    sub_topic: 'Pelayanan Publik',
    question_text:
      'Anda bertugas di loket penerimaan tamu Kanwil Kemenkum. Seorang pemohon lansia datang dengan berkas yang kurang lengkap dan tampak kebingungan karena tidak terbiasa dengan formulir daring. Tindakan Anda adalah...',
    options: [
      { label: 'A', text: 'Meminta pemohon pulang dan menyuruh anaknya mengisi formulir dari rumah', score: 2 },
      { label: 'B', text: 'Menolak berkas secara langsung karena tidak memenuhi syarat sistem', score: 1 },
      { label: 'C', text: 'Menjelaskan kekurangan berkas dengan ramah serta memandu pengisian formulir daring di tempat hingga selesai', score: 5 },
      { label: 'D', text: 'Memberikan brosur tata cara pengisian agar dibaca sendiri di ruang tunggu', score: 3 },
      { label: 'E', text: 'Menerima berkas yang kurang tersebut dan menaruhnya di tumpukan belakang', score: 4 },
    ],
    hint_keyword: 'Pelayanan Publik TKP skor 5: ramah, solutif, proaktif membantu hingga tuntas.',
    hint_elimination: 'Eliminasi opsi pasif atau menolak mentah-mentah (A dan B).',
    explanation_standard:
      'Aspek Pelayanan Publik menilai kepedulian, keramahan, dan solusi nyata bagi masyarakat terutama kelompok rentan seperti lansia. Memandu pengisian dengan sabar dan ramah bernilai tertinggi (5).',
    explanation_fast_trick:
      'Trik Kilat TKP: Cari kata kerja aktif yang menyelesaikan masalah pemohon di tempat dengan ramah ("menjelaskan + memandu hingga selesai").',
  },
  {
    id: '30000000-0000-4000-8000-000000000002',
    category: 'TKP',
    sub_topic: 'TIK (Teknologi Informasi)',
    question_text:
      'Kantor Anda baru saja beralih menggunakan aplikasi persuratan elektronik (e-Office) baru, namun beberapa pegawai senior di subbagian Anda kesulitan mengoperasikannya sehingga pekerjaan menjadi lambat. Sikap Anda...',
    options: [
      { label: 'A', text: 'Fokus menyelesaikan pekerjaan sendiri agar target pribadi tercapai', score: 2 },
      { label: 'B', text: 'Mempelajari aplikasi dengan cepat lalu membuat panduan singkat dan mengajari rekan senior di sela waktu kerja', score: 5 },
      { label: 'C', text: 'Mengambil alih semua tugas input mereka setiap hari tanpa mengajari', score: 3 },
      { label: 'D', text: 'Mengusulkan ke atasan agar kembali ke cara manual saja', score: 1 },
      { label: 'E', text: 'Menyarankan mereka mengikuti kursus komputer di luar jam kantor', score: 4 },
    ],
    hint_keyword: 'TKP TIK skor 5: adaptif terhadap teknologi + berbagi ilmu/kolaborasi.',
    hint_elimination: 'Eliminasi D (menolak digitalisasi) dan A (individualistis).',
    explanation_standard:
      'Indikator TIK mengukur kemampuan beradaptasi dengan sistem digital sekaligus mendorong efektivitas tim. Menguasai sistem dan membantu rekan melalui panduan praktis memberi dampak paling positif.',
    explanation_fast_trick:
      'Trik Kilat TKP: Soal TIK -> jangan pilih kembali ke manual! Pilih "pelajari + buat panduan/ajari rekan".',
  },
  {
    id: '30000000-0000-4000-8000-000000000003',
    category: 'TKP',
    sub_topic: 'Profesionalisme',
    question_text:
      'Menjelang jam pulang kantor pukul 16.00 WIB, atasan meminta Anda segera merekapitulasi surat keluar bulan ini karena akan dibawa rapat pimpinan besok pagi pukul 08.00 WIB. Padahal Anda sudah berjanji makan malam bersama keluarga. Sikap Anda...',
    options: [
      { label: 'A', text: 'Menolak karena jam kerja sudah hampir habis', score: 1 },
      { label: 'B', text: 'Menyelesaikan rekapitulasi terlebih dahulu secara tuntas dan memberi tahu keluarga bahwa Anda akan sedikit terlambat', score: 5 },
      { label: 'C', text: 'Menyanggupi namun mengerjakannya besok pagi sebelum rapat dimulai', score: 3 },
      { label: 'D', text: 'Meminta rekan lain yang masih di kantor untuk menggantikan Anda', score: 2 },
      { label: 'E', text: 'Mengerjakan setengahnya dulu lalu sisanya dikerjakan di rumah sambil makan malam', score: 4 },
    ],
    hint_keyword: 'Profesionalisme skor 5: mendahulukan tanggung jawab mendesak tanpa mengorbankan kualitas.',
    hint_elimination: 'Eliminasi A (menolak tugas mendesak) dan D (melempar tanggung jawab).',
    explanation_standard:
      'Profesionalisme menuntut komitmen terhadap tugas kedinasan yang mendesak dan penting, dengan tetap menjaga komunikasi yang baik kepada keluarga.',
    explanation_fast_trick:
      'Trik Kilat TKP: Tugas mendesak atasan vs acara pribadi -> pilih "selesaikan tugas dulu sampai tuntas + komunikasi baik ke keluarga".',
  },
  {
    id: '30000000-0000-4000-8000-000000000004',
    category: 'TKP',
    sub_topic: 'Jejaring Kerja',
    question_text:
      'Dalam menyusun laporan tahunan Kanwil, bagian Anda membutuhkan data dari Divisi Pelayanan Hukum yang terkenal lambat merespons email resmi. Langkah paling efektif yang Anda lakukan adalah...',
    options: [
      { label: 'A', text: 'Menunggu saja sampai mereka membalas email meskipun melewati tenggat', score: 1 },
      { label: 'B', text: 'Melaporkan keterlambatan divisi tersebut langsung ke Kepala Kanwil', score: 2 },
      { label: 'C', text: 'Menghubungi narahubung divisi tersebut secara proaktif dengan sopan, menyampaikan urgensi tenggat waktu, dan menawarkan bantuan format data', score: 5 },
      { label: 'D', text: 'Mengirim email pengingat setiap 10 menit dengan huruf kapital', score: 3 },
      { label: 'E', text: 'Mengosongkan bagian data divisi tersebut pada laporan tahunan', score: 4 },
    ],
    hint_keyword: 'Jejaring Kerja skor 5: komunikasi proaktif, kolaboratif, menjaga hubungan baik antarunit.',
    hint_elimination: 'Eliminasi A (pasif) dan B (langsung eskalasi tanpa komunikasi persuasif).',
    explanation_standard:
      'Jejaring Kerja menilai kemampuan membangun koordinasi lintas unit secara konstruktif. Komunikasi proaktif, sopan, dan membantu mempermudah rekan unit lain bernilai 5.',
    explanation_fast_trick:
      'Trik Kilat TKP: Koordinasi antarunit macet -> pilih "komunikasi proaktif/koordinasi langsung dengan sopan + tawarkan solusi".',
  },
  {
    id: '30000000-0000-4000-8000-000000000005',
    category: 'TKP',
    sub_topic: 'Sosial Budaya',
    question_text:
      'Anda baru saja ditempatkan di Kantor Wilayah provinsi lain yang memiliki adat istiadat dan bahasa daerah berbeda dari daerah asal Anda. Rekan-rekan sering berbincang menggunakan bahasa daerah saat istirahat. Sikap Anda...',
    options: [
      { label: 'A', text: 'Menyendiri di meja kerja saat jam istirahat agar tidak canggung', score: 2 },
      { label: 'B', text: 'Meminta mereka selalu berbicara bahasa Indonesia bahkan saat istirahat', score: 3 },
      { label: 'C', text: 'Menghormati kebiasaan setempat, berusaha berbaur, dan mulai mempelajari kata-kata sapaan daerah mereka', score: 5 },
      { label: 'D', text: 'Mengajukan permohonan mutasi kembali ke daerah asal', score: 1 },
      { label: 'E', text: 'Tetap ramah namun hanya mau berteman dengan sesama perantau', score: 4 },
    ],
    hint_keyword: 'Sosial Budaya skor 5: adaptif, terbuka, menghargai kearifan lokal.',
    hint_elimination: 'Eliminasi D (menolak penempatan) dan A (menutup diri).',
    explanation_standard:
      'Kemampuan sosial budaya ASN tercermin dari keterbukaan beradaptasi di lingkungan kerja yang beragam tanpa bersikap eksklusif.',
    explanation_fast_trick:
      'Trik Kilat TKP: Lingkungan budaya baru -> pilih "menghormati + berbaur + belajar budaya setempat".',
  },
  {
    id: '30000000-0000-4000-8000-000000000006',
    category: 'TKP',
    sub_topic: 'Pelayanan Publik',
    question_text:
      'Seorang pemohon marah-marah di ruang pelayanan karena merasa proses pengurusan dokumennya terlalu lama, padahal berkas tersebut memang sedang dalam tahap verifikasi teknis sesuai SOP. Sikap Anda...',
    options: [
      { label: 'A', text: 'Membalas dengan nada tegas agar pemohon tidak semena-mena', score: 1 },
      { label: 'B', text: 'Mendengarkan keluhannya dengan tenang, meminta maaf atas ketidaknyamanannya, dan menjelaskan tahapan proses serta estimasi waktu secara transparan', score: 5 },
      { label: 'C', text: 'Memanggil petugas keamanan untuk segera mengeluarkan pemohon', score: 2 },
      { label: 'D', text: 'Menyuruh pemohon menunggu di luar hingga emosinya mereda', score: 3 },
      { label: 'E', text: 'Meminta rekan lain yang menggantikan Anda menghadapi pemohon tersebut', score: 4 },
    ],
    hint_keyword: 'Menghadapi komplain: tenang, empati, transparan terhadap SOP.',
    hint_elimination: 'Eliminasi A dan C (reaktif dan konfrontatif).',
    explanation_standard:
      'Dalam pelayanan publik, ketenangan emosional, empati, dan transparansi informasi progres layanan adalah kunci meredam komplain secara profesional.',
    explanation_fast_trick:
      'Trik Kilat TKP: Pemohon marah -> "dengarkan dengan tenang + jelaskan prosedur/estimasi secara transparan".',
  },
  {
    id: '30000000-0000-4000-8000-000000000007',
    category: 'TKP',
    sub_topic: 'TIK (Teknologi Informasi)',
    question_text:
      'Saat mengelola komputer kerja di bagian administrasi, Anda menerima email dari alamat mencurigakan yang berisi tautan "Pembaruan Data Gaji Pegawai Kemenkum" dan meminta Anda memasukkan kata sandi akun dinas. Tindakan Anda...',
    options: [
      { label: 'A', text: 'Mengklik tautan tersebut untuk memastikan keasliannya', score: 1 },
      { label: 'B', text: 'Tidak mengklik tautan, menandainya sebagai phishing, dan melaporkannya ke tim IT/keamanan siber kantor agar pegawai lain waspada', score: 5 },
      { label: 'C', text: 'Meneruskan email tersebut ke grup WhatsApp kantor untuk menanyakan kebenarannya', score: 3 },
      { label: 'D', text: 'Menghapus email tanpa memberi tahu siapa pun', score: 4 },
      { label: 'E', text: 'Membalas email tersebut dan menanyakan identitas pengirim', score: 2 },
    ],
    hint_keyword: 'Keamanan siber (Phishing) -> jangan klik + laporkan ke tim IT.',
    hint_elimination: 'Eliminasi A (berbahaya) dan C (berisiko membuat rekan lain ikut mengklik).',
    explanation_standard:
      'Kesadaran keamanan informasi merupakan bagian penting kompetensi TIK ASN. Menghindari tautan phishing dan melapor ke tim IT melindungi data instansi.',
    explanation_fast_trick:
      'Trik Kilat TKP: Email mencurigakan/phishing -> "jangan klik + lapor tim IT untuk pencegahan bersama".',
  },
  {
    id: '30000000-0000-4000-8000-000000000008',
    category: 'TKP',
    sub_topic: 'Profesionalisme',
    question_text:
      'Anda menyadari telah melakukan kesalahan pengetikan nomor surat pada surat dinas yang sudah ditandatangani pimpinan namun belum sempat dikirim ke instansi tujuan. Langkah Anda adalah...',
    options: [
      { label: 'A', text: 'Tetap mengirimkannya karena pimpinan sudah menandatangani', score: 1 },
      { label: 'B', text: 'Mencoret nomor yang salah dengan pulpen lalu menulis nomor baru', score: 2 },
      { label: 'C', text: 'Segera mengakui kekeliruan kepada pimpinan, menyiapkan surat perbaikan yang benar, dan memohon tanda tangan ulang sebelum dikirim', score: 5 },
      { label: 'D', text: 'Menyalahkan aplikasi penomoran otomatis yang error', score: 3 },
      { label: 'E', text: 'Menunda pengiriman surat hingga minggu depan agar tidak ketahuan', score: 4 },
    ],
    hint_keyword: 'Profesionalisme: akui kesalahan, segera perbaiki sesuai prosedur.',
    hint_elimination: 'Eliminasi A dan B (surat resmi negara tidak boleh dicoret-coret atau dikirim cacat administrasi).',
    explanation_standard:
      'Integritas dan profesionalisme menuntut tanggung jawab atas kesalahan kerja dengan memperbaikinya secara prosedural sebelum berdampak lebih luas.',
    explanation_fast_trick:
      'Trik Kilat TKP: Buat salah sebelum fatal -> "akui dengan jujur + ajukan perbaikan resmi".',
  },
  {
    id: '30000000-0000-4000-8000-000000000009',
    category: 'TKP',
    sub_topic: 'Jejaring Kerja',
    question_text:
      'Dalam sebuah rapat persiapan acara Kanwil, usulan teknis penataan arsip yang Anda sampaikan ditolak oleh mayoritas peserta rapat karena dianggap memakan waktu. Sikap Anda...',
    options: [
      { label: 'A', text: 'Meninggalkan ruang rapat karena merasa ide tidak dihargai', score: 1 },
      { label: 'B', text: 'Menerima keputusan rapat dengan lapang dada dan tetap berkontribusi maksimal menjalankan keputusan bersama', score: 5 },
      { label: 'C', text: 'Tetap menjalankan usulan sendiri secara diam-diam', score: 2 },
      { label: 'D', text: 'Berdiam diri saja selama sisa proyek berlangsung', score: 3 },
      { label: 'E', text: 'Mengkritik keputusan rapat di luar forum kepada rekan lain', score: 4 },
    ],
    hint_keyword: 'Legowo menerima keputusan bersama dan tetap berkontribusi optimal.',
    hint_elimination: 'Eliminasi A, C, E yang merusak kekompakan tim.',
    explanation_standard:
      'Kedewasaan berorganisasi dalam Jejaring Kerja ditunjukkan dengan menghormati keputusan forum dan tetap mendukung implementasinya secara aktif.',
    explanation_fast_trick:
      'Trik Kilat TKP: Ide ditolak rapat -> "terima lapang dada + dukung penuh keputusan bersama".',
  },
  {
    id: '30000000-0000-4000-8000-000000000010',
    category: 'TKP',
    sub_topic: 'Anti-Radikalisme',
    question_text:
      'Anda melihat rekan kerja baru di subbagian tata usaha mulai sering membagikan konten yang merendahkan ideologi Pancasila dan mengajak rekan lain menjauhi upacara bendera. Langkah bijak yang Anda lakukan adalah...',
    options: [
      { label: 'A', text: 'Ikut menjauhi upacara bendera agar tidak berdebat', score: 1 },
      { label: 'B', text: 'Mengajak berdiskusi secara persuasif tentang komitmen ASN terhadap Pancasila serta melaporkan indikasi tersebut kepada pimpinan/pembina kepegawaian jika berlanjut', score: 5 },
      { label: 'C', text: 'Memaki rekan tersebut di depan umum agar jera', score: 2 },
      { label: 'D', text: 'Membiarkannya karena itu hak berpendapat', score: 3 },
      { label: 'E', text: 'Mengucilkannya dari seluruh kegiatan kantor tanpa komunikasi', score: 4 },
    ],
    hint_keyword: 'Anti-Radikalisme: pendekatan persuasif + lapor pimpinan berwenang.',
    hint_elimination: 'Eliminasi A dan D (pembiaran terhadap paham anti-Pancasila).',
    explanation_standard:
      'ASN wajib setia pada Pancasila dan UUD 1945. Pencegahan radikalisme dilakukan secara persuasif, edukatif, dan terkoordinasi dengan atasan/pembina kepegawaian.',
    explanation_fast_trick:
      'Trik Kilat TKP: Indikasi radikalisme di kantor -> "persuasif + lapor pimpinan berwenang".',
  },

  // ==========================================
  // 10 SOAL SKB PENGADMINISTRASI PERKANTORAN KEMENKUM
  // ==========================================
  {
    id: '40000000-0000-4000-8000-000000000001',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Tata Naskah Dinas',
    question_text:
      'Dalam Tata Naskah Dinas Kementerian Hukum, bagian kepala surat (kop) pada naskah dinas resmi yang diterbitkan oleh Kantor Wilayah mencantumkan nama kementerian yang diikuti oleh...',
    options: [
      { label: 'A', text: 'Nama pribadi Kepala Kantor Wilayah', score: 0 },
      { label: 'B', text: 'Nama Kantor Wilayah Provinsi yang bersangkutan beserta alamat, telepon, dan laman resmi', score: 5 },
      { label: 'C', text: 'Nama gedung tempat kantor disewa', score: 0 },
      { label: 'D', text: 'Nomor induk pegawai penyusun konsep surat', score: 0 },
      { label: 'E', text: 'Daftar seluruh divisi di kantor pusat Jakarta', score: 0 },
    ],
    hint_keyword: 'Kop surat instansi vertikal mencantumkan unit kerja penerbit + alamat resmi.',
    hint_elimination: 'Eliminasi A, C, D karena tidak pernah dicantumkan di kop naskah dinas.',
    explanation_standard:
      'Sesuai pedoman Tata Naskah Dinas instansi pemerintah, kop surat unit pelaksana/kantor wilayah memuat lambang negara/logo kementerian, nama kementerian, nama kantor wilayah, alamat lengkap, nomor telepon/faksimile, dan laman resmi.',
    explanation_fast_trick:
      'Trik Kilat SKB: Kop Surat Kanwil = Kementerian + Nama Kanwil + Alamat/Kontak Resmi.',
  },
  {
    id: '40000000-0000-4000-8000-000000000002',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Kearsipan',
    question_text:
      'Arsip yang frekuensi penggunaannya masih tinggi dan secara langsung digunakan dalam penyelenggaraan administrasi sehari-hari di Subbagian Tata Usaha Kanwil Kemenkum disebut...',
    options: [
      { label: 'A', text: 'Arsip Statis', score: 0 },
      { label: 'B', text: 'Arsip Inaktif', score: 0 },
      { label: 'C', text: 'Arsip Aktif', score: 5 },
      { label: 'D', text: 'Arsip Musnah', score: 0 },
      { label: 'E', text: 'Arsip Duplikat', score: 0 },
    ],
    hint_keyword: 'UU No. 43 Tahun 2009 tentang Kearsipan: frekuensi penggunaan masih tinggi/sehari-hari.',
    hint_elimination: 'Eliminasi A (disimpan permanen di ANRI/lembaga kearsipan) dan B (frekuensi menurun).',
    explanation_standard:
      'Berdasarkan UU No. 43 Tahun 2009 tentang Kearsipan, Arsip Aktif adalah arsip yang frekuensi penggunaannya tinggi dan/atau terus-menerus dalam unit pengolah.',
    explanation_fast_trick:
      'Trik Kilat SKB: Tinggi & harian = Aktif | Menurun = Inaktif | Bernilai sejarah/permanen = Statis.',
  },
  {
    id: '40000000-0000-4000-8000-000000000003',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Kearsipan',
    question_text:
      'Daftar yang berisi sekurang-kurangnya jangka waktu penyimpanan atau retensi, jenis arsip, dan keterangan yang berisi rekomendasi tentang penetapan suatu jenis arsip dimusnahkan, dinilai kembali, atau dipermanenkan disebut...',
    options: [
      { label: 'A', text: 'Buku Agenda Surat Masuk', score: 0 },
      { label: 'B', text: 'Jadwal Retensi Arsip (JRA)', score: 5 },
      { label: 'C', text: 'Kartu Kendali Disposisi', score: 0 },
      { label: 'D', text: 'Berita Acara Serah Terima BMN', score: 0 },
      { label: 'E', text: 'Indeks Klasifikasi Wilayah', score: 0 },
    ],
    hint_keyword: 'Kata kunci: "jangka waktu penyimpanan / retensi" dan nasib akhir arsip.',
    hint_elimination: 'Eliminasi A, C, D yang merupakan instrumen surat-menyurat atau aset.',
    explanation_standard:
      'Jadwal Retensi Arsip (JRA) adalah daftar yang berisi jangka waktu penyimpanan arsip serta rekomendasi nasib akhir arsip (musnah, dinilai kembali, atau permanen/statis).',
    explanation_fast_trick:
      'Trik Kilat SKB: Jangka waktu simpan arsip + rekomendasi musnah/permanen = JRA (Jadwal Retensi Arsip).',
  },
  {
    id: '40000000-0000-4000-8000-000000000004',
    category: 'SKB_KEMENKUM',
    sub_topic: 'BMN',
    question_text:
      'Pengelolaan Barang Milik Negara (BMN) di lingkungan Kantor Wilayah Kemenkum wajib dicatat dalam aplikasi penatausahaan pemerintah. Salah satu tujuan utama inventarisasi BMN secara berkala adalah...',
    options: [
      { label: 'A', text: 'Mempermudah pegawai membawa pulang perangkat kantor', score: 0 },
      { label: 'B', text: 'Mengetahui jumlah, nilai, kondisi, dan keberadaan barang secara akurat guna tertib administrasi dan aset', score: 5 },
      { label: 'C', text: 'Menghindari pemeriksaan dari Badan Pemeriksa Keuangan', score: 0 },
      { label: 'D', text: 'Menghapus seluruh aset lama tanpa berita acara', score: 0 },
      { label: 'E', text: 'Mengganti seluruh perlengkapan kantor setiap enam bulan', score: 0 },
    ],
    hint_keyword: 'Inventarisasi BMN = pendataan kondisi, jumlah, nilai, dan keberadaan fisik aset.',
    hint_elimination: 'Eliminasi A, C, D yang melanggar hukum pengelolaan aset negara.',
    explanation_standard:
      'Inventarisasi BMN dilakukan untuk memperoleh data yang akurat mengenai jumlah, nilai, kondisi, dan lokasi aset negara agar tercipta tertib administrasi, tertib fisik, dan tertib hukum.',
    explanation_fast_trick:
      'Trik Kilat SKB: Inventarisasi BMN = tertib administrasi & kepastian jumlah/kondisi/lokasi aset.',
  },
  {
    id: '40000000-0000-4000-8000-000000000005',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Tata Naskah Dinas',
    question_text:
      'Lembar tertulis yang berisi petunjuk/arahan singkat dari pimpinan (misalnya Kepala Kanwil atau Kepala Bagian Tata Usaha) kepada bawahan mengenai tindak lanjut penyelesaian suatu surat masuk disebut...',
    options: [
      { label: 'A', text: 'Notula Rapat', score: 0 },
      { label: 'B', text: 'Lembar Disposisi', score: 5 },
      { label: 'C', text: 'Surat Kuasa', score: 0 },
      { label: 'D', text: 'Berita Acara', score: 0 },
      { label: 'E', text: 'Pengumuman', score: 0 },
    ],
    hint_keyword: 'Petunjuk tindak lanjut surat masuk dari pimpinan ke unit/bawahan.',
    hint_elimination: 'Eliminasi A (catatan jalannya rapat) dan C (pelimpahan wewenang).',
    explanation_standard:
      'Lembar Disposisi adalah alat komunikasi tertulis yang dilampirkan pada surat masuk berisi arahan/instruksi pimpinan kepada pejabat atau pelaksana terkait untuk menindaklanjuti isi surat.',
    explanation_fast_trick:
      'Trik Kilat SKB: Arahan pimpinan atas surat masuk = Lembar Disposisi.',
  },
  {
    id: '40000000-0000-4000-8000-000000000006',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Tusi Kemenkum',
    question_text:
      'Dalam struktur organisasi Kantor Wilayah Kementerian Hukum, tugas pengelolaan urusan kepegawaian, keuangan, tata usaha, perlengkapan, dan hubungan masyarakat secara umum berada di bawah koordinasi...',
    options: [
      { label: 'A', text: 'Divisi Pelayanan Hukum', score: 0 },
      { label: 'B', text: 'Divisi Peraturan Perundang-undangan dan Pembinaan Hukum', score: 0 },
      { label: 'C', text: 'Bagian Tata Usaha dan Umum / Kesekretariatan Kanwil', score: 5 },
      { label: 'D', text: 'Balai Harta Peninggalan', score: 0 },
      { label: 'E', text: 'Majelis Pengawas Wilayah Notaris', score: 0 },
    ],
    hint_keyword: 'Urusan internal perkantoran (SDM, keuangan, TU, BMN, humas).',
    hint_elimination: 'Eliminasi A dan B yang merupakan divisi teknis substantif hukum.',
    explanation_standard:
      'Fungsi dukungan manajemen internal perkantoran (tata usaha, kepegawaian, keuangan, perlengkapan/BMN, dan humas) pada Kantor Wilayah dilaksanakan oleh unsur Tata Usaha dan Umum.',
    explanation_fast_trick:
      'Trik Kilat SKB: Kepegawaian + Keuangan + TU + BMN = Tata Usaha dan Umum.',
  },
  {
    id: '40000000-0000-4000-8000-000000000007',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Administrasi Perkantoran',
    question_text:
      'Pada sistem penyimpanan arsip berdasarkan klasifikasi masalah/perihal (subject filing), surat tentang "Usulan Kenaikan Pangkat Pegawai" dan "Daftar Hadir Bulanan" paling tepat dikelompokkan dalam pokok masalah...',
    options: [
      { label: 'A', text: 'Keuangan (KU)', score: 0 },
      { label: 'B', text: 'Kepegawaian (KP)', score: 5 },
      { label: 'C', text: 'Perlengkapan (PL)', score: 0 },
      { label: 'D', text: 'Hukum dan Peraturan (HK)', score: 0 },
      { label: 'E', text: 'Hubungan Masyarakat (HM)', score: 0 },
    ],
    hint_keyword: 'Lihat subjek utamanya: kenaikan pangkat & daftar hadir pegawai.',
    hint_elimination: 'Eliminasi A, C, D, E karena tidak berkaitan langsung dengan SDM pegawai.',
    explanation_standard:
      'Dalam kode klasifikasi arsip pemerintah, urusan kenaikan pangkat, cuti, absensi, dan pembinaan SDM masuk ke dalam rumpun Kepegawaian (KP).',
    explanation_fast_trick:
      'Trik Kilat SKB: Pangkat/Cuti/Absen = Kepegawaian (KP). Pengadaan barang = Perlengkapan/BMN.',
  },
  {
    id: '40000000-0000-4000-8000-000000000008',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Administrasi Digital',
    question_text:
      'Penggunaan Tanda Tangan Elektronik (TTE) tersertifikasi dalam sistem persuratan dinas instansi pemerintah bertujuan utama untuk...',
    options: [
      { label: 'A', text: 'Menghilangkan seluruh arsip digital setelah surat dibaca', score: 0 },
      { label: 'B', text: 'Menjamin keautentikan, keutuhan dokumen, dan nirsangkal (non-repudiation) secara hukum', score: 5 },
      { label: 'C', text: 'Memperbanyak penggunaan kertas dan tinta printer kantor', score: 0 },
      { label: 'D', text: 'Membuat surat bisa diedit ulang setelah ditandatangani tanpa jejak', score: 0 },
      { label: 'E', text: 'Menggantikan fungsi kode klasifikasi arsip', score: 0 },
    ],
    hint_keyword: 'UU ITE & SPBE: fungsi TTE tersertifikasi (BSrE).',
    hint_elimination: 'Eliminasi C (justru paperless) dan D (TTE justru mencegah perubahan tanpa jejak).',
    explanation_standard:
      'Tanda Tangan Elektronik tersertifikasi menjamin identitas penanda tangan (autentikasi), memastikan isi dokumen tidak berubah (integritas), dan mencegah penyangkalan (non-repudiation).',
    explanation_fast_trick:
      'Trik Kilat SKB: TTE = Autentik + Utuh + Nirsangkal (sah secara hukum tanpa perlu tanda tangan basah).',
  },
  {
    id: '40000000-0000-4000-8000-000000000009',
    category: 'SKB_KEMENKUM',
    sub_topic: 'BMN',
    question_text:
      'Printer di ruang Subbagian Tata Usaha rusak berat sehingga tidak dapat diperbaiki lagi dan biaya perbaikannya melebihi nilai ekonomisnya. Prosedur administrasi BMN yang tepat terhadap aset tersebut adalah...',
    options: [
      { label: 'A', text: 'Langsung membuangnya ke tempat sampah tanpa pencatatan', score: 0 },
      { label: 'B', text: 'Mengusulkan penghapusan BMN sesuai prosedur setelah melalui pemeriksaan/berita acara kondisi barang', score: 5 },
      { label: 'C', text: 'Menjualnya secara pribadi dan uangnya dipakai membeli kopi kantor', score: 0 },
      { label: 'D', text: 'Membiarkannya tetap tercatat sebagai barang kondisi baik di aplikasi', score: 0 },
      { label: 'E', text: 'Memberikannya kepada keluarga pegawai tanpa izin', score: 0 },
    ],
    hint_keyword: 'Aset negara rusak berat tidak boleh dibuang/dijual sembarangan; harus melalui mekanisme Penghapusan BMN.',
    hint_elimination: 'Eliminasi A, C, E yang merupakan penyalahgunaan aset negara.',
    explanation_standard:
      'Setiap BMN yang rusak berat dan tidak ekonomis harus diusulkan penetapan status kondisi rusak berat dan proses penghapusan BMN secara resmi agar keluar dari daftar barang secara akuntabel.',
    explanation_fast_trick:
      'Trik Kilat SKB: BMN rusak berat -> Usulkan Penghapusan BMN dengan Berita Acara resmi.',
  },
  {
    id: '40000000-0000-4000-8000-000000000010',
    category: 'SKB_KEMENKUM',
    sub_topic: 'Tusi Kemenkum',
    question_text:
      'Layanan hukum yang menjadi tugas dan fungsi Kementerian Hukum di tingkat Kantor Wilayah meliputi pelayanan administrasi hukum umum, kekayaan intelektual, serta fasilitasi perancangan peraturan daerah. Layanan yang termasuk dalam ruang lingkup Administrasi Hukum Umum (AHU) adalah...',
    options: [
      { label: 'A', text: 'Pendaftaran merek dagang dan hak cipta', score: 0 },
      { label: 'B', text: 'Layanan pengesahan badan hukum, kenotariatan, dan kewarganegaraan', score: 5 },
      { label: 'C', text: 'Penerbitan surat izin mengemudi kendaraan dinas', score: 0 },
      { label: 'D', text: 'Pengelolaan pajak daerah dan retribusi pasar', score: 0 },
      { label: 'E', text: 'Pembuatan paspor dan izin tinggal warga negara asing', score: 0 },
    ],
    hint_keyword: 'AHU = badan hukum (PT/Yayasan/Perkumpulan), notaris, pewarganegaraan, apostille.',
    hint_elimination: 'Eliminasi A (Kekayaan Intelektual/KI) dan E (Imigrasi, kini di kementerian terpisah).',
    explanation_standard:
      'Direktorat Jenderal Administrasi Hukum Umum (AHU) membidangi layanan badan hukum (PT, Yayasan, Perkumpulan), kenotariatan, fidusia, apostille, dan kewarganegaraan.',
    explanation_fast_trick:
      'Trik Kilat SKB Kemenkum: Merek/Paten/Hak Cipta = KI | Badan Hukum/Notaris/Kewarganegaraan = AHU.',
  },

  // ==========================================
  // 10 SOAL SKB RADIOGRAFER TERAMPIL (KEMENKES)
  // ==========================================
  {
    id: '50000000-0000-4000-8000-000000000001',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Proteksi Radiasi',
    question_text:
      'Prinsip utama proteksi radiasi untuk meminimalkan paparan radiasi eksterna terhadap pekerja radiasi dan pasien dikenal dengan tiga pilar pengendalian, yaitu...',
    options: [
      { label: 'A', text: 'Suhu ruangan, kelembapan, dan ventilasi udara', score: 0 },
      { label: 'B', text: 'Waktu (Time), Jarak (Distance), dan Penahan/Perisai (Shielding)', score: 5 },
      { label: 'C', text: 'Tegangan listrik, arus air, dan ukuran ruangan', score: 0 },
      { label: 'D', text: 'Kecepatan cetak film, jenis kaset, dan merk detektor', score: 0 },
      { label: 'E', text: 'Pencahayaan ruangan, warna dinding, dan tinggi meja', score: 0 },
    ],
    hint_keyword: '3 faktor dasar proteksi radiasi eksterna + prinsip ALARA.',
    hint_elimination: 'Eliminasi A, C, D, E yang tidak mengendalikan laju dosis radiasi pengion.',
    explanation_standard:
      'Pengendalian bahaya radiasi eksterna menerapkan prinsip ALARA (As Low As Reasonably Achievable) melalui tiga cara: memperpendek waktu paparan, memperbesar jarak dari sumber (hukum kuadrat terbalik), dan menggunakan perisai/shielding (Pb/beton).',
    explanation_fast_trick:
      'Trik Kilat Radiografer: 3 Pilar Proteksi Radiasi = Waktu (sesingkat mungkin) + Jarak (sejauh mungkin) + Shielding (Pb).',
  },
  {
    id: '50000000-0000-4000-8000-000000000002',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Proteksi Radiasi',
    question_text:
      'Menurut peraturan BAPETEN mengenai keselamatan radiasi, Nilai Batas Dosis (NBD) efektif rata-rata untuk pekerja radiasi selama 5 tahun berturut-turut tidak boleh melebihi...',
    options: [
      { label: 'A', text: '1 mSv per tahun', score: 0 },
      { label: 'B', text: '5 mSv per tahun', score: 0 },
      { label: 'C', text: '20 mSv per tahun', score: 5 },
      { label: 'D', text: '100 mSv per tahun', score: 0 },
      { label: 'E', text: '500 mSv per tahun', score: 0 },
    ],
    hint_keyword: 'Bedakan NBD Masyarakat Umum (1 mSv/tahun) vs Pekerja Radiasi (20 mSv/tahun).',
    hint_elimination: 'Eliminasi A (untuk masyarakat umum) dan E (untuk dosis lokal kulit/ekstremitas).',
    explanation_standard:
      'Berdasarkan Perka BAPETEN (mengacu rekomendasi ICRP), NBD dosis efektif pekerja radiasi adalah rata-rata 20 mSv per tahun dalam periode 5 tahun (dan tidak melebihi 50 mSv dalam 1 tahun tertentu). Untuk masyarakat umum batasnya 1 mSv/tahun.',
    explanation_fast_trick:
      'Trik Kilat: Pekerja Radiasi = 20 mSv/thn | Masyarakat Umum = 1 mSv/thn | Lensa mata pekerja = 20 mSv/thn.',
  },
  {
    id: '50000000-0000-4000-8000-000000000003',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Fisika Radiasi & Eksposi',
    question_text:
      'Dalam pengaturan faktor eksposi pesawat sinar-X, parameter yang secara langsung mengontrol daya tembus (energi/kualitas) berkas sinar-X serta kontras radiograf adalah...',
    options: [
      { label: 'A', text: 'mAs (miliampere-second)', score: 0 },
      { label: 'B', text: 'kVp (kilovoltage peak)', score: 5 },
      { label: 'C', text: 'FFD / SID (Source to Image Distance)', score: 0 },
      { label: 'D', text: 'Grid ratio', score: 0 },
      { label: 'E', text: 'Ukuran fokus anoda', score: 0 },
    ],
    hint_keyword: 'Kualitas/daya tembus sinar-X ditentukan oleh beda potensial tabung (kilovolt).',
    hint_elimination: 'Eliminasi A (mAs mengontrol kuantitas/jumlah foton dan densitas).',
    explanation_standard:
      'Kilovoltage peak (kVp) menentukan energi maksimum foton sinar-X sehingga mengatur daya tembus berkas dan kontras gambar. Sedangkan mAs menentukan jumlah foton (kuantitas) yang memengaruhi densitas/kehitaman radiograf.',
    explanation_fast_trick:
      'Trik Kilat: kVp = Kualitas (daya tembus & kontras) | mAs = Kuantitas (jumlah sinar & densitas).',
  },
  {
    id: '50000000-0000-4000-8000-000000000004',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Teknik Radiografi',
    question_text:
      'Pada pemeriksaan radiografi Thoraks rutin untuk mengevaluasi ukuran jantung secara akurat agar tidak terjadi magnifikasi berlebih, proyeksi dan jarak pemotretan standar yang digunakan adalah...',
    options: [
      { label: 'A', text: 'Proyeksi AP dengan FFD 100 cm', score: 0 },
      { label: 'B', text: 'Proyeksi PA (Postero-Anterior) dengan FFD 150–180 cm', score: 5 },
      { label: 'C', text: 'Proyeksi Oblique dengan FFD 80 cm', score: 0 },
      { label: 'D', text: 'Proyeksi Lordotik dengan FFD 90 cm', score: 0 },
      { label: 'E', text: 'Proyeksi Supine tanpa inspirasi', score: 0 },
    ],
    hint_keyword: 'Jantung berada di sisi anterior rongga dada -> harus sedekat mungkin dengan detektor/kaset.',
    hint_elimination: 'Eliminasi A (AP memperbesar bayangan jantung karena jantung lebih jauh dari detektor).',
    explanation_standard:
      'Proyeksi PA (sinar masuk dari punggung ke dada) menempatkan jantung dekat ke detektor/kaset, dan FFD jauh (150–180 cm / 6 feet) meminimalkan magnifikasi sehingga Cardiothoracic Ratio (CTR) dapat dinilai akurat.',
    explanation_fast_trick:
      'Trik Kilat: Thoraks rutin jantung = PA + FFD jauh (150–180 cm) + inspirasi penuh.',
  },
  {
    id: '50000000-0000-4000-8000-000000000005',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Pencitraan Digital (CR/DR)',
    question_text:
      'Penggunaan Grid (kisi-kisi timbal) pada pemeriksaan bagian tubuh yang tebal seperti Abdomen atau Lumbal bertujuan utama untuk...',
    options: [
      { label: 'A', text: 'Menurunkan dosis radiasi pasien hingga nol', score: 0 },
      { label: 'B', text: 'Menyerap radiasi hambur (scatter radiation) sebelum mencapai detektor sehingga kontras gambar meningkat', score: 5 },
      { label: 'C', text: 'Mempercepat waktu eksposi hingga seperseribu detik', score: 0 },
      { label: 'D', text: 'Menghilangkan kebutuhan kalibrasi detektor', score: 0 },
      { label: 'E', text: 'Memperbesar ukuran objek anatomi secara sengaja', score: 0 },
    ],
    hint_keyword: 'Objek tebal (> 10–12 cm) menghasilkan banyak radiasi hambur (Compton scatter) yang menurunkan kontras.',
    hint_elimination: 'Eliminasi A (penggunaan grid justru menuntut kenaikan faktor eksposi agar radiograf tidak underexposed).',
    explanation_standard:
      'Grid terdiri dari bilah timbal (Pb) dan bahan pengisi radiolusen yang menyerap foton hambur (scatter) yang datang menyudut, sehingga hanya foton primer yang mencapai detektor dan kontras radiograf tetap tajam.',
    explanation_fast_trick:
      'Trik Kilat: Fungsi Grid = serap scatter radiation -> tingkatkan kontras citra.',
  },
  {
    id: '50000000-0000-4000-8000-000000000006',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Quality Control & Alat',
    question_text:
      'Alat pemantau dosis radiasi perorangan (dosimeter pasif) yang wajib dikenakan radiografer selama bertugas di area radiasi dan dibaca secara berkala (umumnya per bulan/triwulan) adalah...',
    options: [
      { label: 'A', text: 'Stetoskop dan tensimeter', score: 0 },
      { label: 'B', text: 'TLD Badge (Thermoluminescent Dosimeter) atau Film Badge', score: 5 },
      { label: 'C', text: 'Oksimeter jari', score: 0 },
      { label: 'D', text: 'Termometer inframerah', score: 0 },
      { label: 'E', text: 'Elektrokardiograf', score: 0 },
    ],
    hint_keyword: 'Monitoring dosis personal pekerja radiasi (BAPETEN).',
    hint_elimination: 'Eliminasi A, C, D, E yang merupakan alat pemeriksaan klinis tanda vital.',
    explanation_standard:
      'Setiap pekerja radiasi wajib memakai dosimeter perorangan (seperti TLD Badge, OSL, atau Film Badge) di bagian dada/kerah baju untuk memantau akumulasi dosis radiasi yang diterima secara berkala.',
    explanation_fast_trick:
      'Trik Kilat: Dosimeter perorangan radiografer = TLD Badge / Film Badge.',
  },
  {
    id: '50000000-0000-4000-8000-000000000007',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Keselamatan Pasien',
    question_text:
      'Sebelum melakukan pemeriksaan radiografi abdomen/pelvis pada seorang pasien wanita usia subur, tindakan wajib yang harus dilakukan radiografer sesuai standar keselamatan radiasi adalah...',
    options: [
      { label: 'A', text: 'Langsung melakukan eksposi tanpa bertanya agar antrean cepat', score: 0 },
      { label: 'B', text: 'Menanyakan riwayat menstruasi terakhir / kemungkinan kehamilan (prinsip 10-day rule / verifikasi kehamilan) dan konfirmasi ke dokter pengirim bila hamil', score: 5 },
      { label: 'C', text: 'Meningkatkan kVp maksimal agar pemeriksaan selesai dalam satu kali foto', score: 0 },
      { label: 'D', text: 'Meminta pasien menahan napas selama dua menit', score: 0 },
      { label: 'E', text: 'Melepas semua tanda pengenal pasien sebelum masuk ruang X-ray', score: 0 },
    ],
    hint_keyword: 'Janin sangat sensitif terhadap radiasi pengion (efek deterministik & stokastik).',
    hint_elimination: 'Eliminasi A, C, D yang membahayakan keselamatan pasien.',
    explanation_standard:
      'Radiasi pengion berisiko tinggi bagi janin terutama pada trimester awal. Radiografer wajib melakukan skrining kemungkinan kehamilan pada wanita usia subur sebelum eksposi area abdomen/pelvis.',
    explanation_fast_trick:
      'Trik Kilat: Pasien wanita usia subur + foto abdomen/pelvis -> WAJIB tanya kemungkinan hamil / HPHT.',
  },
  {
    id: '50000000-0000-4000-8000-000000000008',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Teknik Radiografi',
    question_text:
      'Jika seorang pasien datang dengan klinis kecurigaan perforasi organ berongga (udara bebas/pneumoperitoneum) di rongga abdomen dan mampu berdiri, proyeksi terbaik yang menampakkan udara bebas di bawah diafragma adalah...',
    options: [
      { label: 'A', text: 'Abdomen AP Supine (terlentang)', score: 0 },
      { label: 'B', text: 'Abdomen Erect (tegak) atau Left Lateral Decubitus (LLD)', score: 5 },
      { label: 'C', text: 'Skull Lateral', score: 0 },
      { label: 'D', text: 'Pedis AP', score: 0 },
      { label: 'E', text: 'Waters Proyeksi', score: 0 },
    ],
    hint_keyword: 'Udara bergerak naik ke titik tertinggi rongga peritoneum karena gravitasi.',
    hint_elimination: 'Eliminasi C, D, E (bukan area abdomen) dan A (udara bebas sulit terlihat pada posisi terlentang).',
    explanation_standard:
      'Pada posisi Erect (tegak), udara bebas akibat perforasi akan naik berkumpul tepat di bawah kubah diafragma kanan. Bila pasien tidak mampu berdiri, gunakan Left Lateral Decubitus (LLD) agar udara naik ke sisi kanan atas (antara hati dan dinding abdomen).',
    explanation_fast_trick:
      'Trik Kilat: Pneumoperitoneum / udara bebas -> Abdomen Erect atau LLD (Left Lateral Decubitus).',
  },
  {
    id: '50000000-0000-4000-8000-000000000009',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Quality Control & APD',
    question_text:
      'Untuk menjaga integritas lapisan timbal (Pb) di dalam Apron Proteksi Radiasi agar tidak retak dan bocor radiasi, cara penyimpanan apron setelah digunakan yang paling benar adalah...',
    options: [
      { label: 'A', text: 'Dilipat rapi dan ditumpuk di dalam lemari kecil', score: 0 },
      { label: 'B', text: 'Digantung tegak pada gantungan (hanger) khusus apron tanpa dilipat', score: 5 },
      { label: 'C', text: 'Digulung kencang lalu diikat tali', score: 0 },
      { label: 'D', text: 'Dijemur di bawah terik matahari setiap siang', score: 0 },
      { label: 'E', text: 'Dicuci menggunakan mesin cuci putaran tinggi', score: 0 },
    ],
    hint_keyword: 'Pelapis karet timbal (Pb) mudah patah/retak jika tertekuk atau terlipat.',
    hint_elimination: 'Eliminasi A, C, E yang merusak struktur internal timbal apron.',
    explanation_standard:
      'Apron timbal tidak boleh dilipat atau digulung karena dapat menimbulkan retakan (crack) pada lembaran Pb sehingga radiasi menembus celah tersebut. Apron wajib digantung lurus pada hanger khusus dan diuji kelayakannya secara berkala dengan fluoroskopi/radiografi.',
    explanation_fast_trick:
      'Trik Kilat: Apron Pb -> Wajib DIGANTUNG lurus (jangan pernah dilipat/digulung).',
  },
  {
    id: '50000000-0000-4000-8000-000000000010',
    category: 'SKB_RADIOGRAFER',
    sub_topic: 'Tusi Kemenkes',
    question_text:
      'Dalam rangka mendukung transformasi layanan kesehatan primer di lingkungan Direktorat Jenderal Kesehatan Primer dan Komunitas Kementerian Kesehatan, peran radiografer terampil di fasilitas pelayanan kesehatan tingkat pertama/komunitas (seperti Puskesmas/Klinik/RS Pratama) terutama berfokus pada...',
    options: [
      { label: 'A', text: 'Melakukan tindakan bedah saraf dan meresepkan antibiotik', score: 0 },
      { label: 'B', text: 'Menyelenggarakan pelayanan radiografi diagnostik dasar (seperti skrining TB paru via foto thoraks) secara aman, bermutu, dan sesuai standar proteksi radiasi', score: 5 },
      { label: 'C', text: 'Mengeluarkan izin edar alat kesehatan secara nasional', score: 0 },
      { label: 'D', text: 'Menetapkan tarif iuran BPJS Kesehatan', score: 0 },
      { label: 'E', text: 'Mengaudit laporan keuangan seluruh rumah sakit swasta', score: 0 },
    ],
    hint_keyword: 'Kewenangan jabatan fungsional Radiografer Terampil + layanan kesehatan primer (deteksi dini/skrining).',
    hint_elimination: 'Eliminasi A (kewenangan dokter spesialis), C, D, E (bukan tugas fungsional radiografer).',
    explanation_standard:
      'Radiografer Terampil melaksanakan kegiatan pelayanan radiologi diagnostik sesuai standar prosedur operasional dan keselamatan radiasi, termasuk mendukung program kesehatan primer seperti skrining Tuberkulosis (TB) dan penegakan diagnosis awal.',
    explanation_fast_trick:
      'Trik Kilat Tusi Kemenkes: Radiografer Terampil = pelayanan radiografi diagnostik bermutu & aman (skrining/deteksi dini) sesuai proteksi radiasi.',
  },
];
