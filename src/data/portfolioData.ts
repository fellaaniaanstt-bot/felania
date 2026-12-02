export interface SkillItem {
  id: 'analisis' | 'penjadwalan' | 'monitoring';
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  focusPoints: string[];
  parameters: { label: string; value: string }[];
  deliverable: string;
}

export interface FlowchartNode {
  id: string;
  stepNumber: string;
  type: 'start' | 'process' | 'decision' | 'outcome' | 'end';
  title: string;
  shortLabel: string;
  description: string;
  parameters: string[];
  output: string;
}

export interface SchedulingStep {
  number: string;
  title: string;
  description: string;
  keyQuestion: string;
}

export interface PlatformSchedule {
  id: 'instagram' | 'tiktok' | 'linkedin';
  name: string;
  audienceBehavior: string;
  cadenceSummary: string;
  bestWindows: string;
  rows: {
    day: string;
    time: string;
    format: string;
    pillar: string;
    rationale: string;
  }[];
}

export interface MonitoringStage {
  id: string;
  number: string;
  timeframe: string;
  title: string;
  objective: string;
  metricsChecked: string[];
  actionTaken: string;
}

export interface CasePreset {
  id: string;
  label: string;
  format: string;
  reach: number;
  likes: number;
  comments: number;
  saves: number;
  shares: number;
}

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'analisis',
    number: '01',
    title: 'Analisis Audiens',
    subtitle: 'Memahami siapa yang mendengarkan sebelum pesan dirancang',
    summary:
      'Memetakan karakteristik demografis, kebiasaan konsumsi media, serta waktu aktif audiens agar setiap kampanye komunikasi digital relevan dan tepat sasaran.',
    focusPoints: [
      'Segmentasi audiens berdasarkan usia, latar belakang, dan pola aktivitas digital harian.',
      'Identifikasi topik yang memicu rasa ingin tahu, diskusi komentar, serta penyimpanan konten.',
      'Pembacaan kurva jam aktif audiens dari data insight untuk menghindari penumpukan pesan.',
    ],
    parameters: [
      { label: 'Fokus Data', value: 'Demografi & Jam Aktif' },
      { label: 'Metode', value: 'Audit Insight & Social Listening' },
      { label: 'Hasil', value: 'Persona & Peta Minat Audiens' },
    ],
    deliverable: 'Dokumen Profil Audiens & Rekomendasi Gaya Bahasa Komunikasi',
  },
  {
    id: 'penjadwalan',
    number: '02',
    title: 'Perencanaan dan Penjadwalan Konten',
    subtitle: 'Menata ritme pesan agar konsisten dan tidak membebani audiens',
    summary:
      'Menyusun kalender editorial yang menyeimbangkan pilar informasi, edukasi, dan interaksi, lengkap dengan penentuan format serta waktu tayang yang paling efektif.',
    focusPoints: [
      'Pembagian proporsi pilar konten (edukatif, interaktif, dan informasi kelembagaan/brand).',
      'Penentuan variasi format visual seperti carousel, video pendek, dan cerita harian.',
      'Penetapan jadwal unggah berdasarkan proses analisis waktu aktif dan kepadatan lini masa.',
    ],
    parameters: [
      { label: 'Fokus Data', value: 'Pilar & Kalender Editorial' },
      { label: 'Metode', value: 'Matriks Format & Uji Waktu' },
      { label: 'Hasil', value: 'Jadwal Tayang Mingguan Terstruktur' },
    ],
    deliverable: 'Editorial Content Plan & Matriks Waktu Unggah Multi-Platform',
  },
  {
    id: 'monitoring',
    number: '03',
    title: 'Monitoring dan Evaluasi Performa Konten',
    subtitle: 'Mengubah angka interaksi menjadi keputusan komunikasi yang terukur',
    summary:
      'Memantau pergerakan engagement sejak jam-jam awal publikasi hingga akhir periode kampanye untuk menilai efektivitas pesan dan menyusun perbaikan berkelanjutan.',
    focusPoints: [
      'Pemantauan sinyal awal (jangkauan, rasio klik, dan respons komentar) pada 24 jam pertama.',
      'Pemisahan metrik permukaan (views/likes) dari metrik kedalaman minat (saves/shares).',
      'Penyusunan laporan evaluasi berkala berisi rekomendasi konten yang perlu dipertahankan atau diubah.',
    ],
    parameters: [
      { label: 'Fokus Data', value: 'Engagement Rate & Retensi' },
      { label: 'Metode', value: 'Audit Berkala & A/B Comparison' },
      { label: 'Hasil', value: 'Laporan Evaluasi & Rencana Iterasi' },
    ],
    deliverable: 'Laporan Performa Konten Bulanan & Peta Rekomendasi Konten',
  },
];

