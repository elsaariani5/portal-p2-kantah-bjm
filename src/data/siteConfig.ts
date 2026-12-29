export interface NavLinkItem {
  label: string;
  href: string;
}

export interface MobileDockItem {
  id: 'beranda' | 'layanan' | 'syarat' | 'poligon' | 'kontak';
  label: string;
  href: string;
}

export interface QuickIntentItem {
  id: 'syarat' | 'poligon' | 'alur' | 'kontak';
  title: string;
  hint: string;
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
  plainSummary: string;
  shortLabel: string;
  channel: 'Online (OSS-RBA)' | 'Loket Kantah';
  featured?: boolean;
  featuredLabel?: string;
  summary: string;
  scope: string;
  comparison?: PtpComparisonItem[];
}

export interface AnalysisMapItem {
  id: string;
  title: string;
  plainTitle: string;
  plainSummary: string;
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
  code: string;
  title: string;
  actor: string;
  description: string;
}

export interface SimbologiItem {
  id: string;
  colorName: string;
  status: string;
  hex: string;
  darkBadgeBg: string;
  darkBadgeBorder: string;
  darkBadgeText: string;
  shortMeaning: string;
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
  plainSummary: string;
  reference: string;
  description: string;
  mode: 'external' | 'local-file';
  href: string;
  downloadName?: string;
  buttonLabel: string;
  formatBadge: string;
}

export type ContactTopicTone = 'emerald' | 'sky' | 'amber' | 'indigo';

export interface ContactTopicItem {
  id: 'poligon' | 'syarat' | 'jadwal' | 'billing';
  label: string;
  shortHint: string;
  tone: ContactTopicTone;
}

