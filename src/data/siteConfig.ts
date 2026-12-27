export interface NavLinkItem {
  label: string;
  href: string;
}

export interface PtpComparisonItem {
  id: string;
  title: string;
  regulation: string;
  mechanism: string;
  ptpRequired: string;
  highlights: string[];
  tone: 'exempt' | 'required';
}

export interface PtpServiceItem {
  code: string;
  title: string;
  shortLabel: string;
  channel: 'Online (OSS-RBA)' | 'Loket Kantah';
  summary: string;
  scope: string;
  comparison?: PtpComparisonItem[];
}

export interface AnalysisMapItem {
  id: string;
  title: string;
  subtitle: string;
  benefit: string;
  usage: string;
}

export type WizardCategoryId =
  | 'berusaha'
  | 'nonberusaha'
  | 'stranas'
  | 'tanah-timbul'
  | 'administrasi';

export type WizardRegionId = 'mantuil' | 'perkotaan' | 'umk';

export interface WizardChecklistItem {
  id: string;
  label: string;
  detail?: string;
}

export interface WizardOutcome {
  needPtp: boolean;
  ptpCode: string;
  badgeText: string;
  headline: string;
  explanation: string;
  channelNote: string;
  noPhysicalFileNote?: string;
  legalBasis: string;
  checklistTitle: string;
  checklistSubtitle: string;
  documents: WizardChecklistItem[];
}

export interface WorkflowStepItem {
  step: number;
  title: string;
  actor: string;
  description: string;
}

export interface SimbologiItem {
  id: string;
  colorName: string;
  status: string;
  hex: string;
  tintBg: string;
  borderColor: string;
  textColor: string;
  meaning: string;
  implication: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tag: string;
}

export interface DownloadTemplateItem {
  id: string;
  title: string;
  reference: string;
  description: string;
  mode: 'external' | 'template';
  href?: string;
  templateKey?: 'lampiran20' | 'lampiran22';
}

