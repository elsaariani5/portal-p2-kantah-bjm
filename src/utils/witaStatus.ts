import { siteConfig } from '../data/siteConfig';

export interface WitaServiceStatus {
  isOpen: boolean;
  label: string;
  timeText: string;
  dayName: string;
  hoursLabel: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const ID_DAY_NAMES: Record<number, string> = {
  0: 'Minggu',
  1: 'Senin',
  2: 'Selasa',
  3: 'Rabu',
  4: 'Kamis',
  5: 'Jumat',
  6: 'Sabtu',
};

export function getWitaServiceStatus(now: Date = new Date()): WitaServiceStatus {
  const { timeZone, openHour, closeHour, fullLabel } =
    siteConfig.institution.serviceHours;

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayShort = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const dayIndex = WEEKDAY_MAP[weekdayShort] ?? 1;
  const hour = Number(hourStr) % 24;
  const minute = Number(minuteStr);

  const isWeekday = dayIndex >= 1 && dayIndex <= 5;
  const isWithinHours = hour >= openHour && hour < closeHour;
  const isOpen = isWeekday && isWithinHours;

  const paddedHour = String(hour).padStart(2, '0');
  const paddedMin = String(minute).padStart(2, '0');

  return {
    isOpen,
    label: isOpen ? 'Loket Sedang Buka' : 'Loket Tutup (Di Luar Jam Layanan)',
    timeText: `${paddedHour}.${paddedMin} WITA`,
    dayName: ID_DAY_NAMES[dayIndex] ?? 'Senin',
    hoursLabel: fullLabel,
  };
}

export interface WorkingDaysEstimate {
  startDateFormatted: string;
  endDateFormatted: string;
  calendarDays: number;
  weekendDaysSkipped: number;
}

const ID_DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function getTodayInputValue(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateWorkingDaysEstimate(
  dateIso: string,
  workingDaysToAdd = 10,
): WorkingDaysEstimate | null {
  if (!dateIso || !/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) return null;
  const [year, month, day] = dateIso.split('-').map(Number);
  const start = new Date(year, month - 1, day);
  if (Number.isNaN(start.getTime())) return null;

  const cursor = new Date(start.getTime());
  let added = 0;
  let calendarDays = 0;
  let weekendDaysSkipped = 0;

  while (added < workingDaysToAdd) {
    cursor.setDate(cursor.getDate() + 1);
    calendarDays += 1;
    const dow = cursor.getDay();
    if (dow === 0 || dow === 6) {
      weekendDaysSkipped += 1;
    } else {
      added += 1;
    }
  }

  return {
    startDateFormatted: ID_DATE_FORMATTER.format(start),
    endDateFormatted: ID_DATE_FORMATTER.format(cursor),
    calendarDays,
    weekendDaysSkipped,
  };
}

function buildOfficialTemplateHtml(templateKey: 'lampiran20' | 'lampiran22'): string {
  const office = siteConfig.institution.office;
  const address = siteConfig.institution.address;

  const sharedStyles = `
    <style>
      @page { size: A4; margin: 18mm 20mm; }
      body { font-family: "Times New Roman", Times, serif; font-size: 11.5pt; line-height: 1.5; color: #111; margin: 0; padding: 24px; }
      .header { text-align: center; border-bottom: 2px solid #0B3563; padding-bottom: 10px; margin-bottom: 18px; }
      .header h1 { font-size: 13pt; margin: 0; text-transform: uppercase; letter-spacing: 0.4px; }
      .header p { margin: 4px 0 0; font-size: 10pt; color: #333; }
      .ref { text-align: right; font-size: 9.5pt; color: #444; margin-bottom: 12px; }
      table { width: 100%; border-collapse: collapse; margin: 12px 0; }
      table.form td { padding: 4px 6px; vertical-align: top; }
      table.grid th, table.grid td { border: 1px solid #333; padding: 6px 8px; font-size: 10pt; text-align: left; }
      table.grid th { background: #f1f5f9; }
      .sig { margin-top: 32px; width: 45%; margin-left: auto; text-align: center; }
      .sig-space { height: 64px; }
      .note { font-size: 9.5pt; color: #444; margin-top: 20px; border-top: 1px dashed #999; padding-top: 8px; }
    </style>
  `;

  if (templateKey === 'lampiran20') {
    return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<title>Lampiran 20 — Surat Permohonan Perubahan Data Poligon</title>
${sharedStyles}
</head>
<body>
  <div class="ref">Lampiran 20 — Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025</div>
  <div class="header">
    <h1>Surat Permohonan Perubahan Data Poligon</h1>
    <p>Kepada Yth. Kepala ${office} · ${address}</p>
  </div>
  <p>Dengan hormat,</p>
  <p>Saya yang bertanda tangan di bawah ini:</p>
  <table class="form">
    <tr><td style="width:32%">Nama Pemohon / Kuasa</td><td style="width:3%">:</td><td>...........................................................................</td></tr>
    <tr><td>NIK / Identitas</td><td>:</td><td>...........................................................................</td></tr>
    <tr><td>Nama Badan Usaha (jika ada)</td><td>:</td><td>...........................................................................</td></tr>
    <tr><td>Nomor Berkas / ID OSS-RBA</td><td>:</td><td>...........................................................................</td></tr>
    <tr><td>Alamat / Nomor WhatsApp</td><td>:</td><td>...........................................................................</td></tr>
  </table>
  <p>Dengan ini mengajukan permohonan <strong>Perubahan Data Poligon</strong> atas permohonan Pertimbangan Teknis Pertanahan (PTP) yang sedang berjalan pada:</p>
  <table class="form">
    <tr><td style="width:32%">Lokasi (Kelurahan / Kecamatan)</td><td style="width:3%">:</td><td>.................................................. / Kota Banjarmasin</td></tr>
    <tr><td>Luas Poligon Semula</td><td>:</td><td>........................ m²</td></tr>
    <tr><td>Luas Poligon Perubahan</td><td>:</td><td>........................ m²</td></tr>
    <tr><td>Alasan Perubahan Data Poligon</td><td>:</td><td>...........................................................................<br/>...........................................................................</td></tr>
  </table>
  <p>Sebagai kelengkapan, bersama ini saya lampirkan file poligon SHP terbaru (format <code>.zip</code> lengkap 5 komponen: <code>.shp, .shx, .dbf, .prj, .cpg</code>, ukuran maksimal 2 MB) dan bukti pendukung lokasi bidang tanah.</p>
  <p>Demikian surat permohonan ini saya buat dengan sebenar-benarnya untuk dapat diproses sesuai ketentuan peraturan perundang-undangan yang berlaku.</p>
  <div class="sig">
    <div>Banjarmasin, .......................... 20......</div>
    <div>Pemohon,</div>
    <div class="sig-space"></div>
    <div><em>(Meterai Rp10.000 & Tanda Tangan)</em></div>
    <div><strong>(..................................................)</strong></div>
  </div>
  <div class="note">Format acuan Portal Informasi Layanan Seksi Penataan dan Pemberdayaan — ${office}.</div>
</body>
</html>`;
  }

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<title>Lampiran 22 — Formulir Laporan Triwulanan Kemajuan Perolehan Tanah</title>
${sharedStyles}
</head>
<body>
  <div class="ref">Lampiran 22 — Juknis PTP No. 6/JUKNIS-500.NP.01.01/1/2025</div>
  <div class="header">
    <h1>Laporan Triwulanan Kemajuan Perolehan Tanah</h1>
    <p>Pemegang PKKPR Kegiatan Berusaha — Disampaikan kepada Kepala ${office}</p>
  </div>
  <table class="form">
    <tr><td style="width:34%">Periode Laporan Triwulan</td><td style="width:3%">:</td><td>Triwulan I / II / III / IV Tahun 20......</td></tr>
    <tr><td>Nama Pemegang PKKPR / Perusahaan</td><td>:</td><td>...........................................................................</td></tr>
    <tr><td>Nomor NIB & Kode KBLI</td><td>:</td><td>...........................................................................</td></tr>
    <tr><td>Nomor & Tanggal PKKPR / PTP</td><td>:</td><td>...........................................................................</td></tr>
    <tr><td>Lokasi Kegiatan (Kelurahan/Kec.)</td><td>:</td><td>.................................................. / Kota Banjarmasin</td></tr>
    <tr><td>Total Luas Disetujui dalam PKKPR</td><td>:</td><td>........................ m²</td></tr>
  </table>
  <table class="grid">
    <thead>
      <tr>
        <th style="width:6%">No</th>
        <th style="width:24%">Uraian Bidang / Alas Hak</th>
        <th style="width:16%">Luas Diperoleh (m²)</th>
        <th style="width:18%">Cara Perolehan (Jual Beli / Sewa / Ganti Rugi)</th>
        <th style="width:16%">Tanggal Perolehan</th>
        <th style="width:20%">Keterangan / Kendala</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
      <tr><td>2</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
      <tr><td>3</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
      <tr><td colspan="2"><strong>Total Kumulatif Perolehan Tanah</strong></td><td><strong>.......... m²</strong></td><td colspan="3">Persentase terhadap luas PKKPR: .......... %</td></tr>
    </tbody>
  </table>
  <p>Kami menyatakan bahwa data kemajuan perolehan tanah di atas adalah benar dan dilengkapi dengan salinan bukti perolehan tanah serta peta bidang/poligon progres terkini.</p>
  <div class="sig">
    <div>Banjarmasin, .......................... 20......</div>
    <div>Penanggung Jawab / Pimpinan,</div>
    <div class="sig-space"></div>
    <div><strong>(..................................................)</strong></div>
    <div>Jabatan & Stempel Perusahaan</div>
  </div>
  <div class="note">Wajib disampaikan setiap 3 (tiga) bulan oleh pemegang PKKPR Kegiatan Berusaha kepada ${office} (${address}).</div>
</body>
</html>`;
}

export function printOfficialTemplate(templateKey: 'lampiran20' | 'lampiran22'): void {
  const html = buildOfficialTemplateHtml(templateKey);
  const printWin = window.open('', '_blank', 'width=860,height=980');
  if (!printWin) {
    downloadOfficialTemplateDoc(templateKey);
    return;
  }
  printWin.document.open();
  printWin.document.write(html);
  printWin.document.close();
  printWin.focus();
  window.setTimeout(() => {
    printWin.print();
  }, 250);
}

export function downloadOfficialTemplateDoc(templateKey: 'lampiran20' | 'lampiran22'): void {
  const html = buildOfficialTemplateHtml(templateKey);
  const filename =
    templateKey === 'lampiran20'
      ? 'Lampiran-20-Permohonan-Perubahan-Data-Poligon-Kantah-BJM.doc'
      : 'Lampiran-22-Laporan-Triwulanan-Perolehan-Tanah-Kantah-BJM.doc';
  const blob = new Blob(['\ufeff', html], {
    type: 'application/msword;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
