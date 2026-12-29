import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Globe,
  Landmark,
  Layers,
  Map as MapIcon,
  ShieldCheck,
  Sparkles,
  Waves,
  X,
} from 'lucide-react';
import {
  siteConfig,
  type AnalysisMapItem,
  type PtpServiceItem,
} from '../data/siteConfig';

const PTP_ICONS = {
  'PTP.01': Globe,
  'PTP.02': Building2,
  'PTP.03': Landmark,
  'PTP.04': Waves,
  'PTP.05': FileCheck2,
} as const;

const MAP_ICONS = {
  penguasaan: ShieldCheck,
  penggunaan: Layers,
  kemampuan: MapIcon,
  kesesuaian: CheckCircle2,
  ketersediaan: Building2,
} as const;

type ModalSelection =
  | { kind: 'ptp'; item: PtpServiceItem }
  | { kind: 'peta'; item: AnalysisMapItem }
  | null;

/**
 * Full-bleed Cool Mist (#EDF2F7) Bento Showcase:
 * Adapted from 21st.dev #9205 Bento Grid with a Deep Navy + Gold spotlight card
 * for the highest-demand service (`PTP untuk PKKPR Berusaha`) and a native HTML <dialog>
 * detail modal (per Modern Web Guidance).
 */
export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<'ptp' | 'peta'>('ptp');
  const [selected, setSelected] = useState<ModalSelection>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tabPillId = useId();
  const modalTitleId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  // Safari fallback for light-dismiss (`closedby="any"`) per Modern Web Guidance
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setSelected(null);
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
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  // Asymmetric Bento proportions: top row (4 + 2), bottom row (2 + 2 + 2)
  const bentoSpan = (idx: number) => {
    if (idx === 0) return 'md:col-span-2 lg:col-span-4';
    return 'lg:col-span-2';
  };

  return (
    <section
      id="layanan"
      className="no-print bg-[#EDF2F7] pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
              {siteConfig.services.heading}
            </h2>
            <p className="mt-2 max-w-[62ch] text-[15px] text-[#334155] sm:text-base">
              {siteConfig.services.description}
            </p>
          </div>

          {/* Animated Segmented Control */}
          <div
            role="tablist"
            aria-label="Kategori Layanan Seksi P2"
            className="inline-grid w-full grid-cols-2 gap-1 rounded-2xl bg-white p-1.5 shadow-card sm:w-auto"
          >
            {siteConfig.services.tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative isolate min-h-[44px] rounded-xl px-5 text-sm font-bold transition-colors duration-150 ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#334155] hover:text-[#0B3563]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`service-tab-${tabPillId}`}
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 -z-10 rounded-xl bg-[#0B3563]"
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'ptp' ? (
            <motion.div
              key="ptp"
              id="panel-ptp"
              role="tabpanel"
              aria-labelledby="tab-ptp"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5"
            >
              {siteConfig.services.ptpItems.map((item, idx) => {
                const Icon =
                  PTP_ICONS[item.code as keyof typeof PTP_ICONS] ?? FileCheck2;
                const isFeatured = Boolean(item.featured);

                if (isFeatured) {
                  return (
                    <article
                      key={item.code}
                      className={`relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#07213F] via-[#0B3563] to-[#12457B] p-6 text-white shadow-spotlight sm:p-7 ${bentoSpan(idx)}`}
                    >
                      {/* Subtle cadastral accent watermark inside spotlight card */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 320 200"
                        fill="none"
                        className="pointer-events-none absolute -right-8 -bottom-6 h-48 w-64 opacity-[0.14]"
                      >
                        <polygon
                          points="40,150 110,40 245,28 295,125 185,175"
                          stroke="#F5B800"
                          strokeWidth="2"
                          strokeDasharray="6 4"
                        />
                        <circle cx="110" cy="40" r="4" fill="#F5B800" />
                        <circle cx="245" cy="28" r="4" fill="#F5B800" />
                        <circle cx="185" cy="175" r="4" fill="#F5B800" />
                      </svg>

                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B800] px-3 py-1 text-xs font-extrabold text-[#061B33]">
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.featuredLabel ?? 'Layanan Prioritas'}
                          </span>
                          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#DCE8F7]">
                            {item.code} · {item.channel}
                          </span>
                        </div>

                        <div className="mt-4 flex items-start gap-3">
                          <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-[#F5B800]">
                            <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="font-display text-xl font-extrabold leading-snug text-white sm:text-2xl">
                              {item.title}
                            </h3>
                            <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#D4E5F7] sm:text-[15px]">
                              {item.plainSummary}
                            </p>
                          </div>
                        </div>

                        {/* Concise Wilayah Highlight Strip (flat hairline divider, no nested cards) */}
                        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/15 pt-4 sm:grid-cols-2 sm:gap-5">
                          <div>
                            <p className="text-xs font-extrabold text-[#86EFAC]">
                              KPE Mantuil · RDTR Terintegrasi
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#DCE8F7]">
                              KKKPR terbit otomatis tanpa PTP di OSS-RBA
                            </p>
                          </div>
                          <div className="sm:border-l sm:border-white/15 sm:pl-5">
                            <p className="text-xs font-extrabold text-[#FCD34D]">
                              Kawasan Perkotaan Banjarmasin
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#EFF6FF]">
                              Wajib PTP.01 (100% digital, tanpa berkas fisik)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                        <span className="text-xs font-medium text-[#C7DDF4]">
                          {item.shortLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelected({ kind: 'ptp', item })}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F5B800] px-4 text-sm font-extrabold text-[#061B33] transition-colors hover:bg-[#FFCA2C] active:scale-[0.98]"
                        >
                          <span>Lihat Rincian & Perbandingan</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={item.code}
                    className={`group flex flex-col justify-between rounded-3xl bg-white p-5 shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover sm:p-6 ${bentoSpan(idx)}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E8F0FA] text-[#0B3563] transition-colors group-hover:bg-[#0B3563] group-hover:text-[#F5B800]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#334155]">
                          {item.code}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-base font-extrabold leading-snug text-[#0F172A] group-hover:text-[#0B3563] sm:text-[17px]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {item.plainSummary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#EDF2F7] pt-3.5">
                      <span className="text-xs font-semibold text-[#475569]">
                        {item.channel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelected({ kind: 'ptp', item })}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-sm font-bold text-[#0B3563] transition-colors hover:bg-[#EDF3FA]"
                      >
                        <span>Lihat detail</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="peta"
              id="panel-peta"
              role="tabpanel"
              aria-labelledby="tab-peta"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5"
            >
              {siteConfig.services.analysisMaps.map((item, idx) => {
                const Icon =
                  MAP_ICONS[item.id as keyof typeof MAP_ICONS] ?? MapIcon;
                const isLeadMap = idx === 0;
                return (
                  <article
                    key={item.id}
                    className={`group flex flex-col justify-between rounded-3xl p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 sm:p-6 ${
                      isLeadMap
                        ? 'bg-gradient-to-br from-[#07213F] via-[#0B3563] to-[#12457B] text-white shadow-spotlight'
                        : 'bg-white shadow-card hover:shadow-card-hover'
                    } ${bentoSpan(idx)}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                            isLeadMap
                              ? 'bg-white/12 text-[#F5B800]'
                              : 'bg-[#E8F0FA] text-[#0B3563] group-hover:bg-[#0B3563] group-hover:text-[#F5B800]'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            isLeadMap
                              ? 'bg-white/12 text-[#DCE8F7]'
                              : 'bg-[#F1F5F9] text-[#334155]'
                          }`}
                        >
                          Peta Analisis
                        </span>
                      </div>

                      <h3
                        className={`mt-4 font-display font-extrabold leading-snug ${
                          isLeadMap
                            ? 'text-xl text-white'
                            : 'text-base text-[#0F172A] group-hover:text-[#0B3563] sm:text-[17px]'
                        }`}
                      >
                        {item.plainTitle}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isLeadMap ? 'text-[#D4E5F7]' : 'text-[#475569]'
                        }`}
                      >
                        {item.plainSummary}
                      </p>
                    </div>

                    <div
                      className={`mt-5 flex items-center justify-between gap-2 border-t pt-3.5 ${
                        isLeadMap ? 'border-white/15' : 'border-[#EDF2F7]'
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold ${
                          isLeadMap ? 'text-[#C7DDF4]' : 'text-[#475569]'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelected({ kind: 'peta', item })}
                        className={`inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl px-3 text-sm font-bold transition-colors ${
                          isLeadMap
                            ? 'bg-[#F5B800] text-[#061B33] hover:bg-[#FFCA2C]'
                            : 'text-[#0B3563] hover:bg-[#EDF3FA]'
                        }`}
                      >
                        <span>Lihat detail</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Native HTML <dialog> Detail Modal (Modern Web Guidance: focus trap, Esc, light dismiss) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={modalTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto max-h-[88dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-3xl border border-[#DCE5F0] bg-white p-0 text-[#0F172A] shadow-spotlight"
      >
        {selected && (
          <div>
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-white px-5 py-4 sm:px-6 sm:py-5">
              <div>
                <p className="text-xs font-bold text-[#475569]">
                  {selected.kind === 'ptp'
                    ? `${selected.item.code} · ${selected.item.channel}`
                    : selected.item.subtitle}
                </p>
                <h3
                  id={modalTitleId}
                  className="mt-1 font-display text-lg font-extrabold text-[#0B3563] sm:text-xl"
                >
                  {selected.item.title}
                </h3>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Tutup jendela detail"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#334155] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {selected.kind === 'ptp' ? (
                <>
                  <p className="text-[15px] leading-relaxed text-[#334155]">
                    {selected.item.summary}
                  </p>
                  <p className="text-sm text-[#475569]">
                    <strong className="text-[#0F172A]">Sasaran layanan:</strong>{' '}
                    {selected.item.scope}
                  </p>

                  {selected.item.comparison && (
                    <div className="border-t border-[#E2E8F0] pt-5">
                      <h4 className="font-display text-sm font-extrabold text-[#0B3563]">
                        Perbandingan Wilayah Berusaha di Kota Banjarmasin
                      </h4>
                      <div className="mt-3 overflow-hidden rounded-2xl border border-[#DCE5F0]">
                        <div className="grid grid-cols-1 divide-y divide-[#DCE5F0] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                          {selected.item.comparison.map((comp) => {
                            const isExempt = comp.tone === 'exempt';
                            return (
                              <div
                                key={comp.id}
                                className={
                                  isExempt
                                    ? 'bg-[#F0FDF4]/60 p-4 sm:p-5'
                                    : 'bg-[#EFF6FF]/60 p-4 sm:p-5'
                                }
                              >
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                    isExempt
                                      ? 'bg-[#DCFCE7] text-[#166534]'
                                      : 'bg-[#0B3563] text-white'
                                  }`}
                                >
                                  {isExempt
                                    ? 'Tanpa PTP (Otomatis)'
                                    : 'Wajib PTP.01'}
                                </span>
                                <h5 className="mt-2.5 font-display text-sm font-extrabold text-[#0F172A]">
                                  {comp.title}
                                </h5>
                                <p className="mt-1 text-xs text-[#475569]">
                                  {comp.regulation}
                                </p>
                                <p className="mt-2.5 text-xs font-bold text-[#0B3563]">
                                  {comp.ptpRequired}
                                </p>
                                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#334155]">
                                  {comp.highlights.map((line) => (
                                    <li
                                      key={line}
                                      className="flex items-start gap-2"
                                    >
                                      <CheckCircle2
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3563]"
                                        aria-hidden="true"
                                      />
                                      <span>{line}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <p className="text-[15px] leading-relaxed text-[#334155]">
                    {selected.item.benefit}
                  </p>
                  <p className="border-t border-[#E2E8F0] pt-4 text-sm text-[#475569]">
                    <strong className="text-[#0F172A]">
                      Manfaat operasional:
                    </strong>{' '}
                    {selected.item.usage}
                  </p>
                </>
              )}

              <div className="flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:justify-end">
                <form method="dialog">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-4 text-sm font-bold text-[#334155] hover:bg-[#F8FAFC] sm:w-auto"
                  >
                    Tutup
                  </button>
                </form>
                <a
                  href="#cek-syarat"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-bold text-white hover:bg-[#07213F]"
                >
                  <span>Cek Syarat Layanan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