export const FLOWCHART_NODES: Record<string, FlowchartNode> = {
  mulai: {
    id: 'mulai',
    stepNumber: '01',
    type: 'start',
    title: 'Identifikasi Tujuan & Materi Konten',
    shortLabel: 'Mulai: Materi & Tujuan',
    description:
      'Tahap awal memastikan setiap konten memiliki tujuan komunikasi yang jelas—apakah untuk mengedukasi, memancing interaksi, atau menyampaikan pengumuman cepat.',
    parameters: ['Pilar konten', 'Format visual (Carousel / Reels / Story)', 'Urgensi waktu tayang'],
    output: 'Klasifikasi jenis pesan siap uji waktu.',
  },
  audit: {
    id: 'audit',
    stepNumber: '02',
    type: 'process',
    title: 'Audit Data Jam Aktif Audiens',
    shortLabel: 'Audit Jam Aktif',
    description:
      'Mengumpulkan data historis 30 hari terakhir dari dashboard insight untuk membaca jam ketika mayoritas pengikut membuka aplikasi secara aktif.',
    parameters: ['Grafik pengikut aktif per jam', 'Perbandingan hari kerja vs akhir pekan', 'Zona waktu audiens utama'],
    output: 'Daftar 3 kandidat rentang jam potensial.',
  },
  keputusan_jenis: {
    id: 'keputusan_jenis',
    stepNumber: '03',
    type: 'decision',
    title: 'Evaluasi Kedalaman & Durasi Konsumsi Konten',
    shortLabel: 'Butuh Fokus Baca?',
    description:
      'Titik keputusan krusial: konten mendalam (seperti carousel riset atau panduan) membutuhkan waktu luang audiens, sedangkan video ringan cocok di sela aktivitas.',
    parameters: ['Estimasi waktu baca > 45 detik', 'Tingkat kepadatan informasi', 'Kebiasaan scrolling segmen target'],
    output: 'Penentuan jalur waktu unggah primer atau sekunder.',
  },
  jalur_mendalam: {
    id: 'jalur_mendalam',
    stepNumber: '04A',
    type: 'outcome',
    title: 'Slot Prime Time Sore–Malam (18.30 – 20.30 WIB)',
    shortLabel: 'Jalur A: Sore–Malam',
    description:
      'Dipilih untuk konten edukatif, carousel berlapis, atau artikel ringkas karena audiens mahasiswa dan pekerja sudah selesai beraktivitas dan lebih siap membaca serta menyimpan konten.',
    parameters: ['Rentang 18.30 – 20.30 WIB', 'Kondisi audiens santai & fokus', 'Potensi Save tinggi'],
    output: 'Kandidat jadwal utama untuk konten edukatif.',
  },
  jalur_ringan: {
    id: 'jalur_ringan',
    stepNumber: '04B',
    type: 'outcome',
    title: 'Slot Jeda Siang & Pagi (07.30 – 09.00 / 11.45 – 13.00 WIB)',
    shortLabel: 'Jalur B: Pagi / Siang',
    description:
      'Optimal untuk video singkat, pembaruan cepat, atau konten interaktif ringan yang dikonsumsi saat perjalanan pagi maupun jam istirahat makan siang.',
    parameters: ['Rentang istirahat singkat', 'Durasi konsumsi < 30 detik', 'Potensi Share & Like cepat'],
    output: 'Kandidat jadwal utama untuk konten ringan/cepat.',
  },
  cek_kompetitor: {
    id: 'cek_kompetitor',
    stepNumber: '05',
    type: 'process',
    title: 'Cek Kepadatan Lini Masa & Uji Coba 14 Hari',
    shortLabel: 'Uji Coba & Cek Lini Masa',
    description:
      'Menghindari bentrok dengan jam unggah akun sejenis di menit yang sama (misal menggeser 15 menit dari jam bulat) lalu menguji konsistensi performa selama 2 minggu.',
    parameters: ['Offset 15 menit dari jam tepat', 'Perbandingan Reach 60 menit pertama', 'Stabilitas interaksi 3 siklus'],
    output: 'Validasi efektivitas jam unggah berbasis bukti.',
  },
  kunci_jadwal: {
    id: 'kunci_jadwal',
    stepNumber: '06',
    type: 'end',
    title: 'Penetapan Slot Resmi di Kalender Editorial',
    shortLabel: 'Kunci Kalender Editorial',
    description:
      'Jam yang terbukti menghasilkan jangkauan organik dan rasio simpan tertinggi ditetapkan sebagai slot standar pada kalender penjadwalan konten.',
    parameters: ['Dokumentasi di kalender mingguan', 'Siap untuk proses penjadwalan otomatis', 'Tinjau ulang tiap bulan'],
    output: 'Jadwal unggah terstandarisasi dan terukur.',
  },
};

