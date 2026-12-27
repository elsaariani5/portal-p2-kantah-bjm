import { useEffect, useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  ExternalLink,
  Globe,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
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
  const [docsOpen, setDocsOpen] = useState(false);
  const [witaStatus, setWitaStatus] = useState<WitaServiceStatus>(() =>
    getWitaServiceStatus(),
  );

  const docsPanelId = useId();
  const reduceMotion = useReducedMotion() ?? false;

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
        className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-24"
      >
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.contact.heading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569] sm:text-base">
            {siteConfig.contact.description}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Structured WhatsApp Form + Collapsible 4 Office Polygon Docs */}
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white lg:col-span-6">
            <form onSubmit={handleSubmitWa} className="p-5 sm:p-6">
              <div className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3563]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {siteConfig.contact.whatsappForm.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    {siteConfig.contact.whatsappForm.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold text-[#334155]">
                  Topik Kendala
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {siteConfig.contact.whatsappForm.topics.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTopic(item)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-semibold leading-snug transition-colors sm:text-sm ${
                          active
                            ? 'border-[#0B3563] bg-[#F8FAFC] text-[#0B3563]'
                            : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#94A3B8]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="wa-name"
                    className="block text-xs font-semibold text-[#334155]"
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
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="wa-location"
                    className="block text-xs font-semibold text-[#334155]"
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
                    className="mt-1 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="wa-note"
                  className="block text-xs font-semibold text-[#334155]"
                >
                  Catatan Singkat / Nomor Berkas (Opsional)
                </label>
                <input
                  id="wa-note"
                  type="text"
                  placeholder="Contoh: Kendala unggah ZIP SHP atau nomor berkas OSS"
                  value={extraNote}
                  onChange={(e) => setExtraNote(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#072445] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {siteConfig.contact.whatsappForm.buttonLabel} (
                  <span className="tabular-nums">
                    {siteConfig.links.waAdminP2Display}
                  </span>
                  )
                </span>
              </button>
            </form>

            {/* Collapsible 4 Office Polygon Assistance Docs */}
            <div className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
              <button
                type="button"
                aria-expanded={docsOpen}
                aria-controls={docsPanelId}
                onClick={() => setDocsOpen((prev) => !prev)}
                className="flex min-h-[48px] w-full items-center justify-between gap-3 px-5 py-3 text-left text-sm font-semibold text-[#0B3563] transition-colors hover:bg-[#F1F5F9] sm:px-6"
              >
                <span>{siteConfig.contact.officePolygonDocs.toggleLabel}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    docsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {docsOpen && (
                  <motion.div
                    id={docsPanelId}
                    initial={
                      reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { height: 'auto', opacity: 1 }
                    }
                    exit={
                      reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#E2E8F0] px-5 py-4 sm:px-6">
                      <p className="text-xs text-[#475569]">
                        {siteConfig.contact.officePolygonDocs.subtitle}
                      </p>
                      <ul className="mt-2.5 space-y-2 text-xs font-medium text-[#1E293B]">
                        {siteConfig.contact.officePolygonDocs.items.map(
                          (doc) => (
                            <li key={doc} className="flex items-start gap-2">
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3563]"
                                aria-hidden="true"
                              />
                              <span>{doc}</span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Location + WITA Status + Google Maps Embed */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  Lokasi & Jam Loket
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    witaStatus.isOpen
                      ? 'bg-[#DCFCE7] text-[#166534]'
                      : 'bg-[#F1F5F9] text-[#475569]'
                  }`}
                >
                  <span className="relative flex h-2 w-2">
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                        witaStatus.isOpen ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    />
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${
                        witaStatus.isOpen ? 'bg-emerald-600' : 'bg-slate-500'
                      }`}
                    />
                  </span>
                  {witaStatus.isOpen ? 'Buka Sekarang' : 'Di Luar Jam Loket'}
                </span>
              </div>

              <p className="mt-3 flex items-start gap-2 text-sm text-[#334155]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3563]"
                  aria-hidden="true"
                />
                <span>{siteConfig.institution.address}</span>
              </p>
              <p className="tabular-nums mt-1 pl-6 text-xs text-[#64748B]">
                {siteConfig.institution.serviceHours.fullLabel} · Sekarang:{' '}
                {witaStatus.dayName}, {witaStatus.timeText}
              </p>

              <div className="mt-4 overflow-hidden rounded-xl bg-[#E2E8F0]">
                <iframe
                  title="Peta Lokasi Kantor Pertanahan Kota Banjarmasin"
                  src={siteConfig.links.googleMapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[280px] w-full border-0 sm:h-[300px]"
                />
              </div>
            </div>

            <a
              href={siteConfig.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-[#F8FAFC]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Buka Petunjuk Arah di Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Clean, Scannable Official Footer */}
      <footer className="no-print mt-20 bg-[#072445] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Column 1: Identity & Survey CTA (Gold Accent #2) */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <Landmark
                  className="h-5 w-5 shrink-0 text-[#93C5FD]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-sm font-extrabold text-white">
                    {siteConfig.institution.office}
                  </p>
                  <p className="text-xs text-[#C7D9EE]">
                    {siteConfig.institution.section}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#C7D9EE]">
                {siteConfig.institution.address}
              </p>
              <p className="mt-2 text-xs font-semibold text-white">
                &ldquo;{siteConfig.institution.motto}&rdquo;
              </p>

              <a
                href={siteConfig.links.surveiKepuasan}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-4 text-sm font-bold text-[#072445] transition-colors hover:bg-[#FFCA2C]"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>Isi Survei Kepuasan</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Column 2: Contacts & Social Links */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                Kontak & Media Sosial
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#DCE8F7]">
                <li>
                  <a
                    href={siteConfig.links.waAdminP2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 shrink-0 text-[#93C5FD]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Admin P2: {siteConfig.links.waAdminP2Display}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.waPengaduan}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[32px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <PhoneCall
                      className="h-3.5 w-3.5 shrink-0 text-[#93C5FD]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Hotline Pengaduan: {siteConfig.links.waPengaduanDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.links.email}`}
                    className="inline-flex min-h-[32px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[#93C5FD]"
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
                    className="inline-flex min-h-[32px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <Globe
                      className="h-3.5 w-3.5 shrink-0 text-[#93C5FD]"
                      aria-hidden="true"
                    />
                    <span>kot-banjarmasin.atrbpn.go.id</span>
                  </a>
                </li>
              </ul>

              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/12 pt-3 text-xs text-[#C7D9EE]">
                {siteConfig.socials.map((soc) => (
                  <a
                    key={soc.platform}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    {soc.platform} ({soc.handle})
                  </a>
                ))}
              </div>
            </div>

            {/* Column 3: Legal Basis */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                Dasar Hukum
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#C7D9EE]">
                {siteConfig.regulations.map((reg) => (
                  <li key={reg}>· {reg}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/12 pt-5 text-xs text-[#94B5D6] sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.institution.office} —{' '}
              {siteConfig.institution.section}
            </p>
            <p>{siteConfig.institution.ministry}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
