import { useEffect, useId, useState } from 'react';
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
 * Calm Bento Grid (adapted from 21st.dev #9205 by @lavikatiyar) with progressive disclosure:
 * concise plain-language cards open a clean Detail Modal for technical specs and comparisons.
 */
export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<'ptp' | 'peta'>('ptp');
  const [selected, setSelected] = useState<ModalSelection>(null);
  const tabPillId = useId();
  const modalTitleId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const cardSpan = (idx: number) =>
    idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

  return (
    <section
      id="layanan"
      className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-24"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.services.heading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569] sm:text-base">
            {siteConfig.services.description}
          </p>
        </div>

        {/* Calm Animated Sliding Tabs */}
        <div
          role="tablist"
          aria-label="Kategori Layanan Seksi P2"
          className="inline-grid w-full grid-cols-2 gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 sm:w-auto"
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
                className={`relative isolate min-h-[44px] rounded-lg px-4 text-sm font-semibold transition-colors duration-150 ${
                  isSelected ? 'text-white' : 'text-[#475569] hover:text-[#0B3563]'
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
                    className="absolute inset-0 -z-10 rounded-lg bg-[#0B3563]"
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
            className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
          >
            {siteConfig.services.ptpItems.map((item, idx) => {
              const Icon =
                PTP_ICONS[item.code as keyof typeof PTP_ICONS] ?? FileCheck2;
              return (
                <article
                  key={item.code}
                  className={`flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-colors duration-150 hover:border-[#94A3B8] ${cardSpan(idx)}`}
                >
                  <div>
                    <div className="flex items-start gap-2.5">
                      <Icon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3563]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-base font-bold leading-snug text-[#0F172A]">
                        {item.plainTitle}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.plainSummary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3">
                    <span className="text-xs font-medium text-[#64748B]">
                      {item.code} · {item.channel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected({ kind: 'ptp', item })}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 text-sm font-semibold text-[#0B3563] transition-colors hover:bg-[#F1F5F9]"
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
            className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6"
          >
            {siteConfig.services.analysisMaps.map((item, idx) => {
              const Icon =
                MAP_ICONS[item.id as keyof typeof MAP_ICONS] ?? MapIcon;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-colors duration-150 hover:border-[#94A3B8] ${cardSpan(idx)}`}
                >
                  <div>
                    <div className="flex items-start gap-2.5">
                      <Icon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3563]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-base font-bold leading-snug text-[#0F172A]">
                        {item.plainTitle}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.plainSummary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3">
                    <span className="text-xs font-medium text-[#64748B]">
                      Peta Analisis
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected({ kind: 'peta', item })}
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2.5 text-sm font-semibold text-[#0B3563] transition-colors hover:bg-[#F1F5F9]"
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

      {/* Clean Accessible Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#072445]/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={modalTitleId}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-[#E2E8F0] bg-white shadow-ambient-lg sm:rounded-2xl"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-white px-5 py-4 sm:px-6 sm:py-5">
                <div>
                  <p className="text-xs font-semibold text-[#64748B]">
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
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup jendela detail"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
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
                        <h4 className="font-display text-sm font-bold text-[#0B3563]">
                          Perbandingan Wilayah Berusaha di Kota Banjarmasin
                        </h4>
                        <div className="mt-3 overflow-hidden rounded-xl border border-[#E2E8F0]">
                          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                            {selected.item.comparison.map((comp) => {
                              const isExempt = comp.tone === 'exempt';
                              return (
                                <div
                                  key={comp.id}
                                  className="bg-[#F8FAFC] p-4 sm:p-5"
                                >
                                  <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                      isExempt
                                        ? 'bg-[#DCFCE7] text-[#166534]'
                                        : 'bg-[#0B3563] text-white'
                                    }`}
                                  >
                                    {isExempt ? 'Tanpa PTP (Otomatis)' : 'Wajib PTP.01'}
                                  </span>
                                  <h5 className="mt-2.5 font-display text-sm font-bold text-[#0F172A]">
                                    {comp.title}
                                  </h5>
                                  <p className="mt-1 text-xs text-[#64748B]">
                                    {comp.regulation}
                                  </p>
                                  <p className="mt-2.5 text-xs font-semibold text-[#0B3563]">
                                    {comp.ptpRequired}
                                  </p>
                                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#334155]">
                                    {comp.highlights.map((line) => (
                                      <li key={line} className="flex items-start gap-2">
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
                      <strong className="text-[#0F172A]">Manfaat operasional:</strong>{' '}
                      {selected.item.usage}
                    </p>
                  </>
                )}

                <div className="flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-[#334155] hover:bg-[#F8FAFC]"
                  >
                    Tutup
                  </button>
                  <a
                    href="#cek-syarat"
                    onClick={() => setSelected(null)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-semibold text-white hover:bg-[#072445]"
                  >
                    <span>Cek Syarat Layanan</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
