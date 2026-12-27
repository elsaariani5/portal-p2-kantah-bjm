import { useId, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CalendarDays,
  ChevronDown,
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

export function WorkflowSection() {
  const [mode, setMode] = useState<'online' | 'loket'>('online');
  const [calcOpen, setCalcOpen] = useState<boolean>(false);
  const [paidDate, setPaidDate] = useState<string>(() => getTodayInputValue());
  const pillId = useId();
  const calcPanelId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const steps =
    mode === 'online'
      ? siteConfig.workflow.onlineSteps
      : siteConfig.workflow.loketSteps;

  const estimate = useMemo(
    () => calculateWorkingDaysEstimate(paidDate, 10),
    [paidDate],
  );

  return (
    <section
      id="alur"
      className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-24"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.workflow.heading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569] sm:text-base">
            {siteConfig.workflow.description}
          </p>
        </div>

        {/* Toggle Online vs Loket */}
        <div
          role="tablist"
          aria-label="Jalur Pengajuan Layanan"
          className="inline-grid w-full grid-cols-2 gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 sm:w-auto"
        >
          {siteConfig.workflow.modes.map((item) => {
            const selected = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(item.id)}
                className={`relative isolate min-h-[44px] rounded-lg px-4 text-sm font-semibold transition-colors duration-150 ${
                  selected ? 'text-white' : 'text-[#475569] hover:text-[#0B3563]'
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
                    className="absolute inset-0 -z-10 rounded-lg bg-[#0B3563]"
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Slim Vertical Stepper */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#F1F5F9] pb-3.5">
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              {mode === 'online'
                ? 'OSS-RBA → GISTARU-KKPR → KKP-Web → SIMPONI'
                : 'Alur Pengajuan di Loket Kantor'}
            </h3>
            <span className="text-xs font-medium text-[#64748B]">
              {mode === 'online' ? 'PTP.01' : 'PTP.02 – PTP.05'}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.ol
              key={mode}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              {steps.map((step, index) => {
                const isLast = index === steps.length - 1;
                return (
                  <li key={step.step} className="flex items-start gap-3.5">
                    <div className="flex flex-col items-center">
                      <span className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-[#F8FAFC] font-display text-xs font-bold text-[#0B3563]">
                        {step.step}
                      </span>
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="mt-1 h-full min-h-[22px] w-px bg-[#E2E8F0]"
                        />
                      )}
                    </div>
                    <div className="pb-0.5">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h4 className="font-display text-sm font-bold text-[#0F172A]">
                          {step.title}
                        </h4>
                        <span className="text-xs text-[#64748B]">
                          {step.actor}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#475569]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </motion.ol>
          </AnimatePresence>
        </div>

        {/* Compact Progressive-Disclosure Calculator */}
        <div className="lg:col-span-5 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white">
            <div className="p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <CalendarDays
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3563]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {siteConfig.workflow.calculator.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    {siteConfig.workflow.calculator.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-expanded={calcOpen}
                aria-controls={calcPanelId}
                onClick={() => setCalcOpen((prev) => !prev)}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm font-semibold text-[#0B3563] transition-colors hover:border-[#0B3563]"
              >
                <span>
                  {calcOpen
                    ? 'Sembunyikan kalkulator'
                    : siteConfig.workflow.calculator.toggleLabel}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform duration-200 ${
                    calcOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {calcOpen && (
                <motion.div
                  id={calcPanelId}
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
                  className="overflow-hidden border-t border-[#E2E8F0]"
                >
                  <div className="space-y-4 bg-[#F8FAFC] p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="pnbp-paid-date"
                          className="text-xs font-semibold text-[#334155]"
                        >
                          {siteConfig.workflow.calculator.inputLabel}
                        </label>
                        <button
                          type="button"
                          onClick={() => setPaidDate(getTodayInputValue())}
                          className="min-h-[36px] rounded-lg px-2 text-xs font-semibold text-[#0B3563] hover:bg-white"
                        >
                          Hari ini
                        </button>
                      </div>
                      <input
                        id="pnbp-paid-date"
                        type="date"
                        value={paidDate}
                        onChange={(e) => setPaidDate(e.target.value)}
                        className="tabular-nums mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm font-medium text-[#0F172A] focus:border-[#0B3563]"
                      />
                    </div>

                    {estimate ? (
                      <div className="border-t border-[#E2E8F0] pt-4">
                        <p className="text-xs font-medium text-[#64748B]">
                          Estimasi selesai (10 hari kerja)
                        </p>
                        <p className="mt-1 font-display text-xl font-extrabold text-[#0B3563]">
                          {estimate.endDateFormatted}
                        </p>
                        <p className="tabular-nums mt-1 text-xs text-[#475569]">
                          {estimate.calendarDays} hari kalender (
                          {estimate.weekendDaysSkipped} Sabtu/Minggu dilewati).{' '}
                          {siteConfig.workflow.calculator.disclaimer}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs font-medium text-[#991B1B]">
                        Pilih tanggal pelunasan PNBP yang valid.
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 1 Calm Neutral Note Strip (replacing 3 bright yellow boxes) */}
      <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] md:grid-cols-3 md:divide-x md:divide-y-0">
          {siteConfig.workflow.importantNotes.map((note) => {
            const Icon =
              HIGHLIGHT_ICONS[note.id as keyof typeof HIGHLIGHT_ICONS] ?? Clock;
            return (
              <div key={note.id} className="flex items-start gap-3 p-4 sm:p-5">
                <Icon
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0B3563]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    {note.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                    {note.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