export const SCHEDULING_STEPS: SchedulingStep[] = [
  {
    number: '01',
    title: 'Pemetaan Tujuan & Proporsi Pilar',
    description:
      'Membagi konten mingguan ke dalam proporsi seimbang—40% Edukasi, 30% Interaksi & Komunitas, 20% Informasi/Kegiatan, dan 10% Profil/Personal Branding—agar audiens tidak merasa terus-menerus diberi pengumuman satu arah.',
    keyQuestion: 'Apakah pesan minggu ini sudah seimbang antara memberi nilai dan membangun kedekatan?',
  },
  {
    number: '02',
    title: 'Penyelarasan Format dengan Perilaku Hari',
    description:
      'Hari kerja awal (Senin–Rabu) difokuskan pada materi terstruktur seperti Carousel atau Infografis, sementara menjelang akhir pekan (Kamis–Sabtu) diarahkan pada format yang lebih dinamis seperti Reels atau tanya-jawab interaktif.',
    keyQuestion: 'Apakah format visual cocok dengan energi dan waktu luang audiens di hari tersebut?',
  },
  {
    number: '03',
    title: 'Penempatan Slot Waktu Berdasarkan Hasil Flowchart',
    description:
      'Mengaplikasikan hasil audit jam aktif dengan memberi jeda antar unggahan minimal 24 jam pada feed utama agar satu konten memiliki ruang bernapas dan tidak saling mematikan jangkauan organiknya.',
    keyQuestion: 'Apakah jeda antar unggahan sudah cukup agar distribusi algoritma tetap optimal?',
  },
  {
    number: '04',
    title: 'Finalisasi Buffer & Kesiapan Aset',
    description:
      'Menyiapkan materi visual, takarir (caption), alt-text, serta tagar terkurasi minimal 3 hari sebelum tanggal tayang untuk menjaga kualitas redaksional dan mencegah revisi mendadak.',
    keyQuestion: 'Apakah teks, visual, dan ajakan bertindak (CTA) sudah terverifikasi sebelum dijadwalkan?',
  },
];

