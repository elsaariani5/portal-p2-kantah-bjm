import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  calculateWorkingDaysEstimate,
  getTodayInputValue,
} from '../utils/witaStatus';

const ICON_SWAP = { type: 'spring' as const, duration: 0.28, bounce: 0 };
const LINE_MS = 240;
const STAGGER_MS = 110;
const ARRIVE_MS = 150;
const TAIL_LAG = 0.12;
const INCH_EASE = [0.77, 0, 0.175, 1] as const;
const HALO = 24;

function StepSwap({
  visible,
  delay,
  reduceMotion,
  children,
}: {
  visible: boolean;
  delay: number;
  reduceMotion: boolean;
  children: React.ReactNode;
}) {
  const hidden = reduceMotion
    ? { opacity: 0 }
    : { scale: 0.25, opacity: 0, filter: 'blur(4px)' };
  return (
    <motion.span
      className="col-start-1 row-start-1 grid place-items-center"
      initial={false}
      animate={
        visible ? { scale: 1, opacity: 1, filter: 'blur(0px)' } : hidden
      }
      transition={{ ...ICON_SWAP, delay: delay / 1000 }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Solid Deep Navy (#0B3563) Workflow & 10-Working-Day Calculator Section:
 * Implements the authentic horizontal interactive Progress Stepper adapted from
 * 21st.dev #51235 ("Progress stepper" by @xevrion — inchworm clip-path halo,
 * directional staggered Gold connector fills, blur-scale numeral→check Swap)
 * paired with a solid crisp #FFFFFF Calculator card and solid matte #08274B info strip.
 * Zero translucent glass/neon overlays, zero colored icon tiles.
 */
export function WorkflowSection() {
  const [mode, setMode] = useState<'online' | 'loket'>('online');
  const [current, setCurrent] = useState<number>(0);
  const [move, setMove] = useState({ from: 0, to: 0 });
  const [paidDate, setPaidDate] = useState<string>(() => getTodayInputValue());

  const pillId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const steps =
    mode === 'online'
      ? siteConfig.workflow.onlineSteps
      : siteConfig.workflow.loketSteps;
  const n = steps.length;
  const last = n - 1;

  if (move.to !== current) {
    setMove({ from: move.to, to: current });
  }
  const { from } = move;

  const head = useMotionValue(current);
  const tail = useMotionValue(current);
  const runs = useRef<AnimationPlaybackControls[]>([]);
  const prev = useRef(current);

  useEffect(() => {
    const start = prev.current;
    prev.current = current;
    if (start === current) return;
    runs.current.forEach((r) => r.stop());
    if (reduceMotion) {
      head.jump(current);
      tail.jump(current);
      return;
    }
    const travel =
      ((Math.abs(current - start) - 1) * STAGGER_MS + LINE_MS) / 1000;
    runs.current = [
      animate(head, current, { duration: travel, ease: INCH_EASE }),
      animate(tail, current, {
        duration: travel,
        ease: INCH_EASE,
        delay: TAIL_LAG,
      }),
    ];
  }, [current, reduceMotion, head, tail]);

  useEffect(() => () => runs.current.forEach((r) => r.stop()), []);

  const haloClip = useTransform([head, tail], ([h, t]: number[]) => {
    const lo = ((Math.min(h, t) + 0.5) / n) * 100;
    const hi = ((Math.max(h, t) + 0.5) / n) * 100;
    return `inset(0 calc(${100 - hi}% - ${HALO}px) 0 calc(${lo}% - ${HALO}px) round ${HALO}px)`;
  });

  const lineDelay = (k: number) => {
    if (reduceMotion) return 0;
    if (current > from && k >= from && k < current) {
      return (k - from) * STAGGER_MS;
    }
    if (current < from && k >= current && k < from) {
      return (from - 1 - k) * STAGGER_MS;
    }
    return 0;
  };

  const stepDelay = (j: number) => {
    if (reduceMotion) return 0;
    if (current > from && j > from && j <= current) {
      return (j - 1 - from) * STAGGER_MS + ARRIVE_MS;
    }
    if (current < from && j >= current && j < from) {
      return (from - 1 - j) * STAGGER_MS + ARRIVE_MS;
    }
    return 0;
  };

  const activeStep = steps[current] ?? steps[0];

  const estimate = useMemo(
    () => calculateWorkingDaysEstimate(paidDate, 10),
    [paidDate],
  );

  const handleModeChange = (nextMode: 'online' | 'loket') => {
    setMode(nextMode);
    setCurrent(0);
    head.jump(0);
    tail.jump(0);
    prev.current = 0;
  };

  return (
    <section
      id="alur"
      className="no-print bg-[#0B3563] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Solid Mode Switcher */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {siteConfig.workflow.heading}
            </h2>
            <p className="mt-2 max-w-[58ch] text-[15px] text-[#D6E5F5] sm:text-base">
              {siteConfig.workflow.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Jalur Pengajuan Layanan"
            className="inline-grid w-full grid-cols-2 gap-1 rounded-full border border-[#1E4F87] bg-[#08274B] p-1 sm:w-auto"
          >
            {siteConfig.workflow.modes.map((item) => {
              const selected = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleModeChange(item.id)}
                  className={`relative isolate min-h-[44px] rounded-full px-5 text-xs font-extrabold transition-colors duration-150 sm:text-sm ${
                    selected
                      ? 'text-[#071A30]'
                      : 'text-[#D6E5F5] hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`workflow-mode-${pillId}`}
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 430, damping: 34 }
                      }
                      className="absolute inset-0 -z-10 rounded-full bg-[#F5B800]"
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Layout: Horizontal Progress Stepper + Solid White Calculator */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Horizontal Progress Stepper (01–05) on Desktop / Vertical on Mobile */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#1E4F87] bg-[#08274B] p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#1A4578] pb-4">
                <div>
                  <h3 className="font-display text-sm font-extrabold text-white sm:text-base">
                    {mode === 'online'
                      ? 'Alur Pengajuan Online lewat OSS-RBA'
                      : 'Alur Pengajuan di Loket Kantor Pertanahan'}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#B5CEE8]">
                    {mode === 'online'
                      ? siteConfig.workflow.onlineSubtitle
                      : siteConfig.workflow.loketSubtitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#F5B800] px-3 py-0.5 text-xs font-extrabold text-[#071A30]">
                  {mode === 'online' ? 'PTP.01' : 'PTP.02 – PTP.05'}
                </span>
              </div>

              {/* Desktop / Tablet Horizontal Interactive Stepper (21st.dev #51235) */}
              <div className="mt-7 hidden sm:block">
                <ol
                  aria-label="Tahapan Layanan PTP"
                  className="relative grid grid-cols-5"
                >
                  {/* Animated clip-path inchworm halo behind active circle */}
                  <motion.span
                    aria-hidden="true"
                    style={{ clipPath: haloClip }}
                    className="pointer-events-none absolute inset-x-0 -top-1 h-12 bg-[#16487D]"
                  />

                  {steps.map((step, j) => {
                    const isCompleted = j < current;
                    const isCurrent = j === current;
                    const delay = stepDelay(j);
                    return (
                      <li
                        key={step.step}
                        aria-current={isCurrent ? 'step' : undefined}
                        className="relative flex flex-col items-center"
                      >
                        {/* Animated Gold Connector Bar to next node */}
                        {j < last && (
                          <span
                            aria-hidden="true"
                            className="absolute top-[19px] right-[calc(-50%+26px)] left-[calc(50%+26px)] h-0.5 overflow-hidden rounded-full bg-[#1E4F87]"
                          >
                            <span
                              className={`absolute inset-0 origin-left rounded-full bg-[#F5B800] transition-transform ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none ${
                                j < current ? 'scale-x-100' : 'scale-x-0'
                              }`}
                              style={{
                                transitionDuration: `${LINE_MS}ms`,
                                transitionDelay: `${lineDelay(j)}ms`,
                              }}
                            />
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => setCurrent(j)}
                          className="group relative z-10 flex flex-col items-center gap-2.5 text-center focus-visible:outline-none"
                        >
                          <span
                            className={`tabular-nums relative grid h-10 w-10 place-items-center rounded-full border-2 font-display text-sm font-extrabold transition-[background-color,color,border-color] duration-200 ${
                              isCurrent || isCompleted
                                ? 'border-[#F5B800] bg-[#F5B800] text-[#071A30]'
                                : 'border-[#33649B] bg-[#0B3563] text-[#D6E5F5] group-hover:border-[#F5B800]'
                            }`}
                            style={{ transitionDelay: `${delay}ms` }}
                          >
                            <StepSwap
                              visible={!isCompleted}
                              delay={delay}
                              reduceMotion={reduceMotion}
                            >
                              {step.code}
                            </StepSwap>
                            <StepSwap
                              visible={isCompleted}
                              delay={delay}
                              reduceMotion={reduceMotion}
                            >
                              <svg
                                viewBox="0 0 16 16"
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2.5}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="m3.5 8.5 3 3 6-7" />
                              </svg>
                            </StepSwap>
                          </span>

                          <span
                            className={`text-xs font-bold leading-tight transition-colors ${
                              isCurrent
                                ? 'text-[#F5B800]'
                                : isCompleted
                                  ? 'text-white'
                                  : 'text-[#B5CEE8] group-hover:text-white'
                            }`}
                          >
                            {step.shortTitle}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                {/* Active Step Detail Readout Panel (Solid Matte Navy) */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${mode}-${activeStep.step}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-7 border-t border-[#1A4578] pt-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="tabular-nums font-display text-4xl font-extrabold leading-none text-[#F5B800]">
                        {activeStep.code}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#B5CEE8]">
                          {activeStep.actor}
                        </p>
                        <h4 className="mt-1 font-display text-xl font-extrabold text-white">
                          {activeStep.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#E2ECF7]">
                          {activeStep.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#1A4578] pt-4">
                      <button
                        type="button"
                        aria-disabled={current === 0}
                        onClick={() => current > 0 && setCurrent((c) => c - 1)}
                        className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#2C619B] bg-[#0B3563] px-4 text-xs font-bold text-white transition-colors ${
                          current === 0
                            ? 'cursor-not-allowed opacity-45'
                            : 'hover:border-[#F5B800]'
                        }`}
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        <span>Sebelumnya</span>
                      </button>

                      <span className="tabular-nums text-xs font-bold text-[#B5CEE8]">
                        Tahap {current + 1} dari {steps.length}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setCurrent((c) => (c === last ? 0 : c + 1))
                        }
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#F5B800] px-4 text-xs font-extrabold text-[#071A30] transition-colors hover:bg-[#E0A800]"
                      >
                        <span>
                          {current === last
                            ? 'Ulang dari 01'
                            : 'Tahap Berikutnya'}
                        </span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Mobile Compact Vertical Interactive Stepper (< 640px) */}
              <ol
                aria-label="Tahapan Layanan PTP"
                className="mt-5 space-y-2.5 sm:hidden"
              >
                {steps.map((step, idx) => {
                  const isActive = idx === current;
                  return (
                    <li key={step.step}>
                      <button
                        type="button"
                        onClick={() => setCurrent(idx)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-colors ${
                          isActive
                            ? 'border-[#F5B800] bg-[#0B3563]'
                            : 'border-[#1A4578] bg-[#08274B]'
                        }`}
                      >
                        <span
                          className={`tabular-nums mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold ${
                            isActive
                              ? 'bg-[#F5B800] text-[#071A30]'
                              : 'border border-[#33649B] bg-[#0B3563] text-[#D6E5F5]'
                          }`}
                        >
                          {step.code}
                        </span>
                        <div className="min-w-0 flex-1">
                          <span className="block font-display text-sm font-extrabold text-white">
                            {step.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#B5CEE8]">
                            {step.actor}
                          </span>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#E2ECF7]">
                            {step.description}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Right: Crisp Solid White Calculator Card (#FFFFFF) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl bg-white text-[#0F172A] shadow-hero">
              <div className="border-b border-[#E2E8F0] p-5 sm:p-6">
                <h3 className="font-display text-lg font-extrabold text-[#0B3563]">
                  {siteConfig.workflow.calculator.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                  {siteConfig.workflow.calculator.subtitle}
                </p>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="pnbp-paid-date"
                    className="text-xs font-extrabold text-[#0F172A]"
                  >
                    {siteConfig.workflow.calculator.inputLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => setPaidDate(getTodayInputValue())}
                    className="min-h-[34px] rounded-full px-3 text-xs font-bold text-[#0B3563] transition-colors hover:bg-[#EEF2F6]"
                  >
                    Gunakan hari ini
                  </button>
                </div>

                <input
                  id="pnbp-paid-date"
                  type="date"
                  value={paidDate}
                  onChange={(e) => setPaidDate(e.target.value)}
                  className="tabular-nums mt-2 min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8F7F4] px-4 text-sm font-bold text-[#0F172A] focus:border-[#0B3563] focus:bg-white"
                />
              </div>

              {estimate ? (
                <div className="border-t border-[#DCE3EC] bg-[#EEF2F6] p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F766E]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Perkiraan selesai (maks. 10 hari kerja)</span>
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#0B3563]">
                    {estimate.endDateFormatted}
                  </p>
                  <p className="tabular-nums mt-2 text-xs leading-relaxed text-[#334155]">
                    Total <strong>{estimate.calendarDays} hari kalender</strong>{' '}
                    ({estimate.weekendDaysSkipped} hari Sabtu/Minggu dilewati).
                  </p>
                  <p className="mt-2.5 border-t border-[#DCE3EC] pt-2.5 text-xs text-[#475569]">
                    {siteConfig.workflow.calculator.disclaimer}
                  </p>
                </div>
              ) : (
                <p className="border-t border-[#FECACA] bg-[#FEF2F2] px-5 py-4 text-xs font-bold text-[#991B1B] sm:px-6">
                  Pilih tanggal pelunasan PNBP yang valid untuk menghitung
                  estimasi.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 3 Key Notes — Clean Solid Matte Band (Zero Translucent Glass/Neon) */}
        <div className="mt-8 rounded-2xl border border-[#1E4F87] bg-[#08274B]">
          <div className="grid grid-cols-1 divide-y divide-[#1A4578] md:grid-cols-3 md:divide-x md:divide-y-0">
            {siteConfig.workflow.importantNotes.map((note, idx) => (
              <div key={note.id} className="p-5">
                <p className="tabular-nums font-display text-xs font-extrabold text-[#F5B800]">
                  Catatan 0{idx + 1}
                </p>
                <p className="mt-1 font-display text-sm font-extrabold text-white">
                  {note.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D6E5F5]">
                  {note.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
