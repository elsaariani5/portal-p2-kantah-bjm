import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Scale,
  X,
} from 'lucide-react';
import {
  siteConfig,
  type ContactTopicItem,
  type ContactTopicTone,
} from '../data/siteConfig';

/**
 * High-contrast WCAG AA+ solid topic pills (Revisi Konten D):
 * - Pembuatan Poligon: River Teal (#0F766E)
 * - Tanya Syarat: Sky (#0369A1)
 * - Jadwal Peninjauan Lapangan: Amber (#B45309)
 * - Kode Billing / PNBP: Indigo (#4338CA)
 * Zero colored icon square boxes; clear active checkmark & solid contrast >= 5.0:1.
 */
const TOPIC_STYLES: Record<
  ContactTopicTone,
  {
    inactiveBtn: string;
    inactiveDot: string;
    inactiveHint: string;
    activeBtn: string;
    activeHint: string;
    activeCheck: string;
  }
> = {
  teal: {
    inactiveBtn:
      'border-[#99F6E4] bg-[#F0FDFA] text-[#115E59] hover:border-[#0F766E]',
    inactiveDot: 'bg-[#0F766E]',
    inactiveHint: 'text-[#115E59]',
    activeBtn: 'border-[#115E59] bg-[#0F766E] text-white',
    activeHint: 'text-white',
    activeCheck: 'bg-white text-[#0F766E]',
  },
  sky: {
    inactiveBtn:
      'border-[#BAE6FD] bg-[#F0F9FF] text-[#0C4A6E] hover:border-[#0369A1]',
    inactiveDot: 'bg-[#0369A1]',
    inactiveHint: 'text-[#0C4A6E]',
    activeBtn: 'border-[#075985] bg-[#0369A1] text-white',
    activeHint: 'text-white',
    activeCheck: 'bg-white text-[#0369A1]',
  },
  amber: {
    inactiveBtn:
      'border-[#FDE68A] bg-[#FFFBEB] text-[#78350F] hover:border-[#B45309]',
    inactiveDot: 'bg-[#B45309]',
    inactiveHint: 'text-[#78350F]',
    activeBtn: 'border-[#92400E] bg-[#B45309] text-white',
    activeHint: 'text-white',
    activeCheck: 'bg-white text-[#92400E]',
  },
  indigo: {
    inactiveBtn:
      'border-[#C7D2FE] bg-[#EEF2FF] text-[#312E81] hover:border-[#4338CA]',
    inactiveDot: 'bg-[#4338CA]',
    inactiveHint: 'text-[#312E81]',
    activeBtn: 'border-[#3730A3] bg-[#4338CA] text-white',
    activeHint: 'text-white',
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
  const [regulationsOpen, setRegulationsOpen] = useState(false);

  const docsPanelId = useId();
  const regulationsTitleId = useId();
  const regulationsDialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const dialog = regulationsDialogRef.current;
    if (!dialog) return;

    if (regulationsOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [regulationsOpen]);

  useEffect(() => {
    const dialog = regulationsDialogRef.current;
    if (!dialog) return;

    const handleClose = () => setRegulationsOpen(false);
    dialog.addEventListener('close', handleClose);

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener('close', handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) dialog.close();
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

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
      {/* Warm Off-White (#F8F7F4) Contact Form & Real Google Maps Location */}
      <section id="kontak" className="no-print bg-[#F8F7F4] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
              {siteConfig.contact.heading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569] sm:text-base">
              {siteConfig.contact.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Structured WhatsApp Admin P2 Form + 4 Colored Topic Pills */}
            <div className="overflow-hidden rounded-3xl border border-[#DCE3EC] bg-white shadow-sheet lg:col-span-6">
              <form onSubmit={handleSubmitWa} className="p-5 sm:p-6">
                <h3 className="font-display text-lg font-extrabold text-[#0B3563]">
                  {siteConfig.contact.whatsappForm.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {siteConfig.contact.whatsappForm.subtitle}
                </p>

                <fieldset className="mt-5">
                  <legend className="text-xs font-extrabold text-[#0F172A]">
                    Topik Kendala
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {siteConfig.contact.whatsappForm.topics.map((item) => {
                      const active = selectedTopic.id === item.id;
                      const palette = TOPIC_STYLES[item.tone];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedTopic(item)}
                          className={`relative flex min-h-[60px] items-start justify-between gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition-colors duration-150 ${
                            active ? palette.activeBtn : palette.inactiveBtn
                          }`}
                        >
                          <span className="min-w-0">
                            <span className="flex items-center gap-2 font-display text-[13px] font-extrabold leading-snug">
                              {!active && (
                                <span
                                  aria-hidden="true"
                                  className={`h-2 w-2 shrink-0 rounded-full ${palette.inactiveDot}`}
                                />
                              )}
                              <span>{item.label}</span>
                            </span>
                            <span
                              className={`mt-0.5 block text-xs font-medium leading-snug ${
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
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${palette.activeCheck}`}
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
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8F7F4] px-3.5 text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#0B3563] focus:bg-white"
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
                      className="mt-1 min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8F7F4] px-3.5 text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#0B3563] focus:bg-white"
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
                    className="mt-1 min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8F7F4] px-3.5 text-sm text-[#0F172A] placeholder:text-[#475569] focus:border-[#0B3563] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0B3563] px-5 text-sm font-extrabold text-white transition-colors hover:bg-[#08274B] active:scale-[0.98]"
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
              <div className="border-t border-[#E2E8F0] bg-[#F8F7F4]">
                <button
                  type="button"
                  aria-expanded={docsOpen}
                  aria-controls={docsPanelId}
                  onClick={() => setDocsOpen((prev) => !prev)}
                  className="flex min-h-[50px] w-full items-center justify-between gap-3 px-5 py-3 text-left text-sm font-bold text-[#0B3563] transition-colors hover:bg-[#EEF2F6] sm:px-6"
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
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]"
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

            {/* Right: Authentic Google Maps Embed + Static Hours (Zero Pulsing Dot) */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#DCE3EC] bg-white p-5 shadow-sheet sm:p-6 lg:col-span-6">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#0B3563]">
                  Lokasi Kantor & Jam Layanan
                </h3>

                <div className="mt-3 space-y-2 text-sm text-[#334155]">
                  <p className="flex items-start gap-2">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3563]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.institution.address}</span>
                  </p>
                  <p className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
                    <Clock
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Jam Loket: {siteConfig.institution.serviceHours.fullLabel}
                    </span>
                  </p>
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EEF2F6]">
                  <iframe
                    title="Peta Lokasi Kantor Pertanahan Kota Banjarmasin"
                    src={siteConfig.links.googleMapsEmbed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[300px] w-full border-0 sm:h-[325px]"
                  />
                </div>
              </div>

              <a
                href={siteConfig.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F8F7F4] px-5 text-sm font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-white"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Buka Petunjuk Arah di Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Crisp Solid Midnight Navy (#071A30) Footer with Sharp Siring Visual */}
      <footer className="no-print relative overflow-hidden border-t-2 border-[#F5B800] bg-[#071A30] text-white">
        {/* Mobile (< 768px): Sharp full-width panoramic photo strip at top, thin bottom blend only */}
        <div
          aria-hidden="true"
          className="relative h-32 w-full overflow-hidden md:hidden"
        >
          <img
            src={siteConfig.assets.siringPhoto}
            alt=""
            width={1000}
            height={750}
            loading="lazy"
            className="h-full w-full object-cover object-[50%_28%]"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
            style={{
              background:
                'linear-gradient(to bottom, rgba(7, 26, 48, 0) 0%, #071A30 100%)',
            }}
          />
        </div>

        {/* Desktop (>= 768px): Crisp right-side Siring photo with horizontal left-to-right fade + subtle bottom vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] overflow-hidden md:block lg:w-[40%]"
        >
          <img
            src={siteConfig.assets.siringPhoto}
            alt=""
            width={1000}
            height={750}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, #071A30 0%, rgba(7, 26, 48, 0.72) 34%, rgba(7, 26, 48, 0.14) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                'linear-gradient(to top, #071A30 0%, rgba(7, 26, 48, 0.85) 45%, rgba(7, 26, 48, 0) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-5 pb-24 sm:px-6 md:py-9">
          {/* Content constrained to left-center on desktop so text stays 100% over solid navy */}
          <div className="grid grid-cols-1 gap-5 md:max-w-[64%] lg:max-w-[66%] lg:grid-cols-12 lg:items-start lg:gap-7">
            {/* Left Column: Identity Lockup, Address, Motto & Compact Action Pills */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sheet sm:h-11 sm:w-11">
                  <img
                    src={siteConfig.assets.logoAtrBpn}
                    alt={siteConfig.assets.logoAlt}
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-8 w-8 object-contain sm:h-9 sm:w-9"
                  />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-extrabold text-white sm:text-base">
                    {siteConfig.institution.office}
                  </p>
                  <p className="text-xs font-semibold text-[#F5B800]">
                    {siteConfig.institution.section}
                  </p>
                </div>
              </div>

              <p className="mt-2.5 max-w-[48ch] text-xs leading-relaxed text-[#E2ECF7]">
                {siteConfig.institution.address}
              </p>
              <p className="tabular-nums mt-1 text-xs font-semibold text-[#D6E5F5]">
                Jam Loket: {siteConfig.institution.serviceHours.fullLabel} ·{' '}
                <span className="font-extrabold text-[#F5B800]">
                  &ldquo;{siteConfig.institution.motto}&rdquo;
                </span>
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <a
                  href={siteConfig.links.surveiKepuasan}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#F5B800] px-3.5 text-xs font-extrabold text-[#071A30] transition-colors hover:bg-[#E0A800] sm:px-4"
                >
                  <ClipboardCheck
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Isi Survei Kepuasan</span>
                  <ExternalLink
                    className="hidden h-3.5 w-3.5 shrink-0 sm:inline"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={() => setRegulationsOpen(true)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#335C8A] bg-[#0B284A] px-3 text-xs font-bold text-white transition-colors hover:border-[#F5B800] hover:text-[#F5B800] sm:px-4"
                >
                  <Scale
                    className="hidden h-3.5 w-3.5 shrink-0 text-[#F5B800] sm:inline"
                    aria-hidden="true"
                  />
                  <span>
                    Dasar Hukum ({siteConfig.regulations.length} Regulasi)
                  </span>
                </button>
              </div>
            </div>

            {/* Right Content Column: Official Contacts + 1-Row Compact Socials */}
            <div className="lg:col-span-5 lg:pt-0.5">
              <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#F5B800]">
                Kontak Resmi & Media Sosial
              </h3>

              <ul className="mt-2 space-y-0.5 text-xs font-medium text-[#EFF5FC]">
                <li>
                  <a
                    href={siteConfig.links.waAdminP2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[30px] items-center gap-2 hover:text-[#F5B800] hover:underline"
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
                    className="inline-flex min-h-[30px] items-center gap-2 hover:text-[#F5B800] hover:underline"
                  >
                    <PhoneCall
                      className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      Pengaduan: {siteConfig.links.waPengaduanDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.links.email}`}
                    className="inline-flex min-h-[30px] items-center gap-2 hover:text-[#F5B800] hover:underline"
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
                    className="inline-flex min-h-[30px] items-center gap-2 hover:text-[#F5B800] hover:underline"
                  >
                    <Globe
                      className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <span>kot-banjarmasin.atrbpn.go.id</span>
                  </a>
                </li>
              </ul>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#1D3B5E] pt-2 text-xs font-semibold text-[#D6E5F5]">
                {siteConfig.socials.map((soc, idx) => (
                  <span
                    key={soc.platform}
                    className="inline-flex items-center gap-2"
                  >
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#6488B2]">
                        ·
                      </span>
                    )}
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${soc.platform} (${soc.handle})`}
                      aria-label={`${soc.platform} resmi Kantah Banjarmasin (${soc.handle})`}
                      className="inline-flex min-h-[30px] items-center hover:text-[#F5B800] hover:underline"
                    >
                      {soc.platform}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-1 border-t border-[#1D3B5E] pt-3.5 text-xs text-[#C8DCF0] sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.institution.office}{' '}
              — {siteConfig.institution.section}
            </p>
            <p>{siteConfig.institution.ministry}</p>
          </div>
        </div>
      </footer>

      {/* Native HTML <dialog> for 7 Official Legal Regulations (Dasar Hukum) */}
      <dialog
        ref={regulationsDialogRef}
        aria-labelledby={regulationsTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto max-h-[86dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-3xl border border-[#DCE3EC] bg-white p-0 text-[#0F172A] shadow-hero"
      >
        <div>
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-white px-5 py-4 sm:px-6">
            <div>
              <p className="text-xs font-bold text-[#475569]">
                Acuan Regulasi Resmi Layanan PTP
              </p>
              <h3
                id={regulationsTitleId}
                className="mt-0.5 font-display text-lg font-extrabold text-[#0B3563]"
              >
                Dasar Hukum ({siteConfig.regulations.length} Regulasi)
              </h3>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Tutup daftar dasar hukum"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#334155] transition-colors hover:bg-[#EEF2F6] hover:text-[#0F172A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="p-5 sm:p-6">
            <ol className="divide-y divide-[#E2E8F0] text-sm leading-relaxed text-[#1E293B]">
              {siteConfig.regulations.map((reg, index) => (
                <li
                  key={reg}
                  className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="tabular-nums mt-0.5 font-display text-xs font-extrabold text-[#0B3563]">
                    0{index + 1}
                  </span>
                  <span>{reg}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex justify-end border-t border-[#E2E8F0] pt-4">
              <form method="dialog">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0B3563] px-5 text-sm font-bold text-white transition-colors hover:bg-[#08274B]"
                >
                  Tutup
                </button>
              </form>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
