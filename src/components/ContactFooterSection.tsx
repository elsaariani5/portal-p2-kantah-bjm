import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Globe,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Scale,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getWitaServiceStatus, type WitaServiceStatus } from '../utils/witaStatus';

export function ContactFooterSection() {
  const [topic, setTopic] = useState<string>(
    siteConfig.contact.whatsappForm.topics[0],
  );
  const [senderName, setSenderName] = useState('');
  const [locationText, setLocationText] = useState('');
  const [extraNote, setExtraNote] = useState('');
  const [witaStatus, setWitaStatus] = useState<WitaServiceStatus>(() =>
    getWitaServiceStatus(),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWitaStatus(getWitaServiceStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmitWa = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [
      'Halo Admin Seksi Penataan dan Pemberdayaan (P2) Kantah Kota Banjarmasin,',
      '',
      `Topik Kendala : ${topic}`,
      `Nama Pemohon  : ${senderName.trim() || '-'}`,
      `Lokasi Bidang : ${locationText.trim() || '-'}`,
      ...(extraNote.trim() ? [`Keterangan    : ${extraNote.trim()}`] : []),
      '',
      'Mohon informasi dan arahannya. Terima kasih.',
    ];
    const encoded = encodeURIComponent(lines.join('\n'));
    const url = `${siteConfig.links.waAdminP2}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section
        id="kontak"
        className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-20"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.contact.heading}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base text-[#475569]">
            {siteConfig.contact.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Structured WhatsApp Form + 4 Office Polygon Docs */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <form
              onSubmit={handleSubmitWa}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-ambient sm:p-7"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B3563] text-[#F5B800]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {siteConfig.contact.whatsappForm.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#475569]">
                    {siteConfig.contact.whatsappForm.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-[#0F172A]">
                  Pilih Topik Kendala
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {siteConfig.contact.whatsappForm.topics.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTopic(item)}
                        className={`min-h-[44px] rounded-xl border px-3.5 text-left text-sm font-semibold transition-colors ${
                          active
                            ? 'border-[#0B3563] bg-[#EDF3FA] text-[#0B3563]'
                            : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="wa-name"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Nama Pemohon
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    required
                    placeholder="Contoh: Ahmad Rifani"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="wa-location"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Kelurahan / Lokasi Bidang
                  </label>
                  <input
                    id="wa-location"
                    type="text"
                    required
                    placeholder="Contoh: Kel. Pemurus Luar"
                    value={locationText}
                    onChange={(e) => setLocationText(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-3.5">
                <label
                  htmlFor="wa-note"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Catatan Singkat / Nomor Berkas (Opsional)
                </label>
                <input
                  id="wa-note"
                  type="text"
                  placeholder="Contoh: Kendala unggah ZIP SHP atau nomor berkas OSS"
                  value={extraNote}
                  onChange={(e) => setExtraNote(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-bold text-white transition-colors hover:bg-[#072445] active:scale-[0.98]"
              >
                <MessageCircle className="h-4.5 w-4.5 text-[#F5B800]" aria-hidden="true" />
                <span>
                  {siteConfig.contact.whatsappForm.buttonLabel} (
                  <span className="tabular-nums">
                    {siteConfig.links.waAdminP2Display}
                  </span>
                  )
                </span>
              </button>
            </form>

            {/* 4 Required Documents for Office Polygon Assistance */}
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FEF8E6] p-5 sm:p-6">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                {siteConfig.contact.officePolygonDocs.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#475569]">
                {siteConfig.contact.officePolygonDocs.subtitle}
              </p>
              <ul className="mt-3.5 space-y-2.5 text-sm font-medium text-[#1E293B]">
                {siteConfig.contact.officePolygonDocs.items.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0B3563]"
                      aria-hidden="true"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Real-time WITA Status + Google Maps Embed */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-ambient sm:p-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Lokasi & Jam Pelayanan Loket
                </h3>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${
                    witaStatus.isOpen
                      ? 'bg-[#DCFCE7] text-[#166534]'
                      : 'bg-[#FEF3C7] text-[#92400E]'
                  }`}
                >
                  <span className="relative flex h-2 w-2">
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                        witaStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                    />
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${
                        witaStatus.isOpen ? 'bg-emerald-600' : 'bg-amber-600'
                      }`}
                    />
                  </span>
                  {witaStatus.isOpen ? 'Buka Sekarang' : 'Tutup Sekarang'}
                </span>
              </div>

              <div className="mt-4 space-y-2.5 text-sm text-[#334155]">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0B3563]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.institution.address}</span>
                </p>
                <p className="tabular-nums pl-7 text-xs font-medium text-[#475569]">
                  Jam Layanan: {siteConfig.institution.serviceHours.fullLabel} ·
                  Waktu saat ini: {witaStatus.dayName}, {witaStatus.timeText}
                </p>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl bg-[#E2E8F0]">
                <iframe
                  title="Peta Lokasi Kantor Pertanahan Kota Banjarmasin"
                  src={siteConfig.links.googleMapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[310px] w-full border-0 sm:h-[340px]"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={siteConfig.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#072445]"
              >
                <MapPin className="h-4 w-4 text-[#F5B800]" aria-hidden="true" />
                <span>Buka Petunjuk Arah Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Official Footer */}
      <footer className="no-print mt-20 bg-[#072445] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Brand & Survey CTA */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#F5B800]">
                  <Landmark className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-base font-extrabold text-white">
                    {siteConfig.institution.office}
                  </p>
                  <p className="text-xs font-medium text-[#C7D9EE]">
                    {siteConfig.institution.section}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#DCE8F7]">
                {siteConfig.institution.address}
              </p>
              <p className="mt-2 font-display text-sm font-bold text-[#F5B800]">
                &ldquo;{siteConfig.institution.motto}&rdquo;
              </p>

              <a
                href={siteConfig.links.surveiKepuasan}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-5 text-sm font-bold text-[#072445] transition-colors hover:bg-[#FFCA2C]"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>Isi Survei Kepuasan Layanan</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Official Contact Channels & Social Media */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-[#F5B800]">
                Kanal Resmi & Pengaduan
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#DCE8F7]">
                <li>
                  <a
                    href={siteConfig.links.waAdminP2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2.5 hover:text-white hover:underline"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Admin Seksi P2: {siteConfig.links.waAdminP2Display}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.waPengaduan}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2.5 hover:text-white hover:underline"
                  >
                    <PhoneCall
                      className="h-4 w-4 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Hotline Pengaduan Kantah: {siteConfig.links.waPengaduanDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.links.email}`}
                    className="inline-flex min-h-[36px] items-center gap-2.5 hover:text-white hover:underline"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.links.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.websiteInduk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2.5 hover:text-white hover:underline"
                  >
                    <Globe
                      className="h-4 w-4 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span>kot-banjarmasin.atrbpn.go.id</span>
                  </a>
                </li>
              </ul>

              <div className="mt-5">
                <p className="text-xs font-semibold text-[#C7D9EE]">
                  Media Sosial Resmi:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {siteConfig.socials.map((soc) => (
                    <a
                      key={soc.platform}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center rounded-lg border border-white/15 bg-white/8 px-3 text-xs font-medium text-[#E2EEF9] transition-colors hover:bg-white/16 hover:text-white"
                    >
                      {soc.platform}: {soc.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Legal Basis */}
            <div className="lg:col-span-4">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-[#F5B800]">
                <Scale className="h-4 w-4" aria-hidden="true" />
                <span>Dasar Hukum Terbaru</span>
              </h3>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#DCE8F7]">
                {siteConfig.regulations.map((reg) => (
                  <li key={reg} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5B800]"
                    />
                    <span>{reg}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/12 pt-6 text-xs text-[#B6CDE8] sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.institution.office} —{' '}
              {siteConfig.institution.section}.
            </p>
            <p>{siteConfig.institution.ministry}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
