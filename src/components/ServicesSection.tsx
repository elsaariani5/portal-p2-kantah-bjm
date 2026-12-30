import { useEffect, useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  siteConfig,
  type AnalysisMapItem,
  type PtpServiceItem,
} from '../data/siteConfig';

type ModalSelection =
  | { kind: 'ptp'; item: PtpServiceItem }
  | { kind: 'peta'; item: AnalysisMapItem }
  | null;

const SWIPE_THRESHOLD = 45;

/**
 * Interactive Split-View Feature App Panel:
 * Inspired by 21st.dev #10473 ("Vertical Tabs" by @0xUrvish) and #27081 ("Feature Tab Switcher" by @mohammadshehadeh).
 * - Desktop: 2-column Split-View with numbered interactive rail on the left (solid Deep Navy active state)
 *   and live dynamic detail panel on the right, including inline segmented toggle for
 *   Kawasan Perkotaan Banjarmasin (PKKPR) vs KPE Mantuil (KKKPR).
 * - Mobile: Thumb-friendly tabbed & swipeable app card with single-hand navigation.
 * Zero colored icon boxes, zero generic card grids.
 */
export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<'ptp' | 'peta'>('ptp');
  const [activePtpIndex, setActivePtpIndex] = useState<number>(0);
  const [activeMapIndex, setActiveMapIndex] = useState<number>(0);
  const [comparisonRegionId, setComparisonRegionId] = useState<
    'perkotaan-bjm' | 'kpe-mantuil'
  >('perkotaan-bjm');
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const categoryPillId = useId();
  const regionPillId = useId();
  const modalTitleId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const ptpItems = siteConfig.services.ptpItems;
  const mapItems = siteConfig.services.analysisMaps;
  const currentPtp = ptpItems[activePtpIndex] ?? ptpItems[0];
  const currentMap = mapItems[activeMapIndex] ?? mapItems[0];

  const activeComparison =
    currentPtp.comparison?.find((c) => c.id === comparisonRegionId) ??
    currentPtp.comparison?.[0];

  // Open/close native <dialog> modal
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalSelection) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modalSelection]);

  // Native <dialog> close sync + Safari light-dismiss fallback (Modern Web Guidance)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setModalSelection(null);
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

  const stepActiveIndex = (delta: number) => {
    if (activeCategory === 'ptp') {
      setActivePtpIndex((prev) => (prev + delta + ptpItems.length) % ptpItems.length);
    } else {
      setActiveMapIndex((prev) => (prev + delta + mapItems.length) % mapItems.length);
    }
  };

  const handleMobileDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD) {
      stepActiveIndex(1);
    } else if (info.offset.x > SWIPE_THRESHOLD) {
      stepActiveIndex(-1);
    }
  };

  const activeListLength =
    activeCategory === 'ptp' ? ptpItems.length : mapItems.length;
  const activeIdx = activeCategory === 'ptp' ? activePtpIndex : activeMapIndex;

  return (
    <section
      id="layanan"
      className="no-print border-y border-[#E6E2D8] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Category Segmented Switcher */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
              {siteConfig.services.heading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569] sm:text-base">
              {siteConfig.services.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Kategori Layanan Seksi P2"
            className="inline-grid w-full grid-cols-1 gap-1 rounded-2xl border border-[#E2E8F0] bg-[#F8F7F4] p-1 sm:w-auto sm:grid-cols-2"
          >
            {siteConfig.services.tabs.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`service-cat-${tab.id}`}
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative isolate min-h-[44px] rounded-xl px-4 text-sm font-bold transition-colors duration-150 ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#334155] hover:text-[#0B3563]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`service-cat-pill-${categoryPillId}`}
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 430, damping: 34 }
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

        {/* Mobile Thumb-Friendly Horizontal Selector Strip (< 1024px) */}
        <div className="mt-7 lg:hidden">
          <div
            role="tablist"
            aria-label="Pilih rincian layanan"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-2"
          >
            {activeCategory === 'ptp'
              ? ptpItems.map((item, idx) => {
                  const selected = idx === activePtpIndex;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePtpIndex(idx)}
                      className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-extrabold transition-colors ${
                        selected
                          ? 'border-[#0B3563] bg-[#0B3563] text-white'
                          : 'border-[#DCE3EC] bg-[#F8F7F4] text-[#334155]'
                      }`}
                    >
                      <span
                        className={`tabular-nums ${
                          selected ? 'text-[#F5B800]' : 'text-[#475569]'
                        }`}
                      >
                        {item.stepNum}
                      </span>
                      <span>{item.code}</span>
                    </button>
                  );
                })
              : mapItems.map((item, idx) => {
                  const selected = idx === activeMapIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveMapIndex(idx)}
                      className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-extrabold transition-colors ${
                        selected
                          ? 'border-[#0B3563] bg-[#0B3563] text-white'
                          : 'border-[#DCE3EC] bg-[#F8F7F4] text-[#334155]'
                      }`}
                    >
                      <span
                        className={`tabular-nums ${
                          selected ? 'text-[#F5B800]' : 'text-[#475569]'
                        }`}
                      >
                        {item.stepNum}
                      </span>
                      <span>{item.plainTitle}</span>
                    </button>
                  );
                })}
          </div>
        </div>

        {/* Desktop 2-Column Split-View + Mobile Swipeable Interactive Detail Panel */}
        <div className="mt-4 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-12 lg:items-start">
          {/* Desktop Left Rail: Numbered Selectable Service List */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={
              activeCategory === 'ptp'
                ? 'Daftar 5 Layanan Utama PTP'
                : 'Daftar 5 Peta Analisis'
            }
            className="hidden flex-col gap-2 lg:col-span-5 lg:flex"
          >
            {activeCategory === 'ptp'
              ? ptpItems.map((item, idx) => {
                  const isSelected = idx === activePtpIndex;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePtpIndex(idx)}
                      className={`group flex w-full items-start justify-between gap-3 rounded-2xl border px-4 py-4 text-left transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#0B3563] bg-[#0B3563] text-white shadow-sheet'
                          : 'border-[#E6E2D8] bg-[#F8F7F4] text-[#0F172A] hover:border-[#94A3B8] hover:bg-[#EEF2F6]'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span
                          className={`tabular-nums mt-0.5 font-display text-sm font-extrabold ${
                            isSelected ? 'text-[#F5B800]' : 'text-[#475569]'
                          }`}
                        >
                          {item.stepNum}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-display text-[15px] font-extrabold leading-snug">
                            {item.title}
                          </span>
                          <span
                            className={`mt-1 block text-xs font-medium ${
                              isSelected ? 'text-[#D6E5F5]' : 'text-[#475569]'
                            }`}
                          >
                            {item.code} · {item.channel}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                          isSelected
                            ? 'translate-x-0.5 text-[#F5B800]'
                            : 'text-[#94A3B8] group-hover:translate-x-0.5 group-hover:text-[#0B3563]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })
              : mapItems.map((item, idx) => {
                  const isSelected = idx === activeMapIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveMapIndex(idx)}
                      className={`group flex w-full items-start justify-between gap-3 rounded-2xl border px-4 py-4 text-left transition-colors duration-150 ${
                        isSelected
                          ? 'border-[#0B3563] bg-[#0B3563] text-white shadow-sheet'
                          : 'border-[#E6E2D8] bg-[#F8F7F4] text-[#0F172A] hover:border-[#94A3B8] hover:bg-[#EEF2F6]'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span
                          className={`tabular-nums mt-0.5 font-display text-sm font-extrabold ${
                            isSelected ? 'text-[#F5B800]' : 'text-[#475569]'
                          }`}
                        >
                          {item.stepNum}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-display text-[15px] font-extrabold leading-snug">
                            {item.plainTitle}
                          </span>
                          <span
                            className={`mt-1 block text-xs font-medium ${
                              isSelected ? 'text-[#D6E5F5]' : 'text-[#475569]'
                            }`}
                          >
                            {item.subtitle}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                          isSelected
                            ? 'translate-x-0.5 text-[#F5B800]'
                            : 'text-[#94A3B8] group-hover:translate-x-0.5 group-hover:text-[#0B3563]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
          </div>

          {/* Right Dynamic Detail Panel (Also Swipeable on Mobile) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeCategory === 'ptp' ? (
                <motion.article
                  key={`ptp-${currentPtp.code}`}
                  drag={reduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.14}
                  onDragEnd={handleMobileDragEnd}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl border border-[#DCE3EC] bg-[#F8F7F4] p-5 sm:p-7 lg:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#0B3563]">
                      <span className="tabular-nums rounded-full bg-[#0B3563] px-2.5 py-0.5 text-[#F5B800]">
                        {currentPtp.code}
                      </span>
                      <span className="text-[#475569]">
                        {currentPtp.shortLabel}
                      </span>
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                        currentPtp.channel === 'Online (OSS-RBA)'
                          ? 'bg-[#0F766E] text-white'
                          : 'bg-[#E2E8F0] text-[#0F172A]'
                      }`}
                    >
                      {currentPtp.channel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-[#0B3563] sm:text-2xl">
                    {currentPtp.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">
                    {currentPtp.summary}
                  </p>

                  <p className="mt-3 text-sm text-[#475569]">
                    <strong className="font-bold text-[#0F172A]">
                      Sasaran layanan:
                    </strong>{' '}
                    {currentPtp.scope}
                  </p>

                  {/* Inline Segmented Comparison Toggle for PTP.01 (Kawasan Perkotaan vs KPE Mantuil) */}
                  {currentPtp.comparison && activeComparison && (
                    <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                      <p className="text-xs font-extrabold text-[#0B3563]">
                        Perbandingan Wilayah Berusaha di Kota Banjarmasin
                      </p>

                      <div
                        role="tablist"
                        aria-label="Perbandingan wilayah berusaha"
                        className="mt-2.5 inline-grid w-full grid-cols-1 gap-1 rounded-xl border border-[#DCE3EC] bg-white p-1 sm:grid-cols-2"
                      >
                        {currentPtp.comparison.map((comp) => {
                          const selected = comp.id === activeComparison.id;
                          return (
                            <button
                              key={comp.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => setComparisonRegionId(comp.id)}
                              className={`relative isolate min-h-[42px] rounded-lg px-3.5 text-xs font-extrabold transition-colors sm:text-sm ${
                                selected
                                  ? 'text-white'
                                  : 'text-[#334155] hover:text-[#0B3563]'
                              }`}
                            >
                              {selected && (
                                <motion.span
                                  layoutId={`ptp-region-pill-${regionPillId}`}
                                  aria-hidden="true"
                                  transition={
                                    reduceMotion
                                      ? { duration: 0 }
                                      : {
                                          type: 'spring',
                                          stiffness: 430,
                                          damping: 34,
                                        }
                                  }
                                  className={`absolute inset-0 -z-10 rounded-lg ${
                                    comp.tone === 'exempt'
                                      ? 'bg-[#0F766E]'
                                      : 'bg-[#0B3563]'
                                  }`}
                                />
                              )}
                              <span>{comp.tabLabel}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-sm font-extrabold text-[#0F172A]">
                            {activeComparison.title}
                          </h4>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                              activeComparison.tone === 'exempt'
                                ? 'bg-[#DCFCE7] text-[#166534]'
                                : 'bg-[#FEF3C7] text-[#92400E]'
                            }`}
                          >
                            {activeComparison.tone === 'exempt'
                              ? 'Tanpa PTP (Otomatis)'
                              : 'Wajib PTP.01'}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#475569]">
                          {activeComparison.regulation}
                        </p>
                        <ul className="space-y-1.5 pt-1 text-sm leading-relaxed text-[#334155]">
                          {activeComparison.highlights.map((line) => (
                            <li key={line} className="flex items-start gap-2">
                              <CheckCircle2
                                className="mt-1 h-4 w-4 shrink-0 text-[#0F766E]"
                                aria-hidden="true"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Panel Actions */}
                  <div className="mt-6 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href="#cek-syarat"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0B3563] px-5 text-sm font-bold text-white transition-colors hover:bg-[#08274B]"
                      >
                        <span>Cek Syarat Layanan</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          setModalSelection({ kind: 'ptp', item: currentPtp })
                        }
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-4.5 text-sm font-bold text-[#0B3563] transition-colors hover:border-[#0B3563]"
                      >
                        Lihat Detail Lengkap
                      </button>
                    </div>

                    {/* Mobile Swipe Stepper Controls */}
                    <div className="flex items-center justify-between gap-2 pt-2 lg:hidden">
                      <span className="tabular-nums text-xs font-bold text-[#475569]">
                        Layanan {activeIdx + 1} dari {activeListLength} · geser
                        kartu
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepActiveIndex(-1)}
                          aria-label="Layanan sebelumnya"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0B3563]"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepActiveIndex(1)}
                          aria-label="Layanan berikutnya"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0B3563]"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ) : (
                <motion.article
                  key={`peta-${currentMap.id}`}
                  drag={reduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.14}
                  onDragEnd={handleMobileDragEnd}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl border border-[#DCE3EC] bg-[#F8F7F4] p-5 sm:p-7 lg:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tabular-nums rounded-full bg-[#0B3563] px-3 py-0.5 text-xs font-extrabold text-[#F5B800]">
                      Peta {currentMap.stepNum} / 05
                    </span>
                    <span className="text-xs font-bold text-[#475569]">
                      {currentMap.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-[#0B3563] sm:text-2xl">
                    {currentMap.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">
                    {currentMap.benefit}
                  </p>

                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <p className="text-xs font-extrabold text-[#0B3563]">
                      Kegunaan Operasional
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                      {currentMap.usage}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href="#cek-syarat"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0B3563] px-5 text-sm font-bold text-white transition-colors hover:bg-[#08274B]"
                      >
                        <span>Cek Syarat Layanan</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setModalSelection({ kind: 'peta', item: currentMap })
                        }
                        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-4.5 text-sm font-bold text-[#0B3563] transition-colors hover:border-[#0B3563]"
                      >
                        Lihat Detail Lengkap
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 lg:hidden">
                      <span className="tabular-nums text-xs font-bold text-[#475569]">
                        Peta {activeIdx + 1} dari {activeListLength} · geser
                        kartu
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepActiveIndex(-1)}
                          aria-label="Peta sebelumnya"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0B3563]"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepActiveIndex(1)}
                          aria-label="Peta berikutnya"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0B3563]"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Native HTML <dialog> Detail Modal (Modern Web Guidance) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={modalTitleId}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto max-h-[88dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-3xl border border-[#DCE3EC] bg-white p-0 text-[#0F172A] shadow-hero"
      >
        {modalSelection && (
          <div>
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-white px-5 py-4 sm:px-6 sm:py-5">
              <div>
                <p className="text-xs font-bold text-[#475569]">
                  {modalSelection.kind === 'ptp'
                    ? `${modalSelection.item.code} · ${modalSelection.item.channel}`
                    : modalSelection.item.subtitle}
                </p>
                <h3
                  id={modalTitleId}
                  className="mt-1 font-display text-lg font-extrabold text-[#0B3563] sm:text-xl"
                >
                  {modalSelection.item.title}
                </h3>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Tutup jendela detail"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#334155] transition-colors hover:bg-[#EEF2F6] hover:text-[#0F172A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {modalSelection.kind === 'ptp' ? (
                <>
                  <p className="text-[15px] leading-relaxed text-[#334155]">
                    {modalSelection.item.summary}
                  </p>
                  <p className="text-sm text-[#475569]">
                    <strong className="text-[#0F172A]">Sasaran layanan:</strong>{' '}
                    {modalSelection.item.scope}
                  </p>

                  {modalSelection.item.comparison && (
                    <div className="border-t border-[#E2E8F0] pt-5">
                      <h4 className="font-display text-sm font-extrabold text-[#0B3563]">
                        Perbandingan Lengkap Wilayah Berusaha Banjarmasin
                      </h4>
                      <div className="mt-3 grid grid-cols-1 divide-y divide-[#DCE3EC] overflow-hidden rounded-2xl border border-[#DCE3EC] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                        {modalSelection.item.comparison.map((comp) => {
                          const isExempt = comp.tone === 'exempt';
                          return (
                            <div
                              key={comp.id}
                              className={
                                isExempt
                                  ? 'bg-[#F0FDF4] p-4 sm:p-5'
                                  : 'bg-[#F8FAFC] p-4 sm:p-5'
                              }
                            >
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                                  isExempt
                                    ? 'bg-[#0F766E] text-white'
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
                  )}
                </>
              ) : (
                <>
                  <p className="text-[15px] leading-relaxed text-[#334155]">
                    {modalSelection.item.benefit}
                  </p>
                  <p className="border-t border-[#E2E8F0] pt-4 text-sm text-[#475569]">
                    <strong className="text-[#0F172A]">
                      Manfaat operasional:
                    </strong>{' '}
                    {modalSelection.item.usage}
                  </p>
                </>
              )}

              <div className="flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:justify-end">
                <form method="dialog">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-5 text-sm font-bold text-[#334155] hover:bg-[#F8F7F4] sm:w-auto"
                  >
                    Tutup
                  </button>
                </form>
                <a
                  href="#cek-syarat"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0B3563] px-5 text-sm font-bold text-white hover:bg-[#08274B]"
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