export const siteConfig = {
  institution: {
    ministry: 'Kementerian Agraria dan Tata Ruang / Badan Pertanahan Nasional',
    office: 'Kantor Pertanahan Kota Banjarmasin',
    section: 'Seksi Penataan dan Pemberdayaan',
    shortName: 'Kantah Kota Banjarmasin',
    shortSection: 'Seksi P2 · ATR/BPN',
    portalTitle: 'Portal Informasi Layanan Pertanahan',
    tagline: 'Pahami Syaratnya, Lengkapi Dokumennya, Percepat Prosesnya!',
    motto: 'Melayani, Profesional, Terpercaya',
    address:
      'Jalan Pramuka Tirta Dharma Komplek PDAM, Banjarmasin, Kalimantan Selatan, 70234',
    coordinates: {
      lat: -3.3371966,
      lng: 114.6290017,
      label: '-3.3371966, 114.6290017',
    },
    serviceHours: {
      daysLabel: 'Senin – Jumat',
      hoursLabel: '09.00 – 15.00 WITA',
      fullLabel: 'Senin–Jumat, 09.00 – 15.00 WITA',
      timeZone: 'Asia/Makassar',
      openHour: 9,
      closeHour: 15,
    },
  },

  links: {
    googleMaps:
      'https://www.google.com/maps/place/Kementerian+Agraria+dan+Tata+Ruang+/+Kantor+Pertanahan+Nasional+Banjarmasin/@-3.3371966,114.6290017,17z',
    googleMapsEmbed:
      'https://www.google.com/maps?q=-3.3371966,114.6290017&hl=id&z=17&output=embed',
    waAdminP2: 'https://wa.me/6283842432035',
    waAdminP2Number: '6283842432035',
    waAdminP2Display: '0838-4243-2035',
    waPengaduan: 'https://wa.me/6281110680000',
    waPengaduanDisplay: '0811-1068-0000',
    email: 'kantahkotabjm@gmail.com',
    websiteInduk: 'https://kot-banjarmasin.atrbpn.go.id',
    bhumi: 'https://bhumi.atrbpn.go.id/',
    youtubePolygonUrl: 'https://youtu.be/n8sYdYTSoGU',
    youtubePolygonId: 'n8sYdYTSoGU',
    polygonPdfGuide:
      'https://drive.google.com/file/d/1qej_dZqKaAFr5n5bvxIFwQoqXIUnJGA9/view?usp=sharing',
    suratPermohonanPtp:
      'https://drive.google.com/file/d/15tIz4JTwIkQ5mypeIGCxBKan4-Y4yTVp/view?usp=sharing',
    surveiKepuasan: 'https://s.id/SurveiKepuasan_Web_P2BJM',
  },

  socials: [
    {
      platform: 'Instagram',
      handle: '@kantahkotabanjarmasin',
      href: 'https://www.instagram.com/kantahkotabanjarmasin/',
    },
    {
      platform: 'TikTok',
      handle: '@kantahkotabanjarmasin',
      href: 'https://www.tiktok.com/@kantahkotabanjarmasin',
    },
    {
      platform: 'Facebook',
      handle: 'KantahKotaBanjarmasin',
      href: 'https://www.facebook.com/KantahKotaBanjarmasin',
    },
    {
      platform: 'YouTube',
      handle: '@kantahkotabanjarmasin1191',
      href: 'https://www.youtube.com/@kantahkotabanjarmasin1191',
    },
    {
      platform: 'X',
      handle: '@KantahKotaBJM',
      href: 'https://x.com/KantahKotaBJM',
    },
  ],

  navigation: {
    items: [
      { label: 'Layanan', href: '#layanan' },
      { label: 'Cek Syarat', href: '#cek-syarat' },
      { label: 'Alur', href: '#alur' },
      { label: 'Poligon & Unduh', href: '#poligon' },
      { label: 'Kontak', href: '#kontak' },
    ] as NavLinkItem[],
    ctaLabel: 'Survei Kepuasan',
  },

  hero: {
    title: 'Portal Informasi Layanan Pertanahan',
    subtitle:
      'Panduan terpadu Pertimbangan Teknis Pertanahan (PTP), Peta Analisis Penatagunaan Tanah, cek syarat berkas, hingga pra-cek file poligon SHP dari Seksi Penataan dan Pemberdayaan Kantor Pertanahan Kota Banjarmasin.',
    badges: [
      {
        id: 'sla',
        label: 'Maks. 10 Hari Kerja',
        detail: 'Sejak PNBP lunas',
      },
      {
        id: 'scope',
        label: '5 Jenis PTP & 5 Peta Analisis',
        detail: 'Sesuai Juknis 2025',
      },
      {
        id: 'oss',
        label: 'Terintegrasi OSS-RBA',
        detail: 'Sinkron GISTARU-KKPR',
      },
    ],
    primaryCta: {
      label: 'Cek Syarat Layanan',
      href: '#cek-syarat',
    },
    secondaryCta: {
      label: 'Cek & Panduan Poligon',
      href: '#poligon',
    },
  },

  services: {
    heading: 'Layanan Utama Seksi Penataan & Pemberdayaan',
    description:
      'Seksi P2 menyelenggarakan dua kelompok layanan utama berbasis penatagunaan tanah: penerbitan Pertimbangan Teknis Pertanahan (PTP) dan penyusunan Peta Analisis Penatagunaan Tanah.',
    tabs: [
      { id: 'ptp', label: 'Pertimbangan Teknis Pertanahan (PTP)' },
      { id: 'peta', label: 'Peta Analisis Penatagunaan Tanah' },
    ] as const,
    ptpItems: [
      {
        code: 'PTP.01',
        title: 'PKKPR Kegiatan Berusaha',
        shortLabel: 'Terintegrasi OSS-RBA & GISTARU',
        channel: 'Online (OSS-RBA)',
        summary:
          'Pertimbangan Teknis Pertanahan untuk penerbitan Persetujuan Kesesuaian Kegiatan Pemanfaatan Ruang (PKKPR) kegiatan berusaha. Pengajuan dilakukan secara elektronik melalui OSS-RBA tanpa perlu membawa berkas fisik ke loket.',
        scope:
          'Pelaku usaha non-UMK dan kegiatan berusaha yang memerlukan penilaian kesesuaian ruang di wilayah Kota Banjarmasin.',
        comparison: [
          {
            id: 'kpe-mantuil',
            title: 'KKKPR Berusaha — KPE Mantuil',
            regulation: 'Perwali Banjarmasin No. 77/2022 (RDTR KPE Mantuil)',
            mechanism: 'Konfirmasi KKPR otomatis melalui OSS-RBA',
            ptpRequired: 'TIDAK perlu PTP (kecuali lanjut pendaftaran hak di Kantah)',
            highlights: [
              'RDTR Kawasan Peruntukan Ekonomi Mantuil sudah terintegrasi penuh dengan OSS-RBA.',
              'KKKPR terbit otomatis sesuai zonasi tanpa tahap penilaian PTP.',
              'PTP baru diperlukan (PTP.05) jika pemohon melanjutkan pengurusan hak/sertipikat di Kantah.',
            ],
            tone: 'exempt',
          },
          {
            id: 'perkotaan-bjm',
            title: 'PKKPR Berusaha — Kawasan Perkotaan Banjarmasin',
            regulation:
              'Perda No. 6/2021 (RTRW) & Perwali No. 92/2023 (RDTR Kawasan Perkotaan)',
            mechanism: 'Penilaian PKKPR melalui OSS-RBA → GISTARU-KKPR → KKP-Web',
            ptpRequired: 'WAJIB melalui PTP.01 (100% digital via OSS)',
            highlights: [
              'Permohonan masuk otomatis ke Kantah setelah verifikasi berkas OSS & GISTARU-KKPR.',
              'Tidak perlu membawa berkas fisik ke loket; pantau kode billing PNBP di sistem.',
              'Penyelesaian PTP maksimal 10 hari kerja sejak pelunasan PNBP.',
            ],
            tone: 'required',
          },
        ],
      },
      {
        code: 'PTP.02',
        title: 'PKKPR Kegiatan Nonberusaha',
        shortLabel: 'Hunian, Sosial, Ibadah, Instansi',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan untuk kegiatan non-komersial seperti rumah tinggal, fasilitas pendidikan/sosial non-profit, rumah ibadah, atau kegiatan instansi non-strategis nasional.',
        scope: 'Diajukan melalui Loket Kantor Pertanahan Kota Banjarmasin.',
      },
      {
        code: 'PTP.03',
        title: 'PKKPR / RKKPR Kegiatan Strategis Nasional',
        shortLabel: 'Proyek Strategis Nasional (PSN)',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan guna mendukung percepatan kesesuaian ruang bagi proyek atau infrastruktur yang ditetapkan sebagai Kegiatan Strategis Nasional.',
        scope:
          'Meliputi dukungan mekanisme SPS Rp0 PNBP Terhutang bagi proyek mendesak Instansi Pemerintah/PEMDA sesuai ketentuan.',
      },
      {
        code: 'PTP.04',
        title: 'Penegasan Status & Rekomendasi Penguasaan Tanah Timbul',
        shortLabel: 'Tanah Timbul / Areal Sedimentasi',
        channel: 'Loket Kantah',
        summary:
          'Kajian teknis pertanahan untuk menegaskan status penguasaan, pemilikan, penggunaan, dan pemanfaatan atas bidang tanah timbul sebelum tindak lanjut hak.',
        scope:
          'Khusus bidang tanah timbul yang terbentuk secara alami maupun sedimentasi sungai/perairan di wilayah Kota Banjarmasin.',
      },
      {
        code: 'PTP.05',
        title: 'Penyelenggaraan Kebijakan Penggunaan & Pemanfaatan Tanah',
        shortLabel: 'Administrasi Hak & Kebijakan P4T',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan untuk keperluan administrasi pertanahan, pendaftaran/pemberian hak atas tanah, perubahan penggunaan tanah, maupun pengendalian pemanfaatan tanah.',
        scope:
          'Berlaku juga bagi pemegang KKKPR KPE Mantuil atau UMK apabila melanjutkan ke layanan pendaftaran hak di Kantah.',
      },
    ] as PtpServiceItem[],
    analysisMaps: [
      {
        id: 'penguasaan',
        title: 'Peta Penguasaan Tanah',
        subtitle: 'Status & Subjek Penguasaan Bidang',
        benefit:
          'Menggambarkan sebaran status penguasaan serta pemilikan tanah pada suatu kawasan untuk mencegah tumpang tindih klaim maupun penguasaan fisik.',
        usage:
          'Acuan awal penataan kawasan, verifikasi perolehan tanah, dan perencanaan pengadaan tanah.',
      },
      {
        id: 'penggunaan',
        title: 'Peta Penggunaan dan Pemanfaatan Tanah',
        subtitle: 'Kondisi Eksisting Tutupan & Fungsi Lahan',
        benefit:
          'Memetakan pemanfaatan lahan aktual di lapangan (permukiman, perdagangan, jasa, pertanian, badan air) secara terukur dan mutakhir.',
        usage:
          'Dasar evaluasi kesesuaian kondisi lapangan terhadap rencana kegiatan pemohon.',
      },
      {
        id: 'kemampuan',
        title: 'Peta Kemampuan Tanah',
        subtitle: 'Karakteristik Fisik & Daya Dukung Lahan',
        benefit:
          'Menganalisis sifat fisik tanah (drainase, genangan, lereng, tekstur, daya dukung) guna menilai kelayakan ekologis dan teknis kawasan rawa/sungai Banjarmasin.',
        usage:
          'Pertimbangan mitigasi risiko pembangunan dan penentuan syarat teknis pemanfaatan ruang.',
      },
      {
        id: 'kesesuaian',
        title: 'Peta Kesesuaian Penggunaan Tanah terhadap RTRW/RDTR',
        subtitle: 'Sinkronisasi Eksisting vs Pola Ruang',
        benefit:
          'Membandingkan kondisi penggunaan tanah eksisting dengan arahan pola ruang RTRW (Perda 6/2021) dan RDTR Kota Banjarmasin (Perwali 77/2022 & 92/2023).',
        usage:
          'Penentu utama klasifikasi simbologi hasil analisis (Sesuai, Sesuai Bersyarat, atau Tidak Sesuai).',
      },
      {
        id: 'ketersediaan',
        title: 'Peta Ketersediaan Tanah',
        subtitle: 'Identifikasi Lahan Tersedia & Potensial',
        benefit:
          'Mengidentifikasi bidang tanah yang masih tersedia untuk pengembangan kegiatan berusaha, fasilitas umum, atau penataan ulang kawasan.',
        usage:
          'Mendukung pengambilan keputusan investasi daerah dan pengendalian alih fungsi lahan.',
      },
    ] as AnalysisMapItem[],
  },

  wizard: {
    heading: 'Cek Kebutuhan PTP & Checklist Dokumen',
    description:
      'Jawab 2–3 pertanyaan singkat untuk memastikan apakah kegiatan Anda memerlukan Pertimbangan Teknis Pertanahan (PTP), sekaligus mencetak daftar persyaratan siap bawa atau siap unggah.',
    categories: [
      {
        id: 'berusaha' as WizardCategoryId,
        label: 'Kegiatan Berusaha',
        hint: 'Usaha komersial, perizinan NIB / OSS-RBA',
      },
      {
        id: 'nonberusaha' as WizardCategoryId,
        label: 'Kegiatan Nonberusaha',
        hint: 'Rumah tinggal, rumah ibadah, yayasan, sosial',
      },
      {
        id: 'stranas' as WizardCategoryId,
        label: 'Strategis Nasional',
        hint: 'PSN / Proyek infrastruktur prioritas',
      },
      {
        id: 'tanah-timbul' as WizardCategoryId,
        label: 'Tanah Timbul',
        hint: 'Penegasan status & rekomendasi penguasaan',
      },
      {
        id: 'administrasi' as WizardCategoryId,
        label: 'Administrasi & Pendaftaran Tanah',
        hint: 'Pengurusan hak atas tanah / kebijakan P4T',
      },
    ],
    regions: [
      {
        id: 'mantuil' as WizardRegionId,
        label: 'KPE Mantuil',
        hint: 'RDTR KPE Mantuil (Perwali No. 77/2022 · KKKPR Otomatis)',
      },
      {
        id: 'perkotaan' as WizardRegionId,
        label: 'Kawasan Perkotaan Banjarmasin',
        hint: 'RDTR Perkotaan (Perwali No. 92/2023 · PKKPR Penilaian)',
      },
      {
        id: 'umk' as WizardRegionId,
        label: 'Pelaku UMK (Pernyataan Mandiri)',
        hint: 'Usaha Mikro dan Kecil melalui pernyataan mandiri OSS-RBA',
      },
    ],
    ossSevenRequirements: [
      {
        id: 'oss-1',
        label: 'Koordinat lokasi / file poligon SHP (.zip maks. 2 MB)',
        detail: 'Memuat lengkap 5 komponen (.shp, .shx, .dbf, .prj, .cpg).',
      },
      {
        id: 'oss-2',
        label: 'Kebutuhan luas lahan kegiatan pemanfaatan ruang',
        detail: 'Konsisten antara isian formulir OSS dan luas geometris poligon.',
      },
      {
        id: 'oss-3',
        label: 'Informasi penguasaan tanah',
        detail: 'Status kepemilikan, perolehan, sewa, atau rencana pembebasan lahan.',
      },
      {
        id: 'oss-4',
        label: 'Informasi jenis usaha (kode KBLI 5 digit)',
        detail: 'Pastikan KBLI sesuai kegiatan aktual agar tidak perlu tutup berkas.',
      },
      {
        id: 'oss-5',
        label: 'Rencana jumlah lantai bangunan',
        detail: 'Disesuaikan dengan intensitas pemanfaatan ruang kawasan.',
      },
      {
        id: 'oss-6',
        label: 'Rencana luas lantai bangunan',
        detail: 'Total luas seluruh lantai rencana bangunan (m²).',
      },
      {
        id: 'oss-7',
        label: 'Rencana teknis bangunan dan/atau rencana induk kawasan',
        detail: 'Siteplan, denah sederhana, atau masterplan kawasan kegiatan.',
      },
    ] as WizardChecklistItem[],
    loketBaseDocuments: {
      nonberusaha: [
        {
          id: 'nb-1',
          label: 'Surat Permohonan PTP bermeterai (formulir resmi)',
          detail: 'Dapat diunduh di bagian Pusat Unduhan di bawah.',
        },
        {
          id: 'nb-2',
          label: 'Fotokopi identitas pemohon (KTP / KK) atau akta pendirian yayasan/lembaga',
          detail: 'Sertakan Surat Kuasa bermeterai + KTP penerima kuasa jika dikuasakan.',
        },
        {
          id: 'nb-3',
          label: 'Dokumen alas hak / penguasaan tanah (Sertipikat, Sporadik, SKT, atau Akta)',
          detail: 'Lampirkan perjanjian sewa/pinjam pakai jika pemohon bukan pemilik tanah.',
        },
        {
          id: 'nb-4',
          label: 'File poligon lokasi format SHP (.zip maks. 2 MB) atau koordinat lokasi',
          detail: 'Bisa dicek lebih dulu pada fitur Pre-Check Poligon di halaman ini.',
        },
        {
          id: 'nb-5',
          label: 'Rencana penggunaan tanah / sketsa denah bangunan (siteplan)',
          detail: 'Menjelaskan luas, fungsi kegiatan, dan batas bidang tanah.',
        },
      ],
      stranas: [
        {
          id: 'sn-1',
          label: 'Surat Permohonan PTP dari instansi pemrakarsa / penanggung jawab proyek',
          detail: 'Melampirkan dasar penetapan Kegiatan Strategis Nasional (PSN).',
        },
        {
          id: 'sn-2',
          label: 'Identitas pejabat pemohon & surat tugas / surat kuasa resmi instansi',
        },
        {
          id: 'sn-3',
          label: 'Data spasial poligon rencana tapak proyek (.zip SHP lengkap 5 komponen)',
          detail: 'Sistem proyeksi terdefinisi jelas (.prj) dan ukuran maks. 2 MB per berkas.',
        },
        {
          id: 'sn-4',
          label: 'Dokumen perencanaan proyek / trase / penetapan lokasi & data penguasaan awal',
        },
        {
          id: 'sn-5',
          label: 'Surat pernyataan percepatan / pengajuan SPS Rp0 PNBP Terhutang (jika mendesak)',
          detail: 'Khusus proyek mendesak Instansi Pemerintah / PEMDA sesuai Juknis 2025.',
        },
      ],
      tanahTimbul: [
        {
          id: 'tt-1',
          label: 'Surat Permohonan PTP Penegasan Status & Rekomendasi Penguasaan Tanah Timbul',
        },
        {
          id: 'tt-2',
          label: 'Fotokopi KTP pemohon & surat kuasa (apabila dikuasakan)',
        },
        {
          id: 'tt-3',
          label: 'Surat keterangan riwayat penguasaan fisik / sporadik diketahui Kelurahan',
          detail: 'Menjelaskan kronologi terbentuknya tanah timbul dan penguasaan aktual.',
        },
        {
          id: 'tt-4',
          label: 'Bukti alas hak bidang tanah yang berbatasan langsung (jika ada)',
        },
        {
          id: 'tt-5',
          label: 'Sketsa lokasi, koordinat, dan file poligon SHP (.zip lengkap 5 komponen)',
        },
      ],
      administrasi: [
        {
          id: 'adm-1',
          label: 'Surat Permohonan PTP Penyelenggaraan Kebijakan Penggunaan & Pemanfaatan Tanah',
        },
        {
          id: 'adm-2',
          label: 'Fotokopi identitas pemohon (KTP) / legalitas badan hukum & NIB (jika pelaku usaha)',
        },
        {
          id: 'adm-3',
          label: 'Dokumen PKKPR / KKKPR KPE Mantuil / Pernyataan Mandiri UMK (bila sudah dimiliki)',
          detail: 'Disertakan sebagai referensi kesesuaian ruang saat pengurusan hak di Kantah.',
        },
        {
          id: 'adm-4',
          label: 'Fotokopi alas hak / bukti penguasaan tanah (Sertipikat, AJB, Sporadik, dll.)',
        },
        {
          id: 'adm-5',
          label: 'File poligon bidang tanah (.zip SHP) & rencana penggunaan/pemanfaatan tanah',
        },
      ],
    },
  },

  workflow: {
    heading: 'Alur Layanan & Estimasi 10 Hari Kerja',
    description:
      'Pilih jalur pengajuan yang sesuai dengan jenis kegiatan Anda, lalu hitung estimasi tanggal selesai layanan berdasarkan tanggal pelunasan PNBP.',
    modes: [
      { id: 'online', label: 'Alur Online (OSS-RBA)' },
      { id: 'loket', label: 'Alur Loket Kantah' },
    ] as const,
    onlineSteps: [
      {
        step: 1,
        title: 'Pengajuan di OSS-RBA',
        actor: 'Pemohon · Sistem OSS',
        description:
          'Pemohon mengisi KBLI, luas, rencana bangunan, dan mengunggah file poligon SHP (.zip maks. 2 MB) di portal OSS-RBA.',
      },
      {
        step: 2,
        title: 'Verifikasi di GISTARU-KKPR',
        actor: 'Sistem GISTARU-KKPR',
        description:
          'Berkas elektronik dan validitas geometri poligon diverifikasi. Jika dinyatakan lengkap, data diteruskan otomatis ke Kantah.',
      },
      {
        step: 3,
        title: 'Pendaftaran KKP-Web & Billing SIMPONI',
        actor: 'Kantah Banjarmasin · SIMPONI',
        description:
          'Berkas tercatat di KKP-Web dan terbit Surat Perintah Setor (SPS) / kode billing PNBP melalui SIMPONI (berlaku 7 hari).',
      },
      {
        step: 4,
        title: 'Pelunasan PNBP & Peninjauan Lapangan',
        actor: 'Pemohon & Petugas Seksi P2',
        description:
          'Setelah PNBP lunas, hitungan 10 hari kerja dimulai. Pemohon menghubungi Admin P2 untuk menjadwalkan dan mendampingi petugas lapangan.',
      },
      {
        step: 5,
        title: 'Analisis, Rapat, & Terbit PTP Elektronik',
        actor: 'Tim Seksi P2 · OSS-RBA',
        description:
          'Tim menyusun peta analisis & risalah PTP, lalu mengunggah hasil PTP ke sistem sebagai dasar penerbitan PKKPR di OSS-RBA.',
      },
    ] as WorkflowStepItem[],
    loketSteps: [
      {
        step: 1,
        title: 'Penyerahan Berkas di Loket Kantah',
        actor: 'Pemohon · Loket Pelayanan',
        description:
          'Untuk Nonberusaha (PTP.02), Stranas (PTP.03), Tanah Timbul (PTP.04), dan Kebijakan P4T (PTP.05), pemohon menyerahkan berkas fisik dan file poligon SHP.',
      },
      {
        step: 2,
        title: 'Pemeriksaan Kelengkapan & Entry KKP-Web',
        actor: 'Petugas Loket & Seksi P2',
        description:
          'Petugas memeriksa kelengkapan syarat administrasi dan validitas poligon SHP, lalu mendaftarkan berkas ke KKP-Web.',
      },
      {
        step: 3,
        title: 'Penerbitan & Pembayaran PNBP (SIMPONI)',
        actor: 'Pemohon · Bank / Kanal SIMPONI',
        description:
          'Terbit SPS / kode billing PNBP yang berlaku selama 7 hari kalender. Segera lunasi agar berkas tidak gugur otomatis.',
      },
      {
        step: 4,
        title: 'Peninjauan Lapangan & Pengolahan Peta',
        actor: 'Pemohon & Petugas Seksi P2',
        description:
          'Hitungan maksimal 10 hari kerja berjalan sejak PNBP lunas. Pemohon mendampingi petugas saat verifikasi batas dan penggunaan tanah.',
      },
      {
        step: 5,
        title: 'Penerbitan & Pengambilan Dokumen PTP',
        actor: 'Kantah Kota Banjarmasin',
        description:
          'Dokumen Risalah & Peta Pertimbangan Teknis Pertanahan ditandatangani secara resmi dan diserahkan kepada pemohon melalui loket.',
      },
    ] as WorkflowStepItem[],
    importantNotes: [
      {
        id: 'billing-7d',
        title: 'Masa Berlaku Billing 7 Hari',
        text: 'Kode billing PNBP (SIMPONI) hanya berlaku 7 hari kalender sejak terbit. Jika melewati batas, permohonan otomatis dibatalkan oleh sistem.',
      },
      {
        id: 'sla-10d',
        title: 'Hitungan 10 Hari Kerja Sejak Lunas',
        text: 'Jangka waktu penyelesaian maksimal 10 hari kerja baru mulai dihitung setelah pembayaran PNBP terverifikasi lunas.',
      },
      {
        id: 'field-escort',
        title: 'Wajib Hubungi & Dampingi Petugas',
        text: 'Pemohon wajib menghubungi Admin P2 untuk penjadwalan dan mendampingi petugas peninjauan lapangan guna menunjukkan batas bidang tanah.',
      },
    ],
    calculator: {
      title: 'Kalkulator Estimasi 10 Hari Kerja',
      subtitle:
        'Masukkan tanggal pelunasan PNBP untuk melihat perkiraan tanggal selesai layanan (otomatis melewati hari Sabtu & Minggu).',
      inputLabel: 'Tanggal Pelunasan PNBP',
      disclaimer:
        'Estimasi ini melewati akhir pekan (Sabtu & Minggu) dan belum memperhitungkan hari libur nasional atau cuti bersama resmi.',
    },
  },

  polygon: {
    heading: 'Panduan Poligon, Pra-Cek SHP, & Pusat Unduhan',
    description:
      'Pastikan file poligon SHP Anda memenuhi ketentuan teknis sebelum diunggah ke OSS-RBA atau diserahkan ke loket agar terhindar dari penolakan berkas.',
    bhumiCard: {
      title: 'Cek Peta Bidang & Tata Ruang di BHUMI.atrbpn',
      description:
        'Gunakan platform geospasial resmi Kementerian ATR/BPN untuk memeriksa posisi bidang tanah, sebaran sertipikat, dan indikasi tata ruang Kota Banjarmasin sebelum membuat poligon.',
      buttonLabel: 'Buka Platform BHUMI',
    },
    videoCard: {
      title: 'Video Tutorial Pembuatan Poligon SHP Resmi',
      description:
        'Panduan langkah demi langkah membuat dan mengekspor file poligon SHP berstandar Kantah Kota Banjarmasin.',
      openYoutubeLabel: 'Tonton di YouTube',
    },
    pdfGuideCard: {
      title: 'Panduan Tertulis Pembuatan Poligon (PDF)',
      description:
        'Modul cetak bergambar berisi spesifikasi sistem koordinat, penamaan file, hingga kompresi ZIP 5 komponen SHP.',
      buttonLabel: 'Unduh Panduan PDF',
    },
    checker: {
      title: 'Mini Pre-Check Poligon (100% di Browser)',
      subtitle:
        'Unggah file .zip (Shapefile) atau .geojson Anda. Semua pemeriksaan berjalan lokal di perangkat Anda—file tidak dikirim ke server mana pun.',
      maxSizeMb: 2,
      maxSizeBytes: 2 * 1024 * 1024,
      requiredExtensions: ['.shp', '.shx', '.dbf', '.prj', '.cpg'] as const,
      dropzonePrompt: 'Tarik file .zip (SHP) atau .geojson ke sini, atau klik untuk memilih file',
      dropzoneHint: 'Maksimal 2 MB · Wajib berisi .shp, .shx, .dbf, .prj, dan .cpg untuk paket ZIP SHP',
      sampleButtonLabel: 'Coba Contoh Poligon Banjarmasin',
      resetButtonLabel: 'Hapus & Cek File Lain',
    },
    downloadsHeading: 'Pusat Unduhan Formulir Resmi',
    downloads: [
      {
        id: 'surat-permohonan-ptp',
        title: 'Surat Permohonan PTP',
        reference: 'Formulir Resmi Kantah Kota Banjarmasin',
        description:
          'Format surat permohonan Pertimbangan Teknis Pertanahan untuk pengajuan melalui Loket Kantor Pertanahan.',
        mode: 'external',
        href: 'https://drive.google.com/file/d/15tIz4JTwIkQ5mypeIGCxBKan4-Y4yTVp/view?usp=sharing',
      },
      {
        id: 'lampiran-20',
        title: 'Surat Permohonan Perubahan Data Poligon',
        reference: 'Lampiran 20 — Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
        description:
          'Digunakan apabila terjadi ketidaksesuaian koordinat/poligon pada permohonan yang sedang berjalan sesuai ketentuan Juknis 2025.',
        mode: 'template',
        templateKey: 'lampiran20',
      },
      {
        id: 'lampiran-22',
        title: 'Formulir Laporan Triwulanan Kemajuan Perolehan Tanah',
        reference: 'Lampiran 22 — Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
        description:
          'Wajib dilaporkan setiap 3 bulan oleh pemegang PKKPR Kegiatan Berusaha untuk memantau progres penguasaan/perolehan tanah.',
        mode: 'template',
        templateKey: 'lampiran22',
      },
    ] as DownloadTemplateItem[],
  },

  simbologi: {
    heading: 'Arti Warna Simbologi Peta Hasil PTP',
    description:
      'Peta Pertimbangan Teknis Pertanahan menggunakan 3 warna simbologi baku yang menunjukkan tingkat kesesuaian rencana kegiatan terhadap tata ruang dan kondisi pertanahan.',
    items: [
      {
        id: 'sesuai',
        colorName: 'Hijau',
        status: 'Sesuai',
        hex: '#15803D',
        tintBg: '#F0FDF4',
        borderColor: '#BBF7D0',
        textColor: '#166534',
        meaning:
          'Rencana penggunaan dan pemanfaatan tanah selaras dengan arahan pola ruang RTRW/RDTR serta aspek penguasaan, penggunaan, dan kemampuan tanah.',
        implication:
          'Kegiatan dapat dilaksanakan sesuai ketentuan peraturan perundang-undangan dan perizinan lanjutan yang berlaku.',
      },
      {
        id: 'sesuai-bersyarat',
        colorName: 'Jingga',
        status: 'Sesuai Bersyarat',
        hex: '#D97706',
        tintBg: '#FFFBEB',
        borderColor: '#FDE68A',
        textColor: '#92400E',
        meaning:
          'Rencana kegiatan dapat disetujui dengan kewajiban memenuhi persyaratan teknis, pembatasan intensitas, sempadan, atau ketentuan khusus lainnya.',
        implication:
          'Pemohon wajib mematuhi seluruh syarat yang tercantum dalam risalah PTP agar pemanfaatan ruang tidak melanggar ketentuan.',
      },
      {
        id: 'tidak-sesuai',
        colorName: 'Merah',
        status: 'Tidak Sesuai',
        hex: '#DC2626',
        tintBg: '#FEF2F2',
        borderColor: '#FECACA',
        textColor: '#991B1B',
        meaning:
          'Lokasi tidak sesuai dengan peruntukan pola ruang, berada pada kawasan lindung/wilayah perairan, atau bertentangan dengan kebijakan pertanahan.',
        implication:
          'Rencana kegiatan tidak direkomendasikan pada area berwarna merah; pertimbangkan penyesuaian batas poligon atau lokasi alternatif.',
      },
    ] as SimbologiItem[],
  },

  faq: {
    heading: 'Pertanyaan yang Sering Diajukan (FAQ)',
    description:
      'Hal-hal penting yang wajib dipahami pemohon sebelum dan sesudah penerbitan Pertimbangan Teknis Pertanahan.',
    items: [
      {
        id: 'faq-1',
        tag: 'Sifat Hukum PTP',
        question: 'Apakah PTP merupakan bukti kepemilikan (alas hak) atau izin membuka tanah?',
        answer:
          'Bukan. Pertimbangan Teknis Pertanahan (PTP) BUKAN merupakan alas hak atas tanah, bukan bukti kepemilikan, dan bukan izin untuk langsung membuka, menguasai, atau menggarap tanah. PTP adalah pertimbangan teknis pertanahan sebagai dasar penerbitan KKPR atau penyelenggaraan kebijakan penatagunaan tanah.',
      },
      {
        id: 'faq-2',
        tag: 'Peninjauan Lapangan',
        question:
          'Bagaimana ketentuan pendampingan lapangan serta biaya transportasi, akomodasi, dan konsumsi petugas?',
        answer:
          'Pemohon wajib menghubungi Admin Seksi P2 untuk penjadwalan dan mendampingi petugas saat peninjauan lapangan guna menunjukkan batas bidang tanah. Sesuai PMK No. 180/PMK.02/2021, apabila diperlukan peninjauan lapangan, biaya transportasi, akomodasi, dan konsumsi petugas menjadi tanggung jawab pemohon di luar tarif PNBP pemeriksaan tanah.',
      },
      {
        id: 'faq-3',
        tag: 'Tanpa Tinjau Lapangan',
        question: 'Dalam kondisi apa permohonan PTP bebas dari peninjauan lapangan?',
        answer:
          'Terdapat 3 kondisi di mana peninjauan lapangan dapat ditiadakan sesuai ketentuan: (1) lokasi berada pada wilayah yang sudah ditetapkan sebagai Kota Lengkap, (2) luas bidang tanah yang dimohon ≤ 100 m², atau (3) tersedia citra satelit resolusi tinggi berusia ≤ 1 tahun yang memadai untuk analisis teknis pertanahan.',
      },
      {
        id: 'faq-4',
        tag: 'Kewajiban Pasca-Terbit',
        question: 'Apa kewajiban pemegang PKKPR Kegiatan Berusaha setelah dokumen terbit?',
        answer:
          'Pemegang PKKPR Kegiatan Berusaha wajib melaporkan kemajuan perolehan tanah secara berkala setiap 3 bulan (triwulanan) kepada Kantor Pertanahan Kota Banjarmasin menggunakan format Lampiran 22 Juknis PTP 2025 yang tersedia di Pusat Unduhan halaman ini.',
      },
      {
        id: 'faq-5',
        tag: 'Koreksi Berkas',
        question: 'Bagaimana solusi jika terjadi kesalahan input poligon atau kode KBLI?',
        answer:
          'Jika terjadi kesalahan mendasar pada kode KBLI atau lokasi permohonan yang tidak sesuai, pemohon dapat mengajukan Tutup Berkas untuk mengulang permohonan secara benar. Apabila yang perlu diperbaiki adalah penyesuaian batas/data poligon pada proses berjalan sesuai ketentuan Juknis 2025, ajukan Surat Permohonan Perubahan Data Poligon (Lampiran 20 Juknis 2025).',
      },
      {
        id: 'faq-6',
        tag: 'Wilayah Perairan',
        question: 'Bagaimana hasil analisis jika poligon masuk ke area wilayah perairan atau sungai?',
        answer:
          'Bidang atau bagian poligon yang berada di atas wilayah perairan (badan sungai, saluran, atau zona perairan sesuai ketentuan pola ruang) akan menghasilkan analisis berwarna Merah (Tidak Sesuai). Pastikan poligon digambar akurat mengikuti daratan bidang tanah yang dimohon.',
      },
      {
        id: 'faq-7',
        tag: 'Instansi Pemerintah',
        question: 'Apakah tersedia percepatan untuk proyek mendesak Instansi Pemerintah atau PEMDA?',
        answer:
          'Ya. Sesuai Juknis PTP 2025, tersedia fitur Surat Perintah Setor (SPS) Rp0 dengan status PNBP Terhutang khusus untuk percepatan proyek mendesak milik Instansi Pemerintah maupun Pemerintah Daerah (PEMDA), dengan pemenuhan dokumen administrasi sesuai mekanisme yang ditetapkan.',
      },
    ] as FaqItem[],
  },

  contact: {
    heading: 'Konsultasi, Bantuan Poligon, & Lokasi Kantor',
    description:
      'Masih ada kendala pembuatan poligon, jadwal peninjauan lapangan, atau kode billing? Kirim pesan terstruktur ke Admin Seksi P2 atau kunjungi langsung Kantor Pertanahan Kota Banjarmasin.',
    whatsappForm: {
      title: 'Kirim Pesan Cepat ke WhatsApp Admin P2',
      subtitle: 'Format pesan disusun otomatis agar petugas dapat merespons lebih cepat.',
      topics: [
        'Pembuatan Poligon',
        'Tanya Syarat',
        'Jadwal Peninjauan Lapangan',
        'Kode Billing',
      ] as const,
      buttonLabel: 'Buka WhatsApp Admin P2',
    },
    officePolygonDocs: {
      title: 'Butuh Bantuan Pembuatan Poligon di Kantor?',
      subtitle:
        'Jika Anda kesulitan membuat file SHP secara mandiri, petugas Seksi P2 siap membantu di kantor. Pastikan membawa 4 dokumen berikut:',
      items: [
        'Fotokopi Alas Hak / Sertipikat / Sporadik bidang tanah',
        'Fotokopi Perjanjian Sewa / Pinjam Pakai (jika pemohon bukan pemilik tanah)',
        'Siteplan / Denah Bangunan rencana kegiatan',
        'Titik Koordinat Google Maps lokasi bidang tanah',
      ],
    },
  },

  regulations: [
    'Juknis PTP Nomor 6/JUKNIS-500.NP.01.01/1/2025 (2 Januari 2025)',
    'Permen ATR/BPN No. 12 Tahun 2021 tentang Pertimbangan Teknis Pertanahan',
    'Permen ATR/BPN No. 13 Tahun 2021 tentang Pelaksanaan KKPR dan SPPR',
    'PMK No. 180/PMK.02/2021 tentang Jenis dan Tarif PNBP Kebutuhan Mendesak ATR/BPN',
    'Perda Kota Banjarmasin No. 6 Tahun 2021 tentang RTRW Kota Banjarmasin',
    'Perwali Banjarmasin No. 77 Tahun 2022 tentang RDTR KPE Mantuil',
    'Perwali Banjarmasin No. 92 Tahun 2023 tentang RDTR Kawasan Perkotaan Banjarmasin',
  ],
};