export const PLATFORM_SCHEDULES: PlatformSchedule[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    audienceBehavior: 'Aktif tinggi saat istirahat siang (12.00) dan malam hari selepas kuliah/kerja (19.00–20.30).',
    cadenceSummary: '4 unggahan feed per minggu · Story harian sebagai penjaga kedekatan',
    bestWindows: 'Selasa, Kamis, Sabtu · 12.15 & 19.15 WIB',
    rows: [
      {
        day: 'Senin',
        time: '19.15 WIB',
        format: 'Carousel (6–8 Slide)',
        pillar: 'Edukasi Humas & Komunikasi',
        rationale: 'Audiens memulai minggu dengan minat tinggi terhadap tips praktis yang layak disimpan.',
      },
      {
        day: 'Rabu',
        time: '12.15 WIB',
        format: 'Reels (25–40 Detik)',
        pillar: 'Di Balik Layar / Aktivitas',
        rationale: 'Format video ringan mudah dikonsumsi saat jeda istirahat siang.',
      },
      {
        day: 'Jumat',
        time: '18.45 WIB',
        format: 'Single Graphic / Quote',
        pillar: 'Interaksi & Opini Ringkas',
        rationale: 'Memancing komentar santai menjelang akhir pekan dengan teks singkat.',
      },
      {
        day: 'Minggu',
        time: '19.30 WIB',
        format: 'Carousel Ringkasan / Refleksi',
        pillar: 'Rangkuman Mingguan',
        rationale: 'Waktu tenang Minggu malam mendukung tingkat baca selesai yang lebih tinggi.',
      },
    ],
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    audienceBehavior: 'Konsumsi video pendek memuncak pada sore hingga malam hari dengan ritme gulir cepat.',
    cadenceSummary: '3–4 video pendek per minggu · Fokus 3 detik pembuka (hook)',
    bestWindows: 'Selasa, Kamis, Jumat, Minggu · 16.30 & 20.00 WIB',
    rows: [
      {
        day: 'Selasa',
        time: '16.30 WIB',
        format: 'Video Edukasi Singkat (35 dtk)',
        pillar: 'Edukasi Komunikasi Digital',
        rationale: 'Menangkap audiens mahasiswa pada jam pulang kuliah dengan penyampaian langsung ke inti.',
      },
      {
        day: 'Kamis',
        time: '20.00 WIB',
        format: 'Storytelling / Studi Kasus',
        pillar: 'Analisis Tren & Isu Publik',
        rationale: 'Jam malam memberi peluang durasi tonton penuh (completion rate) lebih tinggi.',
      },
      {
        day: 'Sabtu',
        time: '13.00 WIB',
        format: 'Vlog Ringkas / Mini Recap',
        pillar: 'Keseharian & Proyek Kampus',
        rationale: 'Suasana santai akhir pekan mendukung konten yang lebih personal dan hangat.',
      },
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    audienceBehavior: 'Aktif pada pagi hari sebelum jam kerja/kuliah dan jam istirahat kerja hari Selasa–Kamis.',
    cadenceSummary: '2 publikasi terstruktur per minggu · Fokus kredibilitas profesional',
    bestWindows: 'Selasa & Kamis · 08.15 WIB',
    rows: [
      {
        day: 'Selasa',
        time: '08.15 WIB',
        format: 'Artikel Ringkas + Dokumen PDF',
        pillar: 'Wawasan Riset & Strategi PR',
        rationale: 'Profesional dan akademisi membaca pembaruan industri saat memulai pagi hari kerja.',
      },
      {
        day: 'Kamis',
        time: '12.00 WIB',
        format: 'Refleksi Proyek / Portofolio',
        pillar: 'Dokumentasi Karya & Pembelajaran',
        rationale: 'Waktu jeda siang meningkatkan peluang diskusi berkualitas di kolom komentar.',
      },
    ],
  },
];

