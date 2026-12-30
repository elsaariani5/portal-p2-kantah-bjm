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
  id: 'perkotaan-bjm' | 'kpe-mantuil';
  tabLabel: string;
  title: string;
  regulation: string;
  mechanism: string;
  ptpRequired: string;
  highlights: string[];
  tone: 'exempt' | 'required';
}

export interface PtpServiceItem {
  code: string;
  stepNum: string;
  title: string;
  citizenHint: string;
  plainSummary: string;
  shortLabel: string;
  channel: 'Online (OSS-RBA)' | 'Loket Kantah';
  summary: string;
  scope: string;
  comparison?: PtpComparisonItem[];
}

export interface AnalysisMapItem {
  id: string;
  stepNum: string;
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
  shortTitle: string;
  title: string;
  actor: string;
  description: string;
}

export interface SimbologiItem {
  id: string;
  colorName: string;
  status: string;
  hex: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  shortMeaning: string;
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
  mode: 'external' | 'local-file';
  href: string;
  downloadName?: string;
  buttonLabel: string;
  formatBadge: string;
}

export type ContactTopicTone = 'teal' | 'sky' | 'amber' | 'indigo';

export interface ContactTopicItem {
  id: 'poligon' | 'syarat' | 'jadwal' | 'billing';
  label: string;
  shortHint: string;
  tone: ContactTopicTone;
}

