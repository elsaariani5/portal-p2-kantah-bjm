import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  FileCheck2,
  Globe,
  Landmark,
  Layers,
  Map as MapIcon,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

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

const BENTO_SPRING = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1] as const,
};

/**
 * Bento layout adapted from 21st.dev component #9205 ("Bento Grid" by @lavikatiyar)
 * with Framer Motion Animated Sliding Tabs, strictly re-themed to ATR/BPN Light Mode.
 */
export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<'ptp' | 'peta'>('ptp');
  const tabPillId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const ptpPrimary = siteConfig.services.ptpItems[0];
  const ptpOthers = siteConfig.services.ptpItems.slice(1);
  const maps = siteConfig.services.analysisMaps;

  return (
    <section
      id="layanan"
      className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-20"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.services.heading}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base text-[#475569]">
            {siteConfig.services.description}
          </p>
        </div>

        {/* Animated Sliding Tabs */}
        <div
          role="tablist"
          aria-label="Kategori Layanan Seksi P2"
          className="inline-grid w-full grid-cols-1 gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-ambient sm:w-auto sm:grid-cols-2"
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
                className={`relative isolate min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                  isSelected ? 'text-white' : 'text-[#334155] hover:text-[#0B3563]'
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
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={BENTO_SPRING}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12"
          >
            {/* Featured Bento Card: PTP.01 with KPE Mantuil vs Kawasan Perkotaan Comparison */}
            <article className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-ambient md:col-span-12">
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B3563] text-[#F5B800]">
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#0B3563] px-2.5 py-0.5 font-display text-xs font-bold tracking-wide text-white">
                          {ptpPrimary.code}
                        </span>
                        <span className="rounded-md bg-[#FEF8E6] px-2.5 py-0.5 text-xs font-semibold text-[#8C6300]">
                          {ptpPrimary.channel}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                        {ptpPrimary.title}
                      </h3>
                    </div>
                  </div>
                  <a
                    href="#cek-syarat"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0B3563] transition-colors hover:bg-[#EDF3FA]"
                  >
                    Cek Status Wilayah Anda
                  </a>
                </div>

                <p className="mt-3 max-w-[72ch] text-[15px] leading-relaxed text-[#475569]">
                  {ptpPrimary.summary}
                </p>
              </div>

              {/* Direct side-by-side comparison — flush split zones, zero nested cards */}
              {ptpPrimary.comparison && (
                <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] md:grid-cols-2 md:divide-x md:divide-y-0">
                  {ptpPrimary.comparison.map((comp) => {
                    const isExempt = comp.tone === 'exempt';
                    return (
                      <div
                        key={comp.id}
                        className={`p-6 sm:p-7 ${
                          isExempt ? 'bg-[#F0FDF4]/85' : 'bg-[#EDF3FA]/85'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-[#0F172A]">
                            {comp.title}
                          </h4>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${
                              isExempt
                                ? 'bg-[#DCFCE7] text-[#166534]'
                                : 'bg-[#0B3563] text-white'
                            }`}
                          >
                            {isExempt ? 'Tanpa PTP (Otomatis)' : 'Wajib PTP.01'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs font-medium text-[#475569]">
                          Dasar: {comp.regulation}
                        </p>
                        <p className="mt-3 text-sm font-semibold text-[#0B3563]">
                          {comp.ptpRequired}
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-[#334155]">
                          {comp.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isExempt ? 'text-[#15803D]' : 'text-[#0B3563]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              )}
            </article>

            {/* Remaining 4 PTP Cards in Asymmetric Bento Grid */}
            {ptpOthers.map((item, idx) => {
              const Icon =
                PTP_ICONS[item.code as keyof typeof PTP_ICONS] ?? FileCheck2;
              const colSpan =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : idx === 2
                      ? 'md:col-span-5'
                      : 'md:col-span-7';

              return (
                <article
                  key={item.code}
                  className={`flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-ambient transition-colors duration-150 hover:border-[#94A3B8] ${colSpan}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#EDF3FA] px-2.5 py-0.5 font-display text-xs font-bold text-[#0B3563]">
                          {item.code}
                        </span>
                        <span className="text-xs font-medium text-[#475569]">
                          {item.channel}
                        </span>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#0B3563]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-lg font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
                      {item.summary}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#F1F5F9] pt-3.5 text-xs font-medium text-[#334155]">
                    {item.scope}
                  </p>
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
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={BENTO_SPRING}
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12"
          >
            {maps.map((mapItem, idx) => {
              const Icon =
                MAP_ICONS[mapItem.id as keyof typeof MAP_ICONS] ?? MapIcon;
              const spanClass =
                idx === 3
                  ? 'md:col-span-7 bg-[#0B3563] text-white border-[#0B3563]'
                  : idx === 0 || idx === 1
                    ? 'md:col-span-6 bg-white text-[#0F172A] border-[#E2E8F0]'
                    : idx === 2
                      ? 'md:col-span-5 bg-white text-[#0F172A] border-[#E2E8F0]'
                      : 'md:col-span-12 bg-white text-[#0F172A] border-[#E2E8F0]';
              const isHighlighted = idx === 3;

              return (
                <article
                  key={mapItem.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 shadow-ambient ${spanClass}`}
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <Icon
                        className={`mt-1 h-5 w-5 shrink-0 ${
                          isHighlighted ? 'text-[#F5B800]' : 'text-[#0B3563]'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <span
                          className={`block text-xs font-semibold ${
                            isHighlighted ? 'text-[#F5B800]' : 'text-[#475569]'
                          }`}
                        >
                          {mapItem.subtitle}
                        </span>
                        <h3
                          className={`mt-1 font-display text-lg font-bold ${
                            isHighlighted ? 'text-white' : 'text-[#0F172A]'
                          }`}
                        >
                          {mapItem.title}
                        </h3>
                      </div>
                    </div>
                    <p
                      className={`mt-3 text-[15px] leading-relaxed ${
                        isHighlighted ? 'text-[#DCE8F7]' : 'text-[#475569]'
                      }`}
                    >
                      {mapItem.benefit}
                    </p>
                  </div>

                  <p
                    className={`mt-5 border-t pt-3.5 text-xs font-medium ${
                      isHighlighted
                        ? 'border-white/15 text-[#E2EEF9]'
                        : 'border-[#F1F5F9] text-[#334155]'
                    }`}
                  >
                    Manfaat utama: {mapItem.usage}
                  </p>
                </article>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
