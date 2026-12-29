import { useEffect, useId, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck2,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Compass,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Receipt,
} from 'lucide-react';
import {
  siteConfig,
  type ContactTopicItem,
  type ContactTopicTone,
} from '../data/siteConfig';
import {
  getWitaServiceStatus,
  type WitaServiceStatus,
} from '../utils/witaStatus';

const TOPIC_ICONS: Record<ContactTopicItem['id'], typeof Compass> = {
  poligon: Compass,
  syarat: ClipboardList,
  jadwal: CalendarCheck2,
  billing: Receipt,
};

/**
 * Distinct high-contrast color palette per WhatsApp topic (Revisi Konten D):
 * Soft tinted state when unselected; bold solid contrast (>= 4.5:1) when active.
 */
const TOPIC_STYLES: Record<
  ContactTopicTone,
  {
    inactiveBtn: string;
    inactiveIcon: string;
    inactiveHint: string;
    activeBtn: string;
    activeIcon: string;
    activeHint: string;
    activeCheck: string;
  }
> = {
  emerald: {
    inactiveBtn:
      'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:border-[#047857] hover:bg-[#D1FAE5]',
    inactiveIcon: 'bg-white text-[#047857] ring-1 ring-[#A7F3D0]',
    inactiveHint: 'text-[#047857]',
    activeBtn:
      'border-[#065F46] bg-[#047857] text-white shadow-sm ring-2 ring-[#047857]/25',
    activeIcon: 'bg-white/20 text-white',
    activeHint: 'text-[#F0FDF4]',
    activeCheck: 'bg-white text-[#047857]',
  },
  sky: {
    inactiveBtn:
      'border-[#BAE6FD] bg-[#F0F9FF] text-[#0C4A6E] hover:border-[#0369A1] hover:bg-[#E0F2FE]',
    inactiveIcon: 'bg-white text-[#0369A1] ring-1 ring-[#BAE6FD]',
    inactiveHint: 'text-[#0369A1]',
    activeBtn:
      'border-[#075985] bg-[#0369A1] text-white shadow-sm ring-2 ring-[#0369A1]/25',
    activeIcon: 'bg-white/20 text-white',
    activeHint: 'text-[#F0F9FF]',
    activeCheck: 'bg-white text-[#0369A1]',
  },
  amber: {
    inactiveBtn:
      'border-[#FDE68A] bg-[#FFFBEB] text-[#78350F] hover:border-[#B45309] hover:bg-[#FEF3C7]',
    inactiveIcon: 'bg-white text-[#92400E] ring-1 ring-[#FDE68A]',
    inactiveHint: 'text-[#92400E]',
    activeBtn:
      'border-[#78350F] bg-[#92400E] text-white shadow-sm ring-2 ring-[#92400E]/25',
    activeIcon: 'bg-white/20 text-[#FDE68A]',
    activeHint: 'text-[#FFFBEB]',
    activeCheck: 'bg-white text-[#92400E]',
  },
  indigo: {
    inactiveBtn:
      'border-[#C7D2FE] bg-[#EEF2FF] text-[#312E81] hover:border-[#4338CA] hover:bg-[#E0E7FF]',
    inactiveIcon: 'bg-white text-[#4338CA] ring-1 ring-[#C7D2FE]',
    inactiveHint: 'text-[#4338CA]',
    activeBtn:
      'border-[#3730A3] bg-[#4338CA] text-white shadow-sm ring-2 ring-[#4338CA]/25',
    activeIcon: 'bg-white/20 text-white',
    activeHint: 'text-[#EEF2FF]',
    activeCheck: 'bg-white text-[#4338CA]',
  },
};