export const MONITORING_STAGES: MonitoringStage[] = [
  {
    id: 'tahap-1',
    number: '01',
    timeframe: '1 – 24 Jam Pertama',
    title: 'Pemantauan Sinyal Awal (Early Signal)',
    objective: 'Mengukur daya tarik awal judul, visual sampul, dan efektivitas jam tayang yang dipilih.',
    metricsChecked: ['Initial Reach (Jangkauan 1 jam & 24 jam)', 'Rasio klik profil atau tautan', 'Kecepatan komentar masuk'],
    actionTaken: 'Membalas komentar awal secara aktif untuk mendorong percakapan dan menandai respons audiens terhadap hook.',
  },
  {
    id: 'tahap-2',
    number: '02',
    timeframe: 'Hari ke-2 s.d. ke-3',
    title: 'Klasifikasi Kualitas Engagement',
    objective: 'Membedakan interaksi ringan dengan interaksi bermakna yang menunjukkan konten benar-benar bermanfaat.',
    metricsChecked: ['Saves (Simpan) untuk nilai guna informasi', 'Shares (Bagikan) untuk relevansi sosial', 'Likes & Comments (sentimen positif/kritis)'],
    actionTaken: 'Mengelompokkan konten berdasarkan kekuatan daya simpan dan daya sebarnya.',
  },
  {
    id: 'tahap-3',
    number: '03',
    timeframe: 'Akhir Minggu',
    title: 'Audit Retensi & Struktur Visual',
    objective: 'Menemukan bagian mana dari konten yang membuat audiens bertahan atau justru berhenti menggulir.',
    metricsChecked: ['Slide drop-off pada Carousel', 'Retensi 3 detik awal pada Video/Reels', 'Keterbacaan takarir & efektivitas CTA'],
    actionTaken: 'Mencatat pola visual atau pembuka kalimat yang berhasil menahan perhatian audiens.',
  },
  {
    id: 'tahap-4',
    number: '04',
    timeframe: 'Akhir Bulan',
    title: 'Komparasi Metrik & Benchmark',
    objective: 'Menilai pertumbuhan performa secara objektif dibandingkan target awal dan bulan sebelumnya.',
    metricsChecked: ['Engagement Rate by Reach (ERR)', 'Rata-rata pertumbuhan pengikut organik', 'Perbandingan performa antar pilar konten'],
    actionTaken: 'Menyusun tabel perbandingan performa lintas format untuk melihat kontributor terbesar.',
  },
  {
    id: 'tahap-5',
    number: '05',
    timeframe: 'Siklus Berikutnya',
    title: 'Iterasi & Rekomendasi Strategi',
    objective: 'Menerjemahkan seluruh temuan evaluasi menjadi keputusan konkret bagi kalender editorial bulan depan.',
    metricsChecked: ['Klasifikasi Pertahankan / Modifikasi / Hentikan', 'Penyesuaian jam unggah jika terjadi pergeseran', 'Rekomendasi topik lanjutan dari pertanyaan audiens'],
    actionTaken: 'Memperbarui standar penjadwalan dan mengunci format pemenang untuk periode berikutnya.',
  },
];

export const CASE_PRESETS: CasePreset[] = [
  {
    id: 'carousel-edukasi',
    label: 'Carousel: Cara Membaca Insight Audiens',
    format: 'Carousel 7 Slide · Senin 19.15 WIB',
    reach: 2450,
    likes: 168,
    comments: 24,
    saves: 112,
    shares: 41,
  },
  {
    id: 'reels-kampus',
    label: 'Reels: Sehari Praktik Humas Digital',
    format: 'Reels 32 Detik · Rabu 12.15 WIB',
    reach: 4120,
    likes: 295,
    comments: 31,
    saves: 54,
    shares: 68,
  },
  {
    id: 'infografis-riset',
    label: 'Single Post: Jadwal Rilis Kampanye',
    format: 'Single Graphic · Jumat 18.45 WIB',
    reach: 1380,
    likes: 62,
    comments: 6,
    saves: 14,
    shares: 5,
  },
];