export const siteConfig = {
  assets: {
    logoAtrBpn: '/assets/logo-atrbpn.png',
    logoAlt: 'Logo Resmi Kementerian Agraria dan Tata Ruang / Badan Pertanahan Nasional',
    /**
     * Untuk menampilkan foto asli gedung Kantor Pertanahan Kota Banjarmasin,
     * simpan foto landscape jernih ke `public/assets/kantor-kantah-bjm.jpg`
     * lalu ubah nilai `officePhotoUrl` di bawah menjadi `'/assets/kantor-kantah-bjm.jpg'`.
     */
    officePhotoUrl: null as string | null,
    officeIllustration: '/assets/kantah-bjm-cartography.svg',
    officeIllustrationAlt:
      'Ilustrasi arsitektur Gedung Biru dan peta persil Kantor Pertanahan Kota Banjarmasin',
    officeVisualCaption: 'Gedung Biru · Jl. Pramuka Tirta Dharma, Banjarmasin',
  },

  institution: {
    ministry: 'Kementerian Agraria dan Tata Ruang / Badan Pertanahan Nasional',
    office: 'Kantor Pertanahan Kota Banjarmasin',
    section: 'Seksi Penataan dan Pemberdayaan',
    shortName: 'Kantah Kota Banjarmasin',
    mobileBrandShort: 'P2 Kantah BJM',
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
    templatePerubahanPoligonDocx:
      '/downloads/Template_Surat_Permohonan_Perubahan_Data_Poligon_PTP.docx',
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
    mobileDockItems: [
      { id: 'beranda', label: 'Beranda', href: '#beranda' },
      { id: 'layanan', label: 'Layanan', href: '#layanan' },
      { id: 'syarat', label: 'Syarat', href: '#cek-syarat' },
      { id: 'poligon', label: 'Poligon', href: '#poligon' },
      { id: 'kontak', label: 'Kontak', href: '#kontak' },
    ] as MobileDockItem[],
    ctaLabel: 'Survei Kepuasan',
    mobileSurveyLabel: 'Survei',
  },

  hero: {
    title: 'Portal Informasi Layanan Pertanahan',
    subtitle:
      'Panduan ringkas Pertimbangan Teknis Pertanahan (PTP), Peta Analisis, cek syarat berkas, hingga pra-cek file poligon SHP dari Seksi Penataan dan Pemberdayaan Kantor Pertanahan Kota Banjarmasin.',
    badges: [
      {
        id: 'sla',
        label: 'Maks. 10 Hari Kerja',
        detail: 'Sejak PNBP lunas',
      },
      {
        id: 'scope',
        label: '5 Layanan PTP & 5 Peta',
        detail: 'Acuan Juknis 2025',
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

  quickIntent: [
    {
      id: 'syarat',
      title: 'Cek Syarat Layanan',
      hint: 'Cari tahu perlu PTP atau tidak',
      href: '#cek-syarat',
    },
    {
      id: 'poligon',
      title: 'Buat & Cek Poligon',
      hint: 'Video panduan & pra-cek SHP',
      href: '#poligon',
    },
    {
      id: 'alur',
      title: 'Alur & Estimasi 10 Hari',
      hint: 'Tahapan & kalkulator selesai',
      href: '#alur',
    },
    {
      id: 'kontak',
      title: 'Tanya Admin / Lokasi',
      hint: 'WhatsApp P2 & peta kantor',
      href: '#kontak',
    },
  ] as QuickIntentItem[],

  services: {
    heading: 'Layanan Utama Seksi P2',
    description:
      'Pilih kategori di bawah lalu buka rincian kartu untuk memahami ketentuan, wilayah, dan jalurnya.',
    tabs: [
      { id: 'ptp', label: '5 Layanan PTP' },
      { id: 'peta', label: '5 Peta Analisis' },
    ] as const,
    ptpItems: [
      {
        code: 'PTP.01',
        title: 'PTP untuk PKKPR Berusaha',
        plainSummary:
          'Layanan paling sering diajukan pelaku usaha lewat OSS-RBA, lengkap dengan perbandingan KPE Mantuil dan Kawasan Perkotaan Banjarmasin.',
        shortLabel: 'Terintegrasi OSS-RBA & GISTARU',
        channel: 'Online (OSS-RBA)',
        featured: true,
        featuredLabel: 'Paling Sering Diajukan',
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
        title: 'PTP untuk PKKPR Nonberusaha',
        plainSummary:
          'Untuk bangunan rumah tinggal, rumah ibadah, yayasan sosial, atau fasilitas umum non-komersial.',
        shortLabel: 'Hunian, Sosial, Ibadah, Instansi',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan untuk kegiatan non-komersial seperti rumah tinggal, fasilitas pendidikan/sosial non-profit, rumah ibadah, atau kegiatan instansi non-strategis nasional.',
        scope: 'Diajukan melalui Loket Kantor Pertanahan Kota Banjarmasin.',
      },
      {
        code: 'PTP.03',
        title: 'PTP untuk Proyek Strategis Nasional',
        plainSummary:
          'Mendukung proyek infrastruktur prioritas nasional maupun percepatan proyek mendesak instansi pemerintah.',
        shortLabel: 'Proyek Strategis Nasional (PSN)',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan guna mendukung percepatan kesesuaian ruang bagi proyek atau infrastruktur yang ditetapkan sebagai Kegiatan Strategis Nasional.',
        scope:
          'Meliputi dukungan mekanisme SPS Rp0 PNBP Terhutang bagi proyek mendesak Instansi Pemerintah/PEMDA sesuai ketentuan.',
      },
      {
        code: 'PTP.04',
        title: 'PTP untuk Penegasan Tanah Timbul',
        plainSummary:
          'Kajian status dan rekomendasi penguasaan atas bidang tanah timbul alami maupun sedimentasi perairan.',
        shortLabel: 'Tanah Timbul / Areal Sedimentasi',
        channel: 'Loket Kantah',
        summary:
          'Kajian teknis pertanahan untuk menegaskan status penguasaan, pemilikan, penggunaan, dan pemanfaatan atas bidang tanah timbul sebelum tindak lanjut hak.',
        scope:
          'Khusus bidang tanah timbul yang terbentuk secara alami maupun sedimentasi sungai/perairan di wilayah Kota Banjarmasin.',
      },
      {
        code: 'PTP.05',
        title: 'PTP untuk Penyelenggaraan Kebijakan Penggunaan dan Pemanfaatan Tanah',
        plainSummary:
          'Kelengkapan teknis untuk pengurusan sertipikat, pemberian hak atas tanah, atau perubahan penggunaan lahan.',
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
        plainTitle: 'Peta Penguasaan Tanah',
        plainSummary:
          'Memetakan sebaran status penguasaan dan pemilikan bidang agar tidak terjadi tumpang tindih.',
        subtitle: 'Status & Subjek Penguasaan Bidang',
        benefit:
          'Menggambarkan sebaran status penguasaan serta pemilikan tanah pada suatu kawasan untuk mencegah tumpang tindih klaim maupun penguasaan fisik.',
        usage:
          'Acuan awal penataan kawasan, verifikasi perolehan tanah, dan perencanaan pengadaan tanah.',
      },
      {
        id: 'penggunaan',
        title: 'Peta Penggunaan dan Pemanfaatan Tanah',
        plainTitle: 'Peta Penggunaan & Pemanfaatan',
        plainSummary:
          'Menunjukkan kondisi tutupan dan fungsi lahan aktual di lapangan secara mutakhir.',
        subtitle: 'Kondisi Eksisting Tutupan & Fungsi Lahan',
        benefit:
          'Memetakan pemanfaatan lahan aktual di lapangan (permukiman, perdagangan, jasa, pertanian, badan air) secara terukur dan mutakhir.',
        usage:
          'Dasar evaluasi kesesuaian kondisi lapangan terhadap rencana kegiatan pemohon.',
      },
      {
        id: 'kemampuan',
        title: 'Peta Kemampuan Tanah',
        plainTitle: 'Peta Kemampuan Tanah',
        plainSummary:
          'Menilai karakteristik fisik, drainase, dan daya dukung lahan rawa maupun tepian sungai.',
        subtitle: 'Karakteristik Fisik & Daya Dukung Lahan',
        benefit:
          'Menganalisis sifat fisik tanah (drainase, genangan, lereng, tekstur, daya dukung) guna menilai kelayakan ekologis dan teknis kawasan rawa/sungai Banjarmasin.',
        usage:
          'Pertimbangan mitigasi risiko pembangunan dan penentuan syarat teknis pemanfaatan ruang.',
      },
      {
        id: 'kesesuaian',
        title: 'Peta Kesesuaian Penggunaan Tanah terhadap RTRW/RDTR',
        plainTitle: 'Peta Kesesuaian RTRW / RDTR',
        plainSummary:
          'Membandingkan rencana pemanfaatan lahan terhadap aturan pola ruang Kota Banjarmasin.',
        subtitle: 'Sinkronisasi Eksisting vs Pola Ruang',
        benefit:
          'Membandingkan kondisi penggunaan tanah eksisting dengan arahan pola ruang RTRW (Perda 6/2021) dan RDTR Kota Banjarmasin (Perwali 77/2022 & 92/2023).',
        usage:
          'Penentu utama klasifikasi simbologi hasil analisis (Sesuai, Sesuai Bersyarat, atau Tidak Sesuai).',
      },
      {
        id: 'ketersediaan',
        title: 'Peta Ketersediaan Tanah',
        plainTitle: 'Peta Ketersediaan Tanah',
        plainSummary:
          'Mengidentifikasi lahan yang masih tersedia untuk kegiatan usaha maupun fasilitas umum.',
        subtitle: 'Identifikasi Lahan Tersedia & Potensial',
        benefit:
          'Mengidentifikasi bidang tanah yang masih tersedia untuk pengembangan kegiatan berusaha, fasilitas umum, atau penataan ulang kawasan.',
        usage:
          'Mendukung pengambilan keputusan investasi daerah dan pengendalian alih fungsi lahan.',
      },
    ] as AnalysisMapItem[],
  },

  wizard: {
    heading: 'Cek Kebutuhan PTP & Syarat Berkas',
    description:
      'Jawab 2–3 pertanyaan singkat untuk mengetahui apakah kegiatan Anda memerlukan PTP lengkap dengan checklist dokumen siap cetak.',
    emptyTitle: 'Mulai dengan memilih jenis kegiatan Anda',
    emptyDescription:
      'Hasil analisis kebutuhan PTP dan checklist dokumen siap cetak PDF akan tampil otomatis di panel ini.',
    categories: [
      {
        id: 'berusaha' as WizardCategoryId,
        label: 'Kegiatan Berusaha',
        hint: 'Usaha komersial, NIB / OSS-RBA',
      },
      {
        id: 'nonberusaha' as WizardCategoryId,
        label: 'Kegiatan Nonberusaha',
        hint: 'Rumah tinggal, rumah ibadah, yayasan',
      },
      {
        id: 'stranas' as WizardCategoryId,
        label: 'Proyek Strategis Nasional',
        hint: 'PSN / proyek infrastruktur prioritas',
      },
      {
        id: 'tanah-timbul' as WizardCategoryId,
        label: 'Penegasan Tanah Timbul',
        hint: 'Kajian status penguasaan tanah timbul',
      },
      {
        id: 'administrasi' as WizardCategoryId,
        label: 'Kebijakan Penggunaan & Pemanfaatan Tanah',
        hint: 'Pengurusan sertipikat atau hak atas tanah',
      },
    ],
    regions: [
      {
        id: 'mantuil' as WizardRegionId,
        label: 'KPE Mantuil',
        hint: 'KKKPR Otomatis (Perwali No. 77/2022)',
      },
      {
        id: 'perkotaan' as WizardRegionId,
        label: 'Kawasan Perkotaan Banjarmasin',
        hint: 'PKKPR Penilaian (Perwali No. 92/2023)',
      },
      {
        id: 'umk' as WizardRegionId,
        label: 'Pelaku UMK (Pernyataan Mandiri)',
        hint: 'Usaha Mikro & Kecil via OSS-RBA',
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
          detail: 'Melampirkan dasar penetapan Proyek Strategis Nasional (PSN).',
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
          label: 'Surat Permohonan PTP untuk Penegasan Tanah Timbul',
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
          label:
            'Surat Permohonan PTP untuk Penyelenggaraan Kebijakan Penggunaan dan Pemanfaatan Tanah',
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
      'Ikuti 5 tahapan proses sesuai jalur layanan Anda dan hitung langsung perkiraan tanggal selesai setelah PNBP lunas.',
    modes: [
      { id: 'online', label: 'Online (OSS-RBA)' },
      { id: 'loket', label: 'Loket Kantor' },
    ] as const,
    onlineSteps: [
      {
        step: 1,
        code: '01',
        title: 'Pengajuan di OSS-RBA',
        actor: 'Pemohon · OSS-RBA',
        description:
          'Isi KBLI, luas lahan, rencana bangunan, dan unggah file poligon SHP (.zip maks. 2 MB).',
      },
      {
        step: 2,
        code: '02',
        title: 'Verifikasi di GISTARU-KKPR',
        actor: 'Sistem GISTARU-KKPR',
        description:
          'Kelengkapan dokumen dan validitas poligon diperiksa, lalu diteruskan otomatis ke Kantah.',
      },
      {
        step: 3,
        code: '03',
        title: 'Pendaftaran KKP-Web & Billing SIMPONI',
        actor: 'Kantah · SIMPONI',
        description:
          'Berkas tercatat di KKP-Web dan terbit kode billing PNBP (masa berlaku 7 hari kalender).',
      },
      {
        step: 4,
        code: '04',
        title: 'Pelunasan PNBP & Peninjauan Lapangan',
        actor: 'Pemohon & Petugas P2',
        description:
          'Hitungan 10 hari kerja dimulai saat PNBP lunas. Hubungi Admin P2 untuk jadwal dan dampingi petugas.',
      },
      {
        step: 5,
        code: '05',
        title: 'Terbit PTP Elektronik',
        actor: 'Tim Seksi P2 · OSS-RBA',
        description:
          'Hasil analisis dan risalah PTP diunggah ke sistem sebagai dasar terbitnya PKKPR di OSS.',
      },
    ] as WorkflowStepItem[],
    loketSteps: [
      {
        step: 1,
        code: '01',
        title: 'Serahkan Berkas di Loket Kantah',
        actor: 'Pemohon · Loket Pelayanan',
        description:
          'Untuk Nonberusaha, Proyek Strategis Nasional, Tanah Timbul, dan Kebijakan P4T, bawa berkas fisik serta file poligon SHP.',
      },
      {
        step: 2,
        code: '02',
        title: 'Pemeriksaan & Entry KKP-Web',
        actor: 'Petugas Loket & Seksi P2',
        description:
          'Petugas memeriksa kelengkapan syarat dan validitas poligon lalu mendaftarkan berkas ke KKP-Web.',
      },
      {
        step: 3,
        code: '03',
        title: 'Pembayaran PNBP (SIMPONI)',
        actor: 'Pemohon · Bank / SIMPONI',
        description:
          'Lunasi kode billing PNBP maksimal 7 hari kalender sejak terbit agar berkas tidak gugur otomatis.',
      },
      {
        step: 4,
        code: '04',
        title: 'Peninjauan Lapangan & Analisis Peta',
        actor: 'Pemohon & Petugas P2',
        description:
          'Hitungan maks. 10 hari kerja berjalan sejak PNBP lunas. Pemohon mendampingi petugas di lokasi.',
      },
      {
        step: 5,
        code: '05',
        title: 'Pengambilan Dokumen PTP',
        actor: 'Kantah Kota Banjarmasin',
        description:
          'Dokumen Risalah dan Peta PTP resmi ditandatangani dan diambil melalui loket pelayanan.',
      },
    ] as WorkflowStepItem[],
    importantNotes: [
      {
        id: 'billing-7d',
        title: 'Kode billing berlaku 7 hari',
        text: 'Lewat 7 hari kalender tanpa pembayaran, berkas dibatalkan otomatis oleh sistem.',
      },
      {
        id: 'sla-10d',
        title: 'Maks. 10 hari kerja sejak lunas',
        text: 'Waktu penyelesaian baru mulai dihitung setelah pembayaran PNBP terverifikasi lunas.',
      },
      {
        id: 'field-escort',
        title: 'Wajib hubungi & dampingi petugas',
        text: 'Konfirmasi jadwal ke Admin P2 dan dampingi petugas menunjukkan batas bidang di lokasi.',
      },
    ],
    calculator: {
      title: 'Kalkulator 10 Hari Kerja',
      subtitle:
        'Pilih tanggal pelunasan PNBP untuk melihat perkiraan tanggal selesai (otomatis melewati Sabtu & Minggu).',
      inputLabel: 'Tanggal Pelunasan PNBP',
      disclaimer:
        'Belum memperhitungkan hari libur nasional atau cuti bersama resmi.',
    },
  },

  polygon: {
    heading: 'Panduan Poligon SHP & Pusat Unduhan',
    description:
      'Pelajari cara membuat file poligon sesuai standar atau uji langsung kelengkapan file SHP/GeoJSON Anda di browser.',
    tabs: [
      { id: 'panduan', label: 'Panduan Buat Poligon' },
      { id: 'cek', label: 'Cek File Poligon (SHP/GeoJSON)' },
    ] as const,
    bhumiCard: {
      title: 'Cek Bidang di BHUMI.atrbpn',
      description:
        'Periksa posisi bidang tanah, sebaran sertipikat, dan indikasi tata ruang Kota Banjarmasin sebelum menggambar poligon.',
      buttonLabel: 'Buka Platform BHUMI',
    },
    videoCard: {
      title: 'Video Tutorial Pembuatan Poligon SHP Resmi',
      description:
        'Panduan langkah demi langkah membuat dan mengekspor file poligon sesuai standar Kantah Banjarmasin.',
      openYoutubeLabel: 'Tonton di YouTube',
    },
    pdfGuideCard: {
      title: 'Panduan Tertulis Poligon (PDF)',
      description:
        'Modul cetak berisi pengaturan koordinat, penamaan file, hingga kompresi ZIP 5 komponen SHP.',
      buttonLabel: 'Unduh Panduan PDF',
    },
    checker: {
      title: 'Pra-Cek File Poligon (100% di Browser)',
      subtitle:
        'File diperiksa lokal di perangkat Anda dan tidak dikirim ke server mana pun.',
      maxSizeMb: 2,
      maxSizeBytes: 2 * 1024 * 1024,
      requiredExtensions: ['.shp', '.shx', '.dbf', '.prj', '.cpg'] as const,
      dropzonePrompt:
        'Tarik file .zip (SHP) atau .geojson ke sini, atau pilih dari perangkat',
      dropzoneHint:
        'Maks. 2 MB · Paket ZIP SHP wajib memuat .shp, .shx, .dbf, .prj, dan .cpg',
      sampleButtonLabel: 'Coba dengan Contoh Poligon',
      resetButtonLabel: 'Cek File Lain',
    },
    downloadsHeading: 'Pusat Unduhan Formulir Resmi',
    downloads: [
      {
        id: 'surat-permohonan-ptp',
        title: 'Surat Permohonan PTP',
        plainSummary: 'Formulir pengajuan PTP melalui Loket Kantor Pertanahan.',
        reference: 'Formulir Resmi Kantah Banjarmasin',
        description:
          'Format surat permohonan Pertimbangan Teknis Pertanahan untuk pengajuan melalui Loket Kantor Pertanahan.',
        mode: 'external',
        href: 'https://drive.google.com/file/d/15tIz4JTwIkQ5mypeIGCxBKan4-Y4yTVp/view?usp=sharing',
        buttonLabel: 'Unduh Formulir',
        formatBadge: 'Google Drive',
      },
      {
        id: 'perubahan-data-poligon',
        title: 'Surat Permohonan Perubahan Data Poligon',
        plainSummary:
          'Digunakan bila perlu memperbaiki koordinat atau batas poligon pada berkas PTP yang sedang berjalan.',
        reference: 'Lampiran 20 · Juknis PTP 2025',
        description:
          'Template dokumen Word resmi (.docx) untuk mengajukan penyesuaian batas/data poligon sesuai ketentuan Juknis 2025.',
        mode: 'local-file',
        href: '/downloads/Template_Surat_Permohonan_Perubahan_Data_Poligon_PTP.docx',
        downloadName:
          'Template_Surat_Permohonan_Perubahan_Data_Poligon_PTP.docx',
        buttonLabel: 'Unduh Template (.docx)',
        formatBadge: 'Word (.docx)',
      },
    ] as DownloadTemplateItem[],
  },

  simbologi: {
    heading: 'Arti Warna Peta Hasil PTP',
    description:
      'Tiga warna baku pada peta hasil analisis menunjukkan tingkat kesesuaian lokasi kegiatan Anda:',
    items: [
      {
        id: 'sesuai',
        colorName: 'Hijau',
        status: 'Sesuai',
        hex: '#22C55E',
        darkBadgeBg: 'rgba(34, 197, 94, 0.16)',
        darkBadgeBorder: 'rgba(74, 222, 128, 0.4)',
        darkBadgeText: '#BBF7D0',
        shortMeaning:
          'Selaras dengan tata ruang (RTRW/RDTR) dan aspek pertanahan; kegiatan dapat dilanjutkan sesuai ketentuan.',
        meaning:
          'Rencana penggunaan dan pemanfaatan tanah selaras dengan arahan pola ruang RTRW/RDTR serta aspek penguasaan, penggunaan, dan kemampuan tanah.',
        implication:
          'Kegiatan dapat dilaksanakan sesuai ketentuan peraturan perundang-undangan dan perizinan lanjutan yang berlaku.',
      },
      {
        id: 'sesuai-bersyarat',
        colorName: 'Jingga',
        status: 'Sesuai Bersyarat',
        hex: '#F59E0B',
        darkBadgeBg: 'rgba(245, 158, 11, 0.18)',
        darkBadgeBorder: 'rgba(251, 191, 36, 0.45)',
        darkBadgeText: '#FDE68A',
        shortMeaning:
          'Dapat disetujui dengan pemenuhan syarat teknis tertentu (sempadan, intensitas, atau ketentuan khusus).',
        meaning:
          'Rencana kegiatan dapat disetujui dengan kewajiban memenuhi persyaratan teknis, pembatasan intensitas, sempadan, atau ketentuan khusus lainnya.',
        implication:
          'Pemohon wajib mematuhi seluruh syarat yang tercantum dalam risalah PTP agar pemanfaatan ruang tidak melanggar ketentuan.',
      },
      {
        id: 'tidak-sesuai',
        colorName: 'Merah',
        status: 'Tidak Sesuai',
        hex: '#EF4444',
        darkBadgeBg: 'rgba(239, 68, 68, 0.18)',
        darkBadgeBorder: 'rgba(248, 113, 113, 0.45)',
        darkBadgeText: '#FECACA',
        shortMeaning:
          'Tidak sesuai pola ruang atau masuk kawasan lindung/wilayah perairan; perlu penyesuaian batas atau lokasi.',
        meaning:
          'Lokasi tidak sesuai dengan peruntukan pola ruang, berada pada kawasan lindung/wilayah perairan, atau bertentangan dengan kebijakan pertanahan.',
        implication:
          'Rencana kegiatan tidak direkomendasikan pada area berwarna merah; pertimbangkan penyesuaian batas poligon atau lokasi alternatif.',
      },
    ] as SimbologiItem[],
  },

  faq: {
    heading: 'Pertanyaan yang Sering Diajukan',
    description:
      'Klik pertanyaan di samping untuk membuka jawaban lengkap seputar ketentuan layanan PTP.',
    items: [
      {
        id: 'faq-1',
        tag: 'Sifat Hukum PTP',
        question:
          'Apakah PTP merupakan bukti kepemilikan (alas hak) atau izin membuka tanah?',
        answer:
          'Bukan. Pertimbangan Teknis Pertanahan (PTP) BUKAN merupakan alas hak atas tanah, bukan bukti kepemilikan, dan bukan izin untuk langsung membuka, menguasai, atau menggarap tanah. PTP adalah pertimbangan teknis pertanahan sebagai dasar penerbitan KKPR atau penyelenggaraan kebijakan penatagunaan tanah.',
      },
      {
        id: 'faq-2',
        tag: 'Peninjauan Lapangan · PMK 180/2021',
        question:
          'Bagaimana ketentuan pendampingan lapangan serta biaya transportasi, akomodasi, dan konsumsi petugas?',
        answer:
          'Pemohon wajib menghubungi Admin Seksi P2 untuk penjadwalan dan mendampingi petugas saat peninjauan lapangan guna menunjukkan batas bidang tanah. Sesuai PMK No. 180/PMK.02/2021, apabila diperlukan peninjauan lapangan, biaya transportasi, akomodasi, dan konsumsi petugas menjadi tanggung jawab pemohon di luar tarif PNBP pemeriksaan tanah.',
      },
      {
        id: 'faq-3',
        tag: 'Tanpa Tinjau Lapangan',
        question:
          'Dalam kondisi apa permohonan PTP bebas dari peninjauan lapangan?',
        answer:
          'Terdapat 3 kondisi di mana peninjauan lapangan dapat ditiadakan sesuai ketentuan: (1) lokasi berada pada wilayah yang sudah ditetapkan sebagai Kota Lengkap, (2) luas bidang tanah yang dimohon ≤ 100 m², atau (3) tersedia citra satelit resolusi tinggi berusia ≤ 1 tahun yang memadai untuk analisis teknis pertanahan.',
      },
      {
        id: 'faq-4',
        tag: 'Kewajiban Pasca-Terbit',
        question:
          'Apa kewajiban pemegang PKKPR Kegiatan Berusaha setelah dokumen terbit?',
        answer:
          'Pemegang PKKPR Kegiatan Berusaha wajib melaporkan kemajuan perolehan tanah secara berkala setiap 3 bulan (triwulanan) kepada Kantor Pertanahan Kota Banjarmasin sesuai ketentuan pelaporan pada Juknis PTP 2025. Hubungi Admin Seksi P2 bila memerlukan panduan teknis penyampaiannya.',
      },
      {
        id: 'faq-5',
        tag: 'Koreksi Berkas · Lampiran 20',
        question:
          'Bagaimana solusi jika terjadi kesalahan input poligon atau kode KBLI?',
        answer:
          'Jika terjadi kesalahan mendasar pada kode KBLI atau lokasi permohonan yang tidak sesuai, pemohon dapat mengajukan Tutup Berkas untuk mengulang permohonan secara benar. Apabila yang perlu diperbaiki adalah penyesuaian batas/data poligon pada proses berjalan sesuai ketentuan Juknis 2025, ajukan Surat Permohonan Perubahan Data Poligon (file .docx resmi tersedia di Pusat Unduhan).',
      },
      {
        id: 'faq-6',
        tag: 'Wilayah Perairan',
        question:
          'Bagaimana hasil analisis jika poligon masuk ke area wilayah perairan atau sungai?',
        answer:
          'Bidang atau bagian poligon yang berada di atas wilayah perairan (badan sungai, saluran, atau zona perairan sesuai ketentuan pola ruang) akan menghasilkan analisis berwarna Merah (Tidak Sesuai). Pastikan poligon digambar akurat mengikuti daratan bidang tanah yang dimohon.',
      },
      {
        id: 'faq-7',
        tag: 'Instansi Pemerintah / PEMDA',
        question:
          'Apakah tersedia percepatan untuk proyek mendesak Instansi Pemerintah atau PEMDA?',
        answer:
          'Ya. Sesuai Juknis PTP 2025, tersedia fitur Surat Perintah Setor (SPS) Rp0 dengan status PNBP Terhutang khusus untuk percepatan proyek mendesak milik Instansi Pemerintah maupun Pemerintah Daerah (PEMDA), dengan pemenuhan dokumen administrasi sesuai mekanisme yang ditetapkan.',
      },
    ] as FaqItem[],
  },

  contact: {
    heading: 'Konsultasi & Lokasi Kantor',
    description:
      'Pilih topik kendala Anda untuk mengirim pesan terstruktur ke WhatsApp Admin Seksi P2 atau kunjungi langsung Gedung Biru Kantah Kota Banjarmasin.',
    whatsappForm: {
      title: 'Tanya Admin Seksi P2 via WhatsApp',
      subtitle:
        'Pilih topik kendala di bawah agar pesan tersusun otomatis dan lebih cepat ditangani petugas.',
      topics: [
        {
          id: 'poligon',
          label: 'Pembuatan Poligon',
          shortHint: 'SHP, koordinat, ZIP 5 file',
          tone: 'emerald',
        },
        {
          id: 'syarat',
          label: 'Tanya Syarat',
          shortHint: 'Jenis PTP & kelengkapan',
          tone: 'sky',
        },
        {
          id: 'jadwal',
          label: 'Jadwal Peninjauan Lapangan',
          shortHint: 'Koordinasi survei lokasi',
          tone: 'amber',
        },
        {
          id: 'billing',
          label: 'Kode Billing / PNBP',
          shortHint: 'Pembayaran SIMPONI',
          tone: 'indigo',
        },
      ] as ContactTopicItem[],
      buttonLabel: 'Kirim ke WhatsApp Admin P2',
    },
    officePolygonDocs: {
      toggleLabel: 'Butuh dibantu buat poligon di kantor?',
      title: '4 Dokumen Bawaan untuk Bantuan Pembuatan Poligon',
      subtitle:
        'Bawa dokumen berikut ke Kantor Pertanahan jika Anda kesulitan membuat file SHP sendiri:',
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
    'Permen ATR/BPN No. 12 Tahun 2021 tentang Pertimbangan Teknis\u00A0Pertanahan',
    'Permen ATR/BPN No. 13 Tahun 2021 tentang Pelaksanaan KKPR dan\u00A0SPPR',
    'PMK No. 180/PMK.02/2021 tentang Jenis dan Tarif PNBP Kebutuhan Mendesak\u00A0ATR/BPN',
    'Perda Kota Banjarmasin No. 6 Tahun 2021 tentang RTRW Kota\u00A0Banjarmasin',
    'Perwali Banjarmasin No. 77 Tahun 2022 tentang RDTR KPE\u00A0Mantuil',
    'Perwali Banjarmasin No. 92 Tahun 2023 tentang RDTR Kawasan Perkotaan\u00A0Banjarmasin',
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
        ptpCode: isMantuil ? 'KKKPR Otomatis' : 'Pernyataan Mandiri UMK',
        badgeText: 'Tidak Perlu PTP',
        headline: isMantuil
          ? 'Usaha di KPE Mantuil tidak memerlukan PTP.'
          : 'Pelaku UMK (Pernyataan Mandiri OSS) tidak memerlukan PTP.',
        explanation:
          'Pemegang KKKPR KPE Mantuil, PKKPR Otomatis, maupun Pernyataan Mandiri UMK TIDAK memerlukan Pertimbangan Teknis Pertanahan (PTP) selama tidak melanjutkan ke layanan administrasi atau pendaftaran hak atas tanah di Kantor Pertanahan.',
        channelNote:
          'Lanjutkan perizinan langsung melalui portal OSS-RBA sesuai dokumen yang terbit.',
        legalBasis: isMantuil
          ? 'Perwali Banjarmasin No. 77/2022 (RDTR KPE Mantuil) & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025'
          : 'Permen ATR/BPN No. 13/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
        checklistTitle: 'Arsip Dokumen yang Perlu Disimpan',
        checklistSubtitle:
          'Simpan salinan elektronik berikut sebagai bukti kesesuaian ruang Anda:',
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
              'Jika nanti ingin mengurus sertipikat/pendaftaran hak di Kantah, barulah mengajukan PTP untuk Penyelenggaraan Kebijakan Penggunaan dan Pemanfaatan Tanah (PTP.05).',
          },
        ],
      };
    }

    if ((region === 'mantuil' || region === 'umk') && lanjutSertipikat) {
      return {
        needPtp: true,
        ptpCode: 'PTP.05',
        badgeText: 'Perlu PTP · Loket Kantor',
        headline:
          'Perlu PTP untuk Penyelenggaraan Kebijakan Penggunaan dan Pemanfaatan Tanah.',
        explanation:
          'Meskipun KKKPR KPE Mantuil atau Pernyataan Mandiri UMK tidak memerlukan PTP di OSS, lanjutan pendaftaran hak atau administrasi pertanahan di Kantor Pertanahan tetap memerlukan PTP.05.',
        channelNote:
          'Ajukan melalui Loket Kantor Pertanahan Kota Banjarmasin dengan membawa berkas berikut.',
        legalBasis:
          'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
        checklistTitle: 'Checklist Persyaratan (PTP.05 — Loket Kantor)',
        checklistSubtitle:
          'Centang berkas yang sudah Anda siapkan sebelum datang ke loket:',
        documents: siteConfig.wizard.loketBaseDocuments.administrasi,
      };
    }

    return {
      needPtp: true,
      ptpCode: 'PTP.01',
      badgeText: 'Perlu PTP · Online OSS-RBA',
      headline:
        'Memerlukan PTP untuk PKKPR Berusaha (Kawasan Perkotaan Banjarmasin).',
      explanation: lanjutSertipikat
        ? 'Permohonan PTP untuk PKKPR Berusaha Anda diproses secara elektronik (PTP.01) lewat OSS-RBA. Hasilnya menjadi kelengkapan saat pengurusan sertipikat atau hak tanah di Kantah.'
        : 'Permohonan PTP untuk PKKPR Berusaha di Kawasan Perkotaan Banjarmasin diproses secara digital melalui OSS-RBA dan dinilai oleh Kantor Pertanahan Kota Banjarmasin.',
      channelNote: '100% online via OSS-RBA → GISTARU-KKPR → KKP-Web → SIMPONI.',
      noPhysicalFileNote:
        'Tidak perlu membawa berkas fisik ke loket Kantah — seluruh syarat PTP.01 telah diverifikasi secara elektronik melalui sistem OSS-RBA & GISTARU-KKPR.',
      legalBasis:
        'Pasal 7 Permen ATR/BPN No. 13/2021, Perda No. 6/2021, Perwali No. 92/2023, & Juknis PTP 2025',
      checklistTitle: '7 Persyaratan Unggah OSS-RBA',
      checklistSubtitle:
        'Siapkan 7 data berikut (Pasal 7 Permen ATR/BPN No. 13/2021) sebelum mengisi OSS-RBA:',
      documents: siteConfig.wizard.ossSevenRequirements,
    };
  }

  if (category === 'nonberusaha') {
    return {
      needPtp: true,
      ptpCode: 'PTP.02',
      badgeText: 'Perlu PTP · Loket Kantor',
      headline: 'Memerlukan PTP untuk PKKPR Nonberusaha melalui Loket Kantah.',
      explanation:
        'Permohonan kegiatan non-komersial (hunian pribadi, sosial, rumah ibadah, atau fasilitas umum) memerlukan PTP untuk PKKPR Nonberusaha (PTP.02).',
      channelNote:
        'Ajukan melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin (Senin–Jumat, 09.00–15.00 WITA).',
      legalBasis:
        'Permen ATR/BPN No. 12/2021, Permen ATR/BPN No. 13/2021, & Juknis PTP 2025',
      checklistTitle: 'Checklist Persyaratan (PTP.02 — Nonberusaha)',
      checklistSubtitle: 'Centang dokumen yang sudah siap sebelum ke loket:',
      documents: siteConfig.wizard.loketBaseDocuments.nonberusaha,
    };
  }

  if (category === 'stranas') {
    return {
      needPtp: true,
      ptpCode: 'PTP.03',
      badgeText: 'Perlu PTP · Strategis Nasional',
      headline: 'Memerlukan PTP untuk Proyek Strategis Nasional (PTP.03).',
      explanation:
        'Penerbitan kesesuaian ruang bagi Proyek Strategis Nasional memerlukan kajian teknis pertanahan PTP.03. Proyek mendesak Instansi Pemerintah/PEMDA dapat memanfaatkan skema SPS Rp0 PNBP Terhutang.',
      channelNote:
        'Dikoordinasikan melalui Loket Pelayanan & Seksi P2 Kantor Pertanahan Kota Banjarmasin.',
      legalBasis:
        'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
      checklistTitle: 'Checklist Persyaratan (PTP.03 — Proyek Strategis Nasional)',
      checklistSubtitle:
        'Pastikan kelengkapan dokumen instansi & data spasial berikut:',
      documents: siteConfig.wizard.loketBaseDocuments.stranas,
    };
  }

  if (category === 'tanah-timbul') {
    return {
      needPtp: true,
      ptpCode: 'PTP.04',
      badgeText: 'Perlu PTP · Tanah Timbul',
      headline: 'Memerlukan PTP untuk Penegasan Tanah Timbul (PTP.04).',
      explanation:
        'Diperlukan kajian teknis pertanahan untuk menegaskan status penguasaan, riwayat terbentuknya tanah timbul, serta kesesuaiannya terhadap tata ruang dan sempadan perairan.',
      channelNote:
        'Diajukan melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin.',
      legalBasis:
        'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
      checklistTitle: 'Checklist Persyaratan (PTP.04 — Tanah Timbul)',
      checklistSubtitle:
        'Siapkan berkas riwayat penguasaan fisik dan data lokasi berikut:',
      documents: siteConfig.wizard.loketBaseDocuments.tanahTimbul,
    };
  }

  return {
    needPtp: true,
    ptpCode: 'PTP.05',
    badgeText: 'Perlu PTP · Loket Kantor',
    headline:
      'Memerlukan PTP untuk Penyelenggaraan Kebijakan Penggunaan dan Pemanfaatan Tanah.',
    explanation:
      'Pertimbangan Teknis Pertanahan jenis PTP.05 digunakan dalam penyelenggaraan kebijakan penggunaan dan pemanfaatan tanah serta kelengkapan pendaftaran hak atas tanah di Kantah.',
    channelNote:
      'Diajukan melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin.',
    legalBasis:
      'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025',
    checklistTitle: 'Checklist Persyaratan (PTP.05 — Kebijakan P4T & Hak Tanah)',
    checklistSubtitle: 'Lengkapi seluruh berkas di bawah sebelum menuju loket:',
    documents: siteConfig.wizard.loketBaseDocuments.administrasi,
  };
}