export function ContactFooterSection() {
  const [selectedTopic, setSelectedTopic] = useState<ContactTopicItem>(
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

  const officeVisualSrc =
    siteConfig.assets.officePhotoUrl ?? siteConfig.assets.officeIllustration;
  const officeVisualAlt = siteConfig.assets.officePhotoUrl
    ? `Foto tampak depan ${siteConfig.institution.office}`
    : siteConfig.assets.officeIllustrationAlt;

  const handleSubmitWa = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [
      'Halo Admin Seksi Penataan dan Pemberdayaan (P2) Kantah Kota Banjarmasin,',
      '',
      `Topik Kendala : ${selectedTopic.label}`,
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
      {/* Full-bleed Cool Mist (#EDF2F7) Contact & Office Location Band */}
      <section
        id="kontak"
        className="no-print bg-[#EDF2F7] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
              {siteConfig.contact.heading}
            </h2>
            <p className="mt-2 max-w-[62ch] text-[15px] text-[#334155] sm:text-base">
              {siteConfig.contact.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Structured WhatsApp Form with Distinct Colored Topic Buttons */}
            <div className="overflow-hidden rounded-3xl bg-white shadow-card lg:col-span-6">
              <form onSubmit={handleSubmitWa} className="p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E6F6F0] text-[#047857]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-extrabold text-[#0F172A] sm:text-lg">
                      {siteConfig.contact.whatsappForm.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                      {siteConfig.contact.whatsappForm.subtitle}
                    </p>
                  </div>
                </div>

                <fieldset className="mt-5">
                  <legend className="text-xs font-extrabold text-[#0F172A]">
                    Pilih Topik Kendala
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {siteConfig.contact.whatsappForm.topics.map((item) => {
                      const active = selectedTopic.id === item.id;
                      const Icon = TOPIC_ICONS[item.id];
                      const palette = TOPIC_STYLES[item.tone];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedTopic(item)}
                          className={`relative flex min-h-[64px] items-start gap-2.5 rounded-2xl border p-3 text-left transition-all duration-150 ${
                            active ? palette.activeBtn : palette.inactiveBtn
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                              active ? palette.activeIcon : palette.inactiveIcon
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1 pr-4">
                            <span className="block font-display text-xs font-extrabold leading-snug sm:text-[13px]">
                              {item.label}
                            </span>
                            <span
                              className={`mt-0.5 block text-[11px] font-medium leading-tight ${
                                active
                                  ? palette.activeHint
                                  : palette.inactiveHint
                              }`}
                            >
                              {item.shortHint}
                            </span>
                          </span>
                          {active && (
                            <span
                              aria-hidden="true"
                              className={`absolute top-2.5 right-2.5 flex h-4.5 w-4.5 items-center justify-center rounded-full ${palette.activeCheck}`}
                            >
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="wa-name"
                      className="block text-xs font-bold text-[#334155]"
                    >
                      Nama Pemohon
                    </label>
                    <input
                      id="wa-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Contoh: Ahmad Rifani"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="wa-location"
                      className="block text-xs font-bold text-[#334155]"
                    >
                      Kelurahan / Lokasi Bidang
                    </label>
                    <input
                      id="wa-location"
                      type="text"
                      required
                      autoComplete="address-level3"
                      placeholder="Contoh: Kel. Pemurus Luar"
                      value={locationText}
                      onChange={(e) => setLocationText(e.target.value)}
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="wa-note"
                    className="block text-xs font-bold text-[#334155]"
                  >
                    Catatan Singkat / Nomor Berkas (Opsional)
                  </label>
                  <input
                    id="wa-note"
                    type="text"
                    placeholder="Contoh: Kendala unggah ZIP SHP atau nomor berkas OSS"
                    value={extraNote}
                    onChange={(e) => setExtraNote(e.target.value)}
                    className="mt-1 min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#0B3563] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#07213F] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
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
                  className="flex min-h-[50px] w-full items-center justify-between gap-3 px-5 py-3 text-left text-sm font-bold text-[#0B3563] transition-colors hover:bg-[#EDF3FA] sm:px-6"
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
                        reduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        reduceMotion
                          ? { opacity: 1 }
                          : { height: 'auto', opacity: 1 }
                      }
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E2E8F0] px-5 py-4 sm:px-6">
                        <p className="text-xs font-medium text-[#475569]">
                          {siteConfig.contact.officePolygonDocs.subtitle}
                        </p>
                        <ul className="mt-2.5 space-y-2 text-xs font-semibold text-[#1E293B]">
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

            {/* Right: Building Visual + Live WITA Status + Google Maps Embed */}
            <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-white shadow-card lg:col-span-6">
              <div>
                {/* Compact Office Facade / Architectural Banner Strip */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07213F] sm:aspect-[21/8]">
                  <img
                    src={officeVisualSrc}
                    alt={officeVisualAlt}
                    width={800}
                    height={305}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061B33]/85 via-[#061B33]/25 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-xs font-extrabold text-white sm:text-sm">
                      {siteConfig.assets.officeVisualCaption}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
                        witaStatus.isOpen
                          ? 'bg-[#DCFCE7] text-[#166534]'
                          : 'bg-white/90 text-[#0F172A]'
                      }`}
                    >
                      <span className="relative flex h-2 w-2">
                        {!reduceMotion && (
                          <span
                            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                              witaStatus.isOpen
                                ? 'bg-emerald-500'
                                : 'bg-amber-500'
                            }`}
                          />
                        )}
                        <span
                          className={`relative inline-flex h-2 w-2 rounded-full ${
                            witaStatus.isOpen
                              ? 'bg-emerald-600'
                              : 'bg-amber-600'
                          }`}
                        />
                      </span>
                      {witaStatus.isOpen ? 'Buka Sekarang' : 'Di Luar Jam Loket'}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-base font-extrabold text-[#0F172A]">
                    Lokasi & Jam Pelayanan Loket
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-[#334155]">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3563]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.institution.address}</span>
                  </p>
                  <p className="tabular-nums mt-1 pl-6 text-xs font-medium text-[#475569]">
                    {siteConfig.institution.serviceHours.fullLabel} · Sekarang:{' '}
                    {witaStatus.dayName}, {witaStatus.timeText}
                  </p>

                  <div className="mt-4 overflow-hidden rounded-2xl bg-[#E2E8F0]">
                    <iframe
                      title="Peta Lokasi Kantor Pertanahan Kota Banjarmasin"
                      src={siteConfig.links.googleMapsEmbed}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-[235px] w-full border-0 sm:h-[250px]"
                    />
                  </div>

                  <a
                    href={siteConfig.links.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 text-sm font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-[#F8FAFC]"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Buka Petunjuk Arah di Google Maps</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 opacity-80"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Midnight Navy (#061B33) Official Footer with Extra Mobile Bottom Padding for Floating Dock */}
      <footer className="no-print bg-[#061B33] text-white">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-28 sm:px-6 md:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Column 1: Official ATR/BPN Logo Identity & Survey CTA */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-2 ring-[#F5B800]/45">
                  <img
                    src={siteConfig.assets.logoAtrBpn}
                    alt={siteConfig.assets.logoAlt}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="h-10 w-10 object-contain"
                  />
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold text-white">
                    {siteConfig.institution.office}
                  </p>
                  <p className="text-xs font-medium text-[#B8D2EC]">
                    {siteConfig.institution.section}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#C7DDF4]">
                {siteConfig.institution.address}
              </p>
              <p className="mt-2 text-xs font-bold text-[#FCD34D]">
                &ldquo;{siteConfig.institution.motto}&rdquo;
              </p>

              <a
                href={siteConfig.links.surveiKepuasan}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-4 text-sm font-extrabold text-[#061B33] transition-colors hover:bg-[#FFCA2C]"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>Isi Survei Kepuasan</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Column 2: Contacts & Social Links */}
            <div className="lg:col-span-4">
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#FCD34D]">
                Kontak & Media Sosial
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#DCE8F7]">
                <li>
                  <a
                    href={siteConfig.links.waAdminP2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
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
                    className="inline-flex min-h-[34px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <PhoneCall
                      className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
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
                    className="inline-flex min-h-[34px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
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
                    className="inline-flex min-h-[34px] items-center gap-2 hover:text-white hover:underline"
                  >
                    <Globe
                      className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span>kot-banjarmasin.atrbpn.go.id</span>
                  </a>
                </li>
              </ul>

              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/12 pt-3 text-xs text-[#C7DDF4]">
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
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#FCD34D]">
                Dasar Hukum
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#C7DDF4]">
                {siteConfig.regulations.map((reg) => (
                  <li key={reg}>· {reg}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/12 pt-5 text-xs text-[#9BB9D9] sm:flex-row sm:items-center">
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
