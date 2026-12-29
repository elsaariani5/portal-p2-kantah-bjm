import { useId, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  UserCheck,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  calculateWorkingDaysEstimate,
  getTodayInputValue,
} from '../utils/witaStatus';

const HIGHLIGHT_ICONS = {
  'billing-7d': AlertCircle,
  'sla-10d': Clock,
  'field-escort': UserCheck,
} as const;

/**
 * Mid-page Deep Navy (#0B3563) dark rhythm breaker:
 * Vertical editorial stepper (01–05) with interactive Gold progress line fill
 * adapted from 21st.dev #51235 ("Progress stepper" by @xevrion),
 * paired with a high-contrast crisp white 10-working-day calculator card
 * and a translucent 3-point info strip.
 */
export function WorkflowSection() {
  const [mode, setMode] = useState<'online' | 'loket'>('online');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [paidDate, setPaidDate] = useState<string>(() => getTodayInputValue());
  const pillId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const steps =
    mode === 'online'
      ? siteConfig.workflow.onlineSteps
      : siteConfig.workflow.loketSteps;

  const estimate = useMemo(
    () => calculateWorkingDaysEstimate(paidDate, 10),
    [paidDate],
  );

  const progressRatio =
    steps.length > 1 ? activeStepIdx / (steps.length - 1) : 1;

  return (
    <section
      id="alur"
      className="no-print relative overflow-hidden bg-gradient-to-b from-[#0B3563] to-[#08294E] py-16 text-white sm:py-24"
    >
      {/* Subtle topographic lines on dark navy */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
      >
        <path
          d="M-80 120 C 260 40, 520 210, 860 110 C 1120 35, 1300 140, 1520 90"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        <path
          d="M-80 480 C 280 410, 560 550, 920 460 C 1180 395, 1340 490, 1520 440"
          stroke="#F5B800"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {siteConfig.workflow.heading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#D4E5F7] sm:text-base">
              {siteConfig.workflow.description}
            </p>
          </div>

          {/* Toggle Online vs Loket */}
          <div
            role="tablist"
            aria-label="Jalur Pengajuan Layanan"
            className="inline-grid w-full grid-cols-2 gap-1 rounded-2xl border border-white/15 bg-[#061B33]/65 p-1.5 sm:w-auto"
          >
            {siteConfig.workflow.modes.map((item) => {
              const selected = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setMode(item.id);
                    setActiveStepIdx(0);
                  }}
                  className={`relative isolate min-h-[44px] rounded-xl px-5 text-sm font-extrabold transition-colors duration-150 ${
                    selected
                      ? 'text-[#061B33]'
                      : 'text-[#D4E5F7] hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`workflow-toggle-${pillId}`}
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                      className="absolute inset-0 -z-10 rounded-xl bg-[#F5B800]"
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left: Editorial Vertical Stepper (01–05) with Animated Gold Track */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
              <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
                {mode === 'online'
                  ? 'OSS-RBA → GISTARU-KKPR → KKP-Web → SIMPONI'
                  : 'Alur Pengajuan di Loket Kantor Pertanahan'}
              </h3>
              <span className="rounded-full border border-[#F5B800]/35 bg-[#F5B800]/15 px-3 py-1 text-xs font-bold text-[#FCD34D]">
                {mode === 'online' ? 'PTP.01' : 'PTP.02 – PTP.05'}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.ol
                key={mode}
                aria-label="Tahapan Proses Layanan PTP"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative space-y-3 pl-7 sm:pl-9"
              >
                {/* Continuous Gold-accented vertical progress rail on the left */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 bottom-5 left-2.5 w-0.5 rounded-full bg-white/18 sm:left-3"
                >
                  <motion.span
                    className="block h-full w-full origin-top rounded-full bg-[#F5B800]"
                    initial={false}
                    animate={{ scaleY: Math.max(0.18, progressRatio) }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: [0.77, 0, 0.175, 1] }
                    }
                  />
                </span>

                {steps.map((step, index) => {
                  const isActive = index === activeStepIdx;
                  const isReached = index <= activeStepIdx;
                  return (
                    <li key={step.step} className="relative">
                      {/* Node dot aligned on the vertical Gold rail */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 transition-colors duration-200 sm:-left-[28px] ${
                          isReached
                            ? 'border-[#F5B800] bg-[#F5B800]'
                            : 'border-white/45 bg-[#0B3563]'
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => setActiveStepIdx(index)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-150 sm:p-4.5 ${
                          isActive
                            ? 'border-[#F5B800]/50 bg-white/12'
                            : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]'
                        }`}
                      >
                        <span
                          className={`tabular-nums shrink-0 font-display text-2xl font-extrabold leading-none tracking-tight sm:text-3xl ${
                            isReached ? 'text-[#F5B800]' : 'text-[#7AA7D9]'
                          }`}
                        >
                          {step.code}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                            <h4 className="font-display text-base font-extrabold text-white">
                              {step.title}
                            </h4>
                            <span className="text-xs font-semibold text-[#B8D2EC]">
                              {step.actor}
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-[#DCE8F7]">
                            {step.description}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </motion.ol>
            </AnimatePresence>
          </div>

          {/* Right: Crisp High-Contrast White Card for 10 Working Days Calculator */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl bg-white text-[#0F172A] shadow-spotlight">
              <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0B3563] text-[#F5B800]">
                    <CalendarDays className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#0B3563]">
                      {siteConfig.workflow.calculator.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                      {siteConfig.workflow.calculator.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="pnbp-paid-date"
                      className="text-xs font-bold text-[#334155]"
                    >
                      {siteConfig.workflow.calculator.inputLabel}
                    </label>
                    <button
                      type="button"
                      onClick={() => setPaidDate(getTodayInputValue())}
                      className="min-h-[36px] rounded-lg px-2.5 text-xs font-bold text-[#0B3563] transition-colors hover:bg-[#EDF3FA]"
                    >
                      Gunakan hari ini
                    </button>
                  </div>
                  <input
                    id="pnbp-paid-date"
                    type="date"
                    value={paidDate}
                    onChange={(e) => setPaidDate(e.target.value)}
                    className="tabular-nums mt-1.5 min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0F172A] focus:border-[#0B3563] focus:bg-white"
                  />
                </div>
              </div>

              {estimate ? (
                <div className="border-t border-[#DCE5F0] bg-[#EFF5FC] p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0B3563]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#047857]"
                      aria-hidden="true"
                    />
                    <span>Perkiraan selesai (maks. 10 hari kerja)</span>
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold text-[#0B3563] sm:text-2xl">
                    {estimate.endDateFormatted}
                  </p>
                  <p className="tabular-nums mt-2 text-xs leading-relaxed text-[#334155]">
                    Total <strong>{estimate.calendarDays} hari kalender</strong>{' '}
                    ({estimate.weekendDaysSkipped} hari Sabtu/Minggu dilewati).
                  </p>
                  <p className="mt-2.5 border-t border-[#DCE5F0] pt-2.5 text-xs text-[#475569]">
                    {siteConfig.workflow.calculator.disclaimer}
                  </p>
                </div>
              ) : (
                <p className="border-t border-[#FECACA] bg-[#FEF2F2] px-5 py-4 text-xs font-semibold text-[#991B1B] sm:px-6">
                  Pilih tanggal pelunasan PNBP yang valid untuk menghitung estimasi.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 3 Important Notes Translucent Glass Strip (bg-white/10) */}
        <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm">
          <div className="grid grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {siteConfig.workflow.importantNotes.map((note) => {
              const Icon =
                HIGHLIGHT_ICONS[note.id as keyof typeof HIGHLIGHT_ICONS] ??
                Clock;
              return (
                <div key={note.id} className="flex items-start gap-3 p-4 sm:p-5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5B800]/18 text-[#F5B800]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-extrabold text-white">
                      {note.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#DCE8F7]">
                      {note.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