export function resolveWizardOutcome(
  category: WizardCategoryId,
  region: WizardRegionId,
  lanjutSertipikat: boolean,
): WizardOutcome {
  if (category === 'berusaha') {
    if ((region === 'mantuil' || region === 'umk') && !lanjutSertipikat) {
      const isMantuil = region === 'mantuil';
      return {
        needPtp: false,
        ptpCode: isMantuil ? 'KKKPR Otomatis (Tanpa PTP)' : 'Pernyataan Mandiri UMK (Tanpa PTP)',
        badgeText: 'TIDAK MEMERLUKAN PTP',
        headline: isMantuil
          ? 'Pemegang KKKPR KPE Mantuil tidak memerlukan PTP.'
          : 'Pelaku UMK (Pernyataan Mandiri OSS) tidak memerlukan PTP.',
        explanation:
          'Pemegang KKKPR KPE Mantuil, PKKPR Otomatis, maupun Pernyataan Mandiri UMK TIDAK memerlukan Pertimbangan Teknis Pertanahan (PTP) selama tidak melanjutkan ke layanan administrasi atau pendaftaran hak atas tanah di Kantor Pertanahan.',
        channelNote:
          'Lanjutkan proses perizinan berusaha Anda secara langsung melalui portal OSS-RBA sesuai dokumen KKKPR/Pernyataan Mandiri yang terbit.',
        legalBasis: isMantuil
          ? 'Perwali Banjarmasin No. 77/2022 (RDTR KPE Mantuil) & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025'
          : 'Permen ATR/BPN No. 13/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
        checklistTitle: 'Dokumen yang Perlu Disimpan Pemohon',
        checklistSubtitle:
          'Simpan arsip elektronik berikut sebagai bukti kesesuaian ruang berusaha Anda:',
        documents: [
          {
            id: 'exempt-1',
            label: isMantuil
              ? 'Dokumen Konfirmasi KKPR (KKKPR) yang terbit otomatis dari OSS-RBA'
              : 'Dokumen Pernyataan Mandiri Kesesuaian Tata Ruang UMK dari OSS-RBA',
          },
          {
            id: 'exempt-2',
            label: 'Nomor Induk Berusaha (NIB) & data kode KBLI aktif',
          },
          {
            id: 'exempt-3',
            label: 'Arsip koordinat/poligon lokasi usaha sesuai isian OSS-RBA',
            detail:
              'Apabila di kemudian hari ingin mengurus sertipikat/pendaftaran hak di Kantah, barulah mengajukan PTP.05.',
          },
        ],
      };
    }

    if ((region === 'mantuil' || region === 'umk') && lanjutSertipikat) {
      return {
        needPtp: true,
        ptpCode: 'PTP.05',
        badgeText: 'MEMERLUKAN PTP.05 (LOKET KANTAH)',
        headline:
          'Diperlukan PTP.05 untuk melanjutkan layanan administrasi / pendaftaran hak di Kantah.',
        explanation:
          'Meskipun KKKPR KPE Mantuil atau Pernyataan Mandiri UMK tidak memerlukan PTP pada tahap OSS, pengurusan lanjutan berupa pendaftaran hak atau administrasi pertanahan di Kantor Pertanahan tetap memerlukan PTP.05 (Penyelenggaraan Kebijakan Penggunaan & Pemanfaatan Tanah).',
        channelNote:
          'Pengajuan dilakukan melalui Loket Kantor Pertanahan Kota Banjarmasin dengan membawa berkas di bawah ini.',
        legalBasis:
          'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
        checklistTitle: 'Checklist Persyaratan PTP.05 (Loket Kantah)',
        checklistSubtitle:
          'Centang setiap berkas yang sudah Anda siapkan sebelum datang ke loket:',
        documents: siteConfig.wizard.loketBaseDocuments.administrasi,
      };
    }

    // Berusaha — Kawasan Perkotaan Banjarmasin (PKKPR Penilaian)
    return {
      needPtp: true,
      ptpCode: 'PTP.01',
      badgeText: 'MEMERLUKAN PTP.01 (ONLINE OSS-RBA)',
      headline:
        'Kegiatan berusaha di Kawasan Perkotaan Banjarmasin memerlukan PTP.01 melalui OSS-RBA.',
      explanation:
        lanjutSertipikat
          ? 'Permohonan PKKPR Kegiatan Berusaha Anda diproses melalui PTP.01 secara elektronik di OSS-RBA. Setelah PKKPR & PTP terbit, hasil tersebut menjadi kelengkapan saat pengurusan administrasi/pendaftaran hak di Kantah.'
          : 'Permohonan PKKPR Kegiatan Berusaha di Kawasan Perkotaan Banjarmasin melalui mekanisme penilaian kesesuaian ruang dan penerbitan PTP.01 oleh Kantor Pertanahan Kota Banjarmasin.',
      channelNote:
        'Diajukan 100% online melalui OSS-RBA → GISTARU-KKPR → KKP-Web → SIMPONI.',
      noPhysicalFileNote:
        'Penting: Untuk PTP.01 PKKPR Berusaha via OSS-RBA, pemohon TIDAK perlu membawa berkas fisik ke loket Kantah karena seluruh persyaratan telah diverifikasi melalui sistem OSS-RBA & GISTARU-KKPR.',
      legalBasis:
        'Pasal 7 Permen ATR/BPN No. 13/2021, Perda No. 6/2021, Perwali No. 92/2023, & Juknis PTP 2025',
      checklistTitle: '7 Persyaratan Unggah OSS-RBA (Pasal 7 Permen ATR/BPN No. 13/2021)',
      checklistSubtitle:
        'Pastikan ke-7 data berikut siap & akurat sebelum mengunggah permohonan di OSS-RBA:',
      documents: siteConfig.wizard.ossSevenRequirements,
    };
  }

  if (category === 'nonberusaha') {
    return {
      needPtp: true,
      ptpCode: 'PTP.02',
      badgeText: 'MEMERLUKAN PTP.02 (LOKET KANTAH)',
      headline: 'Kegiatan Nonberusaha memerlukan PTP.02 melalui Loket Kantah.',
      explanation:
        'Permohonan PKKPR Kegiatan Nonberusaha (hunian pribadi, sosial, keagamaan, atau non-komersial lainnya) memerlukan Pertimbangan Teknis Pertanahan jenis PTP.02.',
      channelNote:
        'Ajukan langsung melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin (Senin–Jumat, 09.00–15.00 WITA).',
      legalBasis:
        'Permen ATR/BPN No. 12/2021, Permen ATR/BPN No. 13/2021, & Juknis PTP 2025',
      checklistTitle: 'Checklist Persyaratan PTP.02 (Nonberusaha)',
      checklistSubtitle:
        'Centang setiap dokumen yang sudah lengkap sebelum diserahkan ke loket:',
      documents: siteConfig.wizard.loketBaseDocuments.nonberusaha,
    };
  }

  if (category === 'stranas') {
    return {
      needPtp: true,
      ptpCode: 'PTP.03',
      badgeText: 'MEMERLUKAN PTP.03 (STRATEGIS NASIONAL)',
      headline: 'Kegiatan Strategis Nasional memerlukan PTP.03.',
      explanation:
        'Penerbitan PKKPR/RKKPR Kegiatan Strategis Nasional memerlukan analisis teknis pertanahan PTP.03. Proyek mendesak Instansi Pemerintah/PEMDA dapat memanfaatkan skema SPS Rp0 PNBP Terhutang.',
      channelNote:
        'Dikoordinasikan melalui Loket Pelayanan & Seksi P2 Kantor Pertanahan Kota Banjarmasin.',
      legalBasis:
        'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
      checklistTitle: 'Checklist Persyaratan PTP.03 (Kegiatan Strategis Nasional)',
      checklistSubtitle: 'Pastikan kelengkapan dokumen instansi & data spasial berikut:',
      documents: siteConfig.wizard.loketBaseDocuments.stranas,
    };
  }

  if (category === 'tanah-timbul') {
    return {
      needPtp: true,
      ptpCode: 'PTP.04',
      badgeText: 'MEMERLUKAN PTP.04 (TANAH TIMBUL)',
      headline: 'Penegasan Status & Rekomendasi Penguasaan Tanah Timbul memerlukan PTP.04.',
      explanation:
        'Diperlukan kajian teknis pertanahan untuk memastikan status penguasaan, riwayat terbentuknya tanah timbul, serta kesesuaiannya dengan tata ruang dan ketentuan sempadan perairan.',
      channelNote:
        'Diajukan melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin.',
      legalBasis:
        'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
      checklistTitle: 'Checklist Persyaratan PTP.04 (Tanah Timbul)',
      checklistSubtitle: 'Siapkan berkas riwayat penguasaan fisik dan data lokasi berikut:',
      documents: siteConfig.wizard.loketBaseDocuments.tanahTimbul,
    };
  }

  return {
    needPtp: true,
    ptpCode: 'PTP.05',
    badgeText: 'MEMERLUKAN PTP.05 (KEBIJAKAN P4T)',
    headline:
      'Layanan Administrasi & Pendaftaran Tanah memerlukan PTP.05 sesuai ketentuan.',
    explanation:
      'Pertimbangan Teknis Pertanahan jenis PTP.05 digunakan dalam penyelenggaraan kebijakan penggunaan dan pemanfaatan tanah serta kelengkapan layanan pemberian/pendaftaran hak atas tanah di Kantah.',
    channelNote:
      'Diajukan melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin.',
    legalBasis:
      'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
    checklistTitle: 'Checklist Persyaratan PTP.05 (Administrasi & Pendaftaran Tanah)',
    checklistSubtitle: 'Lengkapi seluruh berkas di bawah sebelum menuju loket:',
    documents: siteConfig.wizard.loketBaseDocuments.administrasi,
  };
}