export const siteConfig = {
  assets: {
    logoAtrBpn: '/assets/logo-atrbpn.png',
    logoAlt:
      'Logo Resmi Kementerian Agraria dan Tata Ruang / Badan Pertanahan Nasional',
    officePhoto: '/assets/kantor-kantah.png',
    officePhotoAlt:
      'Tampak depan Gedung Biru Kantor Pertanahan Kota Banjarmasin (ATR/BPN) di Jalan Pramuka Tirta Dharma',
    siringPhoto: '/assets/siring.jpg',
    siringPhotoAlt:
      'Menara Pandang Siring dan Sungai Martapura, Kota Banjarmasin',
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
      daysLabel: 'Senin–Jumat',
      hoursLabel: '09.00 – 15.00 WITA',
      fullLabel: 'Senin–Jumat, 09.00 – 15.00 WITA',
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
      { label: 'Syarat', href: '#cek-syarat' },
      { label: 'Alur', href: '#alur' },
      { label: 'Poligon', href: '#poligon' },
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
      'Panduan ringkas Pertimbangan Teknis Pertanahan (PTP), cek syarat berkas, kalkulator 10 hari kerja, hingga pra-cek file poligon SHP dari Seksi Penataan dan Pemberdayaan Kantah Kota\u00A0Banjarmasin.',
    primaryCta: {
      label: 'Cek Syarat Layanan',
      href: '#cek-syarat',
    },
    secondaryCta: {
      label: 'Panduan & Cek Poligon',
      href: '#poligon',
    },
  },

  quickLauncher: {
    heading: 'Mau urus apa hari ini?',
    items: [
      {
        id: 'syarat',
        title: 'Cek Syarat Layanan',
        hint: 'Cari tahu perlu PTP atau tidak',
        href: '#cek-syarat',
      },
      {
        id: 'poligon',
        title: 'Buat & Cek Poligon SHP',
        hint: 'Video panduan & pra-cek file',
        href: '#poligon',
      },
      {
        id: 'alur',
        title: 'Estimasi 10 Hari Kerja',
        hint: 'Alur proses & hitung tanggal',
        href: '#alur',
      },
      {
        id: 'kontak',
        title: 'Tanya Admin P2',
        hint: 'WhatsApp resmi & peta lokasi',
        href: '#kontak',
      },
    ] as QuickIntentItem[],
  },

  services: {
    heading: 'Layanan Utama Seksi P2',
    description:
      'Pilih salah satu layanan di sisi kiri untuk melihat penjelasan, jalur pengajuan, serta ketentuannya.',
    tabs: [
      { id: 'ptp', label: '5 Layanan PTP' },
      { id: 'peta', label: '5 Peta Analisis' },
    ] as const,
    mapsNotice:
      'Kelima peta analisis ini adalah produk kajian teknis yang disusun oleh Tim PTP Kantor Pertanahan saat memproses berkas Anda — bukan dokumen yang harus dibuat sendiri oleh pemohon.',
    ptpItems: [
      {
        code: 'PTP.01',
        stepNum: '01',
        title: 'PTP untuk PKKPR Berusaha',
        citizenHint: 'Usaha, ruko, gudang, atau proyek komersial lewat OSS',
        plainSummary:
          'Layanan kegiatan usaha melalui OSS-RBA, dengan ketentuan khusus untuk Kawasan Perkotaan Banjarmasin dan KPE Mantuil.',
        shortLabel: 'Terintegrasi OSS-RBA & GISTARU',
        channel: 'Online (OSS-RBA)',
        summary:
          'Pertimbangan Teknis Pertanahan untuk penerbitan Persetujuan Kesesuaian Kegiatan Pemanfaatan Ruang (PKKPR) kegiatan berusaha. Pengajuan dilakukan secara elektronik melalui OSS-RBA tanpa perlu membawa berkas fisik ke loket.',
        scope:
          'Pelaku usaha non-UMK (modal di atas Rp5 miliar di luar tanah & bangunan) dan kegiatan berusaha yang memerlukan penilaian kesesuaian ruang di Kota Banjarmasin.',
        comparison: [
          {
            id: 'perkotaan-bjm',
            tabLabel: 'Kawasan Perkotaan (PKKPR)',
            title: 'PKKPR Berusaha — Kawasan Perkotaan Banjarmasin',
            regulation:
              'Perda No. 6/2021 (RTRW) & Perwali No. 92/2023 (RDTR Kawasan Perkotaan)',
            mechanism: 'Penilaian PKKPR melalui OSS-RBA → GISTARU-KKPR → KKP-Web',
            ptpRequired: 'WAJIB melalui PTP.01 (100% digital via OSS)',
            highlights: [
              'Permohonan masuk otomatis ke Kantah setelah verifikasi berkas di OSS & GISTARU-KKPR.',
              'Tidak perlu membawa berkas fisik ke loket; pantau kode billing PNBP di sistem.',
              'Penyelesaian PTP maksimal 10 hari kerja sejak pelunasan PNBP.',
            ],
            tone: 'required',
          },
          {
            id: 'kpe-mantuil',
            tabLabel: 'KPE Mantuil (KKKPR)',
            title: 'KKKPR Berusaha — KPE Mantuil',
            regulation:
              'Perwali Banjarmasin No. 77/2022 (RDTR Kawasan Pengembangan Ekonomi Mantuil)',
            mechanism: 'Konfirmasi KKPR otomatis melalui OSS-RBA',
            ptpRequired:
              'TIDAK perlu PTP (kecuali lanjut pendaftaran/administrasi hak di Kantah)',
            highlights: [
              'RDTR Kawasan Pengembangan Ekonomi (KPE) Mantuil sudah terintegrasi penuh dengan OSS-RBA.',
              'KKKPR terbit otomatis sesuai zonasi tanpa tahap penilaian PTP.',
              'PTP baru diperlukan (PTP.05) bila pemohon melanjutkan pendaftaran, peralihan, perubahan, atau pemecahan hak di Kantah.',
            ],
            tone: 'exempt',
          },
        ],
      },
      {
        code: 'PTP.02',
        stepNum: '02',
        title: 'PTP untuk PKKPR Nonberusaha',
        citizenHint: 'Rumah tinggal, tempat ibadah, atau yayasan sosial',
        plainSummary:
          'Untuk bangunan rumah tinggal, rumah ibadah, yayasan sosial, atau fasilitas umum non-komersial.',
        shortLabel: 'Hunian, Sosial, Ibadah, Instansi',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan untuk kegiatan non-komersial seperti rumah tinggal pribadi, tempat ibadah, yayasan sosial/pendidikan/kemanusiaan, kegiatan APBN/APBD non-strategis nasional, atau kegiatan CSR.',
        scope:
          'Diajukan melalui Loket Kantor Pertanahan Kota Banjarmasin setelah memperoleh Surat Tanggapan dari DPMPTSP/OPD (atau Ditjen Tata Ruang untuk kewenangan pusat).',
      },
      {
        code: 'PTP.03',
        stepNum: '03',
        title: 'PTP untuk Proyek Strategis Nasional',
        citizenHint: 'Proyek infrastruktur prioritas nasional & instansi',
        plainSummary:
          'Mendukung proyek infrastruktur prioritas nasional maupun percepatan proyek mendesak instansi pemerintah.',
        shortLabel: 'Proyek Strategis Nasional (PSN)',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan guna mendukung percepatan kesesuaian ruang bagi Proyek Strategis Nasional (PSN), Major Project, Objek Vital Nasional, atau kegiatan percepatan pembangunan berdasarkan Perpres/Inpres/Keppres.',
        scope:
          'Diajukan via Loket Kantah dengan Surat Tanggapan Ditjen Tata Ruang; tersedia skema SPS Rp0 PNBP Terhutang bagi proyek mendesak Instansi Pemerintah/PEMDA.',
      },
      {
        code: 'PTP.04',
        stepNum: '04',
        title: 'PTP untuk Penegasan Tanah Timbul',
        citizenHint: 'Kajian status lahan timbul alami atau sedimentasi',
        plainSummary:
          'Kajian status dan rekomendasi penguasaan atas bidang tanah timbul alami maupun sedimentasi perairan.',
        shortLabel: 'Tanah Timbul / Areal Sedimentasi',
        channel: 'Loket Kantah',
        summary:
          'Kajian teknis pertanahan untuk menegaskan status penguasaan, pemilikan, penggunaan, dan pemanfaatan atas daratan tanah timbul (alami maupun buatan dari pengendapan sungai/danau/pantai) yang dikuasai negara sebelum tindak lanjut hak.',
        scope:
          'Dapat dimohonkan oleh WNI, Badan Hukum, maupun Instansi Pemerintah melalui Loket Kantah Kota Banjarmasin (mencakup kajian stabilitas 5 tahun & risiko kebencanaan).',
      },
      {
        code: 'PTP.05',
        stepNum: '05',
        title:
          'PTP untuk Penyelenggaraan Kebijakan Penggunaan dan Pemanfaatan Tanah',
        citizenHint: 'Sertipikat, peralihan, perubahan, atau pemecahan bidang',
        plainSummary:
          'Kelengkapan teknis untuk pendaftaran sertipikat, perpanjangan/pembaruan, perubahan, peralihan, atau pemecahan bidang tanah.',
        shortLabel: 'Administrasi Hak & Kebijakan P4T',
        channel: 'Loket Kantah',
        summary:
          'Pertimbangan Teknis Pertanahan untuk layanan administrasi pertanahan: pendaftaran tanah pertama kali, perpanjangan/pembaruan hak, perubahan hak, peralihan hak, serta pemecahan/pemisahan bidang tanah.',
        scope:
          'Berlaku bagi pemegang KKKPR KPE Mantuil, PKKPR Otomatis (Pasal 181 PP 5/2021), maupun pelaku UMK (modal ≤ Rp5 M) yang melanjutkan pengurusan hak atas tanah di Kantah.',
      },
    ] as PtpServiceItem[],
    analysisMaps: [
      {
        id: 'penguasaan',
        stepNum: '01',
        title: 'Peta Penguasaan Tanah',
        plainTitle: 'Peta Penguasaan Tanah',
        plainSummary:
          'Memetakan sebaran status penguasaan dan pemilikan bidang agar tidak terjadi tumpang tindih.',
        subtitle: 'Status & Subjek Penguasaan Bidang',
        benefit:
          'Menggambarkan sebaran status penguasaan serta pemilikan tanah pada lokasi yang dimohon dan sekitarnya (termasuk bidang terdaftar Geo-KKP dan PTP sebelumnya) untuk mencegah tumpang tindih klaim.',
        usage:
          'Acuan awal verifikasi penguasaan fisik, perolehan tanah, dan pencegahan konflik bidang.',
      },
      {
        id: 'penggunaan',
        stepNum: '02',
        title: 'Peta Penggunaan dan Pemanfaatan Tanah',
        plainTitle: 'Peta Penggunaan & Pemanfaatan',
        plainSummary:
          'Menunjukkan kondisi tutupan dan fungsi lahan aktual di lapangan secara mutakhir.',
        subtitle: 'Kondisi Eksisting Tutupan & Fungsi Lahan',
        benefit:
          'Memetakan pemanfaatan lahan aktual di lapangan berdasarkan hasil peninjauan (permukiman, perdagangan, jasa, pertanian, badan air) secara terukur dan mutakhir.',
        usage:
          'Dasar evaluasi kondisi faktual lapangan terhadap rencana kegiatan pemohon.',
      },
      {
        id: 'kemampuan',
        stepNum: '03',
        title: 'Peta Kemampuan Tanah',
        plainTitle: 'Peta Kemampuan Tanah',
        plainSummary:
          'Menilai karakteristik fisik, drainase, dan daya dukung lahan rawa maupun tepian sungai.',
        subtitle: 'Karakteristik Fisik & Daya Dukung Lahan',
        benefit:
          'Menganalisis unsur fisik tanah (lereng, tekstur, drainase, kedalaman efektif, genangan, serta faktor pembatas gambut) guna menilai kelayakan fisik lahan di Kota Banjarmasin.',
        usage:
          'Pertimbangan mitigasi risiko pembangunan dan penetapan syarat rekayasa teknis.',
      },
      {
        id: 'kesesuaian',
        stepNum: '04',
        title: 'Peta Kesesuaian Penggunaan Tanah',
        plainTitle: 'Peta Kesesuaian Penggunaan Tanah',
        plainSummary:
          'Menilai kecocokan rencana kegiatan terhadap kemampuan fisik dan kondisi aktual tanah.',
        subtitle: 'Kesesuaian Rencana vs Kemampuan Tanah',
        benefit:
          'Menganalisis kesesuaian antara rencana penggunaan tanah yang dimohon dengan kondisi faktual dan kemampuan fisik tanah (dikelompokkan menjadi Sesuai, Cukup Sesuai dengan rekayasa teknis, atau Tidak Sesuai).',
        usage:
          'Dasar pertimbangan teknis kelayakan fisik tapak sebelum penyusunan analisis ketersediaan tanah.',
      },
      {
        id: 'ketersediaan',
        stepNum: '05',
        title: 'Peta Ketersediaan Tanah',
        plainTitle: 'Peta Ketersediaan Tanah',
        plainSummary:
          'Memadukan pola ruang RTRW/RDTR, status penguasaan, dan kemampuan tanah untuk hasil akhir PTP.',
        subtitle: 'Sinkronisasi RTRW/RDTR, Penguasaan & Kemampuan Tanah',
        benefit:
          'Memadukan arahan pola ruang RTRW (Perda 6/2021) dan RDTR Kota Banjarmasin (Perwali 77/2022 & 92/2023) bersama aspek penguasaan, kemampuan tanah, serta kebijakan khusus (LSD/LP2B/kawasan lindung).',
        usage:
          'Penentu utama ketersediaan lahan (Tersedia, Tersedia Bersyarat, atau Tidak Tersedia) yang menjadi dasar warna hasil Peta PTP.',
      },
    ] as AnalysisMapItem[],
  },

  wizard: {
    heading: 'Cek Kebutuhan PTP & Syarat Berkas',
    description:
      'Jawab pertanyaan singkat satu per satu untuk mengetahui perlu tidaknya PTP sekaligus mendapatkan checklist dokumen siap cetak.',
    categories: [
      {
        id: 'berusaha' as WizardCategoryId,
        label: 'Kegiatan Berusaha',
        hint: 'Usaha komersial, ruko, gudang, kantor, atau pengajuan NIB lewat OSS-RBA',
      },
      {
        id: 'nonberusaha' as WizardCategoryId,
        label: 'Kegiatan Nonberusaha',
        hint: 'Rumah tinggal pribadi, rumah ibadah, yayasan sosial, atau fasilitas umum',
      },
      {
        id: 'stranas' as WizardCategoryId,
        label: 'Proyek Strategis Nasional',
        hint: 'Proyek infrastruktur prioritas nasional atau kegiatan mendesak pemerintah',
      },
      {
        id: 'tanah-timbul' as WizardCategoryId,
        label: 'Penegasan Tanah Timbul',
        hint: 'Bidang tanah timbul alami atau sedimentasi di tepi sungai/perairan',
      },
      {
        id: 'administrasi' as WizardCategoryId,
        label: 'Pengurusan Hak / Sertipikat Tanah',
        hint: 'Pendaftaran pertama kali, perpanjangan, perubahan, peralihan, atau pemecahan bidang',
      },
    ],
    regions: [
      {
        id: 'perkotaan' as WizardRegionId,
        label: 'Kawasan Perkotaan Banjarmasin',
        hint: 'Wilayah kota di luar KPE Mantuil (PKKPR Penilaian · Perwali No. 92/2023)',
      },
      {
        id: 'mantuil' as WizardRegionId,
        label: 'KPE Mantuil',
        hint: 'Kawasan Pengembangan Ekonomi Mantuil (KKKPR Otomatis · Perwali No. 77/2022)',
      },
      {
        id: 'umk' as WizardRegionId,
        label: 'Pelaku UMK (Pernyataan Mandiri OSS)',
        hint: 'Modal usaha ≤ Rp5 miliar di luar tanah & bangunan (Mikro ≤ Rp1 M, Kecil > Rp1 M–Rp5 M)',
      },
    ],
    ossSevenRequirements: [
      {
        id: 'oss-1',
        label: 'Koordinat lokasi / file poligon SHP (.zip maks. 2 MB)',
        detail:
          'Berupa 1 hamparan utuh tidak terputus dengan 5 file lengkap (.shp, .shx, .dbf, .prj, .cpg).',
      },
      {
        id: 'oss-2',
        label: 'Kebutuhan luas lahan kegiatan pemanfaatan ruang',
        detail: 'Konsisten antara isian formulir OSS dan luas geometris poligon.',
      },
      {
        id: 'oss-3',
        label: 'Informasi penguasaan tanah',
        detail:
          'Status kepemilikan, perolehan, sewa, atau rencana pembebasan lahan.',
      },
      {
        id: 'oss-4',
        label: 'Informasi jenis usaha (kode KBLI 5 digit) & data usaha di OSS',
        detail:
          'Pastikan NIB, NPWP, KBLI, dan proposal kegiatan sesuai usaha aktual agar tidak perlu tutup berkas.',
      },
      {
        id: 'oss-5',
        label: 'Rencana jumlah lantai bangunan',
        detail: 'Disesuaikan dengan ketentuan intensitas bangunan di kawasan.',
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
          detail: 'Dapat diunduh pada Pusat Unduhan di bagian Poligon & Unduh.',
        },
        {
          id: 'nb-2',
          label:
            'Surat Tanggapan / Pengantar dari DPMPTSP Kota Banjarmasin (atau Ditjen Tata Ruang jika kewenangan pusat)',
          detail:
            'Berisi arahan resmi agar pemohon mengajukan PTP ke Kantor Pertanahan Kota Banjarmasin.',
        },
        {
          id: 'nb-3',
          label: 'Fotokopi KTP dan Fotokopi NPWP pemohon',
          detail:
            'Sertakan Akta Pendirian & Pengesahan jika atas nama yayasan/badan hukum, serta Surat Kuasa + KTP penerima kuasa bila dikuasakan.',
        },
        {
          id: 'nb-4',
          label:
            'Dokumen alas hak / penguasaan tanah (Sertipikat, Sporadik, SKT, atau perjanjian sewa/pinjam pakai)',
        },
        {
          id: 'nb-5',
          label:
            'File poligon SHP (.zip maks. 2 MB) atau sketsa/koordinat lokasi beserta rencana penggunaan tanah / denah bangunan',
          detail:
            'Poligon berupa 1 hamparan utuh; bisa dicek dulu di fitur Cek File Poligon halaman ini.',
        },
      ],
      stranas: [
        {
          id: 'sn-1',
          label:
            'Surat Permohonan PTP instansi pemrakarsa & Surat Tanggapan dari Ditjen Tata Ruang',
          detail:
            'Surat Tanggapan menyatakan persyaratan KKPR lengkap dan mengarahkan pengajuan PTP ke Kantah.',
        },
        {
          id: 'sn-2',
          label:
            'Fotokopi KTP pemohon, Fotokopi NPWP pemohon/instansi, & surat tugas / surat kuasa resmi',
        },
        {
          id: 'sn-3',
          label:
            'Data spasial poligon tapak proyek (.zip SHP 5 komponen, maks. 2 MB, 1 hamparan utuh)',
          detail:
            'Sertakan proyeksi (.prj) jelas; bila lintas kabupaten/kota diajukan ke masing-masing Kantah.',
        },
        {
          id: 'sn-4',
          label:
            'Dokumen perencanaan proyek / trase / penetapan lokasi & data penguasaan awal',
        },
        {
          id: 'sn-5',
          label:
            'Khusus proyek mendesak Instansi Pemerintah (SPS Rp0 PNBP Terhutang): lampirkan 2 surat tambahan',
          detail:
            '(1) Surat Permohonan Keringanan Biaya bagi Pihak Tertentu dan (2) Surat Pernyataan Kekurangan Pembayaran PNBP biaya layanan PTP.',
        },
      ],
      tanahTimbul: [
        {
          id: 'tt-1',
          label: 'Surat Permohonan PTP untuk Penegasan Tanah Timbul',
        },
        {
          id: 'tt-2',
          label: 'Fotokopi KTP dan Fotokopi NPWP pemohon',
          detail:
            'Tambahkan Akta Pendirian bila atas nama badan hukum, serta Surat Kuasa + KTP penerima kuasa jika dikuasakan.',
        },
        {
          id: 'tt-3',
          label:
            'Surat keterangan riwayat penguasaan fisik / sporadik diketahui Kelurahan',
          detail:
            'Menjelaskan kronologi terbentuknya tanah timbul dan penguasaan aktual (termasuk kestabilan lahan 5 tahun terakhir).',
        },
        {
          id: 'tt-4',
          label: 'Bukti alas hak bidang tanah yang berbatasan langsung (jika ada)',
        },
        {
          id: 'tt-5',
          label:
            'Sketsa lokasi, koordinat, file poligon SHP (.zip 5 komponen maks. 2 MB) & rencana penggunaan tanah',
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
          label: 'Fotokopi KTP dan Fotokopi NPWP pemohon',
          detail:
            'Tambahkan Akta Badan Hukum & NIB bila pelaku usaha, serta Surat Kuasa + KTP penerima kuasa jika dikuasakan.',
        },
        {
          id: 'adm-3',
          label:
            'Fotokopi Sertipikat / alas hak tanah (ditambah sketsa tapak kavling bila untuk pemecahan bidang)',
          detail:
            'Jika pemohon bukan pemilik tanah, sertakan surat pernyataan kesediaan pemilik tanah untuk melepaskan haknya.',
        },
        {
          id: 'adm-4',
          label:
            'Dokumen KKKPR / PKKPR Otomatis / Pernyataan Mandiri UMK + Surat Pengantar DPMPTSP atau OPD Tata Ruang',
          detail:
            'Khusus pemegang PKKPR Otomatis (Pasal 181 PP 5/2021) dan UMK: surat pengantar menyatakan usaha sesuai kriteria dan selaras RTR.',
        },
        {
          id: 'adm-5',
          label:
            'File poligon bidang tanah (.zip SHP maks. 2 MB) & keterangan rencana penggunaan/pemanfaatan tanah',
        },
      ],
    },
  },

  workflow: {
    heading: 'Alur Layanan & Kalkulator 10 Hari Kerja',
    description:
      'Klik tiap tahap (01 hingga 05) untuk melihat prosesnya dalam bahasa sederhana, lalu hitung perkiraan tanggal selesai setelah PNBP lunas.',
    modes: [
      { id: 'online', label: 'Alur Online (OSS-RBA)' },
      { id: 'loket', label: 'Alur Loket Kantah' },
    ] as const,
    onlineSubtitle: 'Terhubung otomatis: OSS-RBA → GISTARU-KKPR → KKP-Web → SIMPONI',
    loketSubtitle: 'Pendaftaran di Loket Kantah → KKP-Web → Pembayaran SIMPONI',
    onlineSteps: [
      {
        step: 1,
        code: '01',
        shortTitle: 'Daftar OSS',
        title: 'Ajukan Permohonan di OSS-RBA',
        actor: 'Pemohon · Sistem OSS-RBA',
        description:
          'Isi data KBLI, luas lahan, rencana bangunan, dan unggah file poligon SHP (.zip maks. 2 MB, 1 hamparan utuh).',
      },
      {
        step: 2,
        code: '02',
        shortTitle: 'Verifikasi',
        title: 'Verifikasi Berkas & Poligon',
        actor: 'Sistem GISTARU-KKPR',
        description:
          'Kelengkapan berkas dan validitas poligon diperiksa di GISTARU-KKPR lalu diteruskan otomatis ke KKP-Web Kantah.',
      },
      {
        step: 3,
        code: '03',
        shortTitle: 'Bayar PNBP',
        title: 'Terbit & Lunasi Kode Billing PNBP',
        actor: 'KKP-Web · SIMPONI',
        description:
          'Kode billing PNBP berlaku 7 hari. Jika lewat 7 hari (expired), Anda cukup mengajukan Request Kode Billing Baru di OSS-RBA.',
      },
      {
        step: 4,
        code: '04',
        shortTitle: 'Tinjau Lokasi',
        title: 'Peninjauan Lapangan & Analisis Peta',
        actor: 'Pemohon & Petugas P2',
        description:
          'Hitungan maks. 10 hari kerja dimulai sejak PNBP lunas. Hubungi Admin P2 untuk jadwal survei dan dampingi petugas di lokasi.',
      },
      {
        step: 5,
        code: '05',
        shortTitle: 'PTP Terbit',
        title: 'Terbit PTP Elektronik',
        actor: 'Tim Seksi P2 · OSS-RBA',
        description:
          'Risalah dan Peta PTP diunggah ke KKP-Web dan terkirim otomatis ke GISTARU-KKPR/OSS-RBA (salinan juga bisa diminta di loket).',
      },
    ] as WorkflowStepItem[],
    loketSteps: [
      {
        step: 1,
        code: '01',
        shortTitle: 'Daftar Loket',
        title: 'Serahkan Berkas di Loket Kantah',
        actor: 'Pemohon · Loket Pelayanan',
        description:
          'Untuk Nonberusaha, Proyek Strategis Nasional, Tanah Timbul, dan Pengurusan Hak (PTP.05), bawa berkas lengkap & file poligon SHP.',
      },
      {
        step: 2,
        code: '02',
        shortTitle: 'Cek Berkas',
        title: 'Pemeriksaan & Pendaftaran KKP-Web',
        actor: 'Petugas Loket & Seksi P2',
        description:
          'Petugas memeriksa kelengkapan berkas (termasuk NPWP & surat pengantar instansi bila diperlukan) lalu mendaftarkan ke KKP-Web.',
      },
      {
        step: 3,
        code: '03',
        shortTitle: 'Bayar PNBP',
        title: 'Pembayaran PNBP (SIMPONI)',
        actor: 'Pemohon · Bank / e-Banking',
        description:
          'Lunasi kode billing PNBP (masa berlaku 7 hari) melalui bank atau e-banking. Bila kedaluwarsa, hubungi loket untuk penerbitan ulang.',
      },
      {
        step: 4,
        code: '04',
        shortTitle: 'Tinjau Lokasi',
        title: 'Peninjauan Lapangan & Analisis Peta',
        actor: 'Pemohon & Petugas P2',
        description:
          'Hitungan maks. 10 hari kerja berjalan sejak PNBP lunas. Pastikan dapat dihubungi dan dampingi petugas menunjukkan batas tanah.',
      },
      {
        step: 5,
        code: '05',
        shortTitle: 'Ambil PTP',
        title: 'Pengambilan Dokumen PTP',
        actor: 'Loket Kantah Banjarmasin',
        description:
          'Dokumen Risalah dan Peta PTP yang telah ditandatangani Kepala Kantor Pertanahan dapat diambil melalui loket penyerahan.',
      },
    ] as WorkflowStepItem[],
    importantNotes: [
      {
        id: 'billing-7d',
        title: 'Kode billing berlaku 7 hari',
        text: 'Jika lewat 7 hari di OSS-RBA, status menjadi Kode Billing Expired — pemohon dapat mengajukan Request Kode Billing Baru di sistem (bukan batal selamanya).',
      },
      {
        id: 'sla-10d',
        title: 'Maks. 10 hari kerja sejak lunas',
        text: 'Waktu penyelesaian baru mulai dihitung setelah pembayaran PNBP terverifikasi lunas di sistem SIMPONI.',
      },
      {
        id: 'field-escort',
        title: 'Wajib koordinasi & dampingi petugas',
        text: 'Hubungi Admin P2 untuk jadwal tinjau lokasi. Jika pemohon tidak responsif setelah 2× pemberitahuan, berkas dapat ditutup (Tutup Berkas).',
      },
    ],
    calculator: {
      title: 'Kalkulator Estimasi 10 Hari Kerja',
      subtitle:
        'Masukkan tanggal bayar PNBP untuk melihat perkiraan tanggal selesai (otomatis melewati Sabtu & Minggu).',
      inputLabel: 'Tanggal Pelunasan PNBP',
      disclaimer:
        'Belum memperhitungkan hari libur nasional atau cuti bersama resmi.',
    },
  },

  polygon: {
    heading: 'Poligon SHP, Pusat Unduhan & Arti Warna',
    description:
      'Pelajari cara membuat file poligon sesuai standar, uji file SHP langsung di browser, atau unduh formulir resmi Seksi P2.',
    parcelRule:
      'Ketentuan bidang: 1 permohonan wajib berupa 1 hamparan poligon tertutup (tidak terpisah/terputus) dan berada dalam wilayah administrasi Kota Banjarmasin.',
    tabs: [
      { id: 'panduan', label: 'Panduan Buat Poligon' },
      { id: 'cek', label: 'Cek File Poligon SHP' },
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
        'Langkah demi langkah membuat dan mengekspor file poligon sesuai standar Kantah Kota Banjarmasin.',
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
        'Maks. 2 MB · 1 hamparan utuh · ZIP SHP wajib memuat .shp, .shx, .dbf, .prj, dan .cpg',
      sampleButtonLabel: 'Coba Contoh Poligon',
      resetButtonLabel: 'Cek File Lain',
    },
    downloadsHeading: 'Pusat Unduhan Formulir Resmi',
    downloads: [
      {
        id: 'surat-permohonan-ptp',
        title: 'Surat Permohonan PTP',
        plainSummary: 'Formulir pengajuan PTP melalui Loket Kantor Pertanahan.',
        reference: 'Formulir Resmi Kantah Banjarmasin',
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
        reference: 'Lampiran 20 · Juknis PTP\u00A02025',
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
    heading: 'Arti Simbologi Baku Peta Hasil PTP',
    items: [
      {
        id: 'sesuai',
        colorName: 'Hijau',
        status: 'Sesuai',
        hex: '#15803D',
        pillBg: '#DCFCE7',
        pillBorder: '#86EFAC',
        pillText: '#166534',
        shortMeaning:
          'Selaras dengan tata ruang (RTRW/RDTR) & aspek pertanahan; kegiatan dapat dilanjutkan.',
      },
      {
        id: 'sesuai-bersyarat',
        colorName: 'Jingga',
        status: 'Sesuai Bersyarat',
        hex: '#D97706',
        pillBg: '#FEF3C7',
        pillBorder: '#FCD34D',
        pillText: '#92400E',
        shortMeaning:
          'Dapat disetujui dengan pemenuhan syarat teknis (sempadan, LSD/LP2B, kerja sama/sewa, atau ketentuan khusus).',
      },
      {
        id: 'tidak-sesuai',
        colorName: 'Merah',
        status: 'Tidak Sesuai',
        hex: '#DC2626',
        pillBg: '#FEE2E2',
        pillBorder: '#FCA5A5',
        pillText: '#991B1B',
        shortMeaning:
          'Tidak sesuai pola ruang, masuk perairan/kawasan lindung, atau bertampalan dengan hak/KKPR pihak lain.',
      },
    ] as SimbologiItem[],
  },

  faq: {
    heading: 'Pertanyaan yang Sering Diajukan',
    description:
      'Klik pertanyaan untuk membuka penjelasan singkat mengenai ketentuan layanan PTP di Kantor Pertanahan Kota Banjarmasin.',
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
          'Pemohon wajib menghubungi Admin Seksi P2 untuk penjadwalan dan mendampingi petugas saat peninjauan lapangan guna menunjukkan batas bidang tanah. Sesuai Pasal 8 PMK No. 180/PMK.02/2021, biaya transportasi, akomodasi, dan konsumsi petugas lapangan menjadi tanggung jawab pemohon di luar tarif PNBP pemeriksaan tanah. Jika pemohon tidak responsif setelah 2× pemberitahuan, berkas dapat dilakukan Tutup Berkas.',
      },
      {
        id: 'faq-3',
        tag: 'Tanpa Tinjau Lapangan',
        question:
          'Dalam kondisi apa permohonan PTP bebas dari peninjauan lapangan?',
        answer:
          'Terdapat 3 kondisi di mana peninjauan lapangan dapat ditiadakan sesuai Juknis PTP 2025: (1) lokasi berada pada wilayah yang sudah berstatus Kota/Kabupaten Lengkap, (2) luas bidang tanah yang dimohon ≤ 100 m², atau (3) tersedia citra satelit resolusi tinggi/foto udara tegak berusia paling lama 1 tahun.',
      },
      {
        id: 'faq-4',
        tag: 'Kewajiban Pasca-Terbit',
        question:
          'Apa kewajiban pemegang PKKPR Kegiatan Berusaha setelah dokumen terbit?',
        answer:
          'Pemegang PKKPR Kegiatan Berusaha wajib melaporkan kemajuan perolehan tanah secara berkala setiap 3 bulan (triwulanan) kepada Kantor Pertanahan Kota Banjarmasin sesuai Juknis PTP 2025, serta mendaftarkan tanah yang telah diperoleh paling lama 1 tahun sejak berakhirnya masa berlaku KKPR.',
      },
      {
        id: 'faq-5',
        tag: 'Koreksi Berkas · Lampiran 20',
        question:
          'Bagaimana solusi jika terjadi kesalahan input poligon atau kode KBLI?',
        answer:
          'Jika terjadi kesalahan mendasar pada kode KBLI atau lokasi tidak sesuai, ajukan Tutup Berkas agar permohonan bisa diulang secara benar. Jika batas/luas poligon perlu disesuaikan saat peninjauan lapangan, ajukan Surat Permohonan Perubahan Data Poligon (Lampiran 20, file .docx tersedia di Pusat Unduhan). Apabila perubahan menambah luas bidang, akan terbit SPS kurang bayar PNBP melalui GISTARU-KKPR; sebaliknya jika lokasi poligon di OSS meleset sama sekali dan tidak diajukan perubahan, hasil PTP akan diterbitkan "Tidak Sesuai".',
      },
      {
        id: 'faq-6',
        tag: 'Wilayah Perairan',
        question:
          'Bagaimana hasil analisis jika poligon masuk ke area wilayah perairan atau sungai?',
        answer:
          'Bidang atau bagian poligon yang berada di atas wilayah perairan (badan sungai, saluran, perairan pedalaman, atau zona perairan) akan menghasilkan analisis berwarna Merah (Tidak Sesuai). Pastikan poligon digambar akurat mengikuti daratan bidang tanah yang dimohon.',
      },
      {
        id: 'faq-7',
        tag: 'Instansi Pemerintah / PEMDA',
        question:
          'Apakah tersedia percepatan untuk proyek mendesak Instansi Pemerintah atau PEMDA?',
        answer:
          'Ya. Sesuai Juknis PTP 2025, tersedia fitur Surat Perintah Setor (SPS) Rp0 dengan status PNBP Terhutang/Kurang Bayar bagi percepatan proyek mendesak Instansi Pemerintah/PEMDA dengan melampirkan Surat Permohonan Keringanan Biaya bagi Pihak Tertentu dan Surat Pernyataan Kekurangan Pembayaran PNBP.',
      },
    ] as FaqItem[],
  },

  contact: {
    heading: 'Konsultasi Admin P2 & Lokasi Kantor',
    description:
      'Pilih topik kendala untuk mengirim pesan terstruktur ke WhatsApp Admin Seksi P2 atau lihat peta lokasi Kantor Pertanahan Kota Banjarmasin.',
    whatsappForm: {
      title: 'Kirim Pesan ke WhatsApp Admin P2',
      subtitle:
        'Pilih topik kendala di bawah agar format pesan tersusun rapi dan cepat ditindaklanjuti petugas.',
      topics: [
        {
          id: 'poligon',
          label: 'Pembuatan Poligon',
          shortHint: 'SHP, koordinat, ZIP 5 file',
          tone: 'teal',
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
    'Juknis PTP Nomor 6/JUKNIS-500.NP.01.01/I/2025 (2 Januari\u00A02025)',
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
          : 'Pelaku UMK (modal ≤ Rp5 M di luar tanah & bangunan) tidak memerlukan PTP.',
        explanation:
          'Pemegang KKKPR Kawasan Pengembangan Ekonomi (KPE) Mantuil, PKKPR Otomatis, maupun Pernyataan Mandiri UMK TIDAK memerlukan Pertimbangan Teknis Pertanahan (PTP) selama tidak melanjutkan ke pendaftaran, peralihan, perubahan, atau pemecahan hak tanah di Kantor Pertanahan.',
        channelNote:
          'Lanjutkan perizinan langsung melalui portal OSS-RBA sesuai dokumen yang terbit.',
        legalBasis: isMantuil
          ? 'Perwali Banjarmasin No. 77/2022 (RDTR KPE Mantuil) & Juknis PTP No. 6/JUKNIS-500.NP.01.01/I/2025'
          : 'PP No. 7/2021, Permen ATR/BPN No. 13/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/I/2025',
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
              'Jika nanti ingin mengurus sertipikat, peralihan, perubahan, atau pemecahan hak di Kantah, barulah mengajukan PTP.05.',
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
          'Meskipun KKKPR KPE Mantuil atau Pernyataan Mandiri UMK (modal ≤ Rp5 M) tidak memerlukan PTP di OSS, lanjutan pengurusan sertipikat, perpanjangan, perubahan, peralihan, atau pemecahan bidang tanah di Kantah tetap memerlukan PTP.05.',
        channelNote:
          'Ajukan melalui Loket Kantor Pertanahan Kota Banjarmasin dengan membawa berkas berikut.',
        legalBasis:
          'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/I/2025',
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
        'Permohonan kegiatan non-komersial (rumah tinggal, rumah ibadah, yayasan sosial, atau fasilitas umum) memerlukan PTP untuk PKKPR Nonberusaha (PTP.02). Pastikan sudah mengantongi Surat Tanggapan dari DPMPTSP/OPD terlebih dahulu.',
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
        'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/I/2025',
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
        'Diperlukan kajian teknis pertanahan untuk menegaskan status penguasaan, riwayat terbentuknya tanah timbul, stabilitas 5 tahun terakhir, serta kesesuaiannya terhadap tata ruang dan sempadan perairan.',
      channelNote:
        'Diajukan melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin.',
      legalBasis:
        'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/I/2025',
      checklistTitle: 'Checklist Persyaratan (PTP.04 — Tanah Timbul)',
      checklistSubtitle:
        'Siapkan berkas identitas, riwayat penguasaan fisik, dan data lokasi berikut:',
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
      'Pertimbangan Teknis Pertanahan jenis PTP.05 digunakan untuk pendaftaran tanah pertama kali, perpanjangan/pembaruan hak, perubahan hak, peralihan hak, maupun pemecahan bidang tanah di Kantah.',
    channelNote:
      'Diajukan melalui Loket Pelayanan Kantor Pertanahan Kota Banjarmasin.',
    legalBasis:
      'Permen ATR/BPN No. 12/2021 & Juknis PTP No. 6/JUKNIS-500.NP.01.01/I/2025',
    checklistTitle: 'Checklist Persyaratan (PTP.05 — Pengurusan Hak & P4T)',
    checklistSubtitle: 'Lengkapi seluruh berkas di bawah sebelum menuju loket:',
    documents: siteConfig.wizard.loketBaseDocuments.administrasi,
  };
}
