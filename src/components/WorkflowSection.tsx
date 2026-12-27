import { useId, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  CalendarDays,
  Clock,
  Info,
  UserCheck,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  calculateWorkingDaysEstimate,
  getTodayInputValue,
} from '../utils/witaStatus';

const HIGHLIGHT_ICONS = {
  'billing-7d': AlertTriangle,
  'sla-10d': Clock,
  'field-escort': UserCheck,
} as const;

export function WorkflowSection() {
  const [mode, setMode] = useState<'online' | 'loket'>('online');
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

  return (
    <section
      id="alur"
      className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-20"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.workflow.heading}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base text-[#475569]">
            {siteConfig.workflow.description}
          </p>
        </div>

        {/* Toggle Online vs Loket */}
        <div
          role="tablist"
          aria-label="Jalur Pengajuan Layanan"
          className="inline-grid w-full grid-cols-1 gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-ambient sm:w-auto sm:grid-cols-2"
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
                className={`relative isolate min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                  selected ? 'text-white' : 'text-[#334155] hover:text-[#0B3563]'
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
                    className="absolute inset-0 -z-10 rounded-xl bg-[#0B3563]"
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 12-Col Layout: Stepper + Calculator */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Stepper Column */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-ambient sm:p-7 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              {mode === 'online'
                ? 'OSS-RBA → GISTARU-KKPR → KKP-Web → SIMPONI'
                : 'Alur Loket Kantor Pertanahan Kota Banjarmasin'}
            </h3>
            <span className="rounded-full bg-[#EDF3FA] px-3 py-1 text-xs font-bold text-[#0B3563]">
              {mode === 'online' ? 'PTP.01 (Berusaha)' : 'PTP.02 · PTP.03 · PTP.04 · PTP.05'}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.ol
              key={mode}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {steps.map((step, index) => {
                const isLast = index === steps.length - 1;
                return (
                  <li key={step.step} className="relative flex items-start gap-4">
                    <div className="flex flex-col items-center">
                      <span className="tabular-nums flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B3563] font-display text-sm font-bold text-[#F5B800]">
                        {step.step}
                      </span>
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-full min-h-[28px] w-px bg-[#CBD5E1]"
                        />
                      )}
                    </div>
                    <div className="pb-1">
                      <p className="text-xs font-semibold text-[#0B3563]">
                        {step.actor}
                      </p>
                      <h4 className="mt-0.5 font-display text-base font-bold text-[#0F172A]">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#475569]">
                        {step.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </motion.ol>
          </AnimatePresence>
        </div>

        {/* Right Column: 10 Working Days Calculator (flush split bands, no nested cards) */}
        <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-ambient">
            <div className="p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B3563] text-[#F5B800]">
                  <CalendarDays className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {siteConfig.workflow.calculator.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    {siteConfig.workflow.calculator.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="pnbp-paid-date"
                    className="text-sm font-semibold text-[#0F172A]"
                  >
                    {siteConfig.workflow.calculator.inputLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => setPaidDate(getTodayInputValue())}
                    className="min-h-[36px] rounded-lg px-2.5 text-xs font-semibold text-[#0B3563] hover:bg-[#EDF3FA]"
                  >
                    Pakai Hari Ini
                  </button>
                </div>
                <input
                  id="pnbp-paid-date"
                  type="date"
                  value={paidDate}
                  onChange={(e) => setPaidDate(e.target.value)}
                  className="tabular-nums mt-2 min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-base font-medium text-[#0F172A] transition-colors focus:border-[#0B3563] focus:bg-white"
                />
              </div>
            </div>

            {estimate ? (
              <div className="bg-[#0B3563] p-5 text-white sm:p-7">
                <p className="text-xs font-semibold text-[#F5B800]">
                  Estimasi Selesai Maksimal (10 Hari Kerja)
                </p>
                <p className="mt-1.5 font-display text-xl font-extrabold text-white sm:text-2xl">
                  {estimate.endDateFormatted}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-3.5 text-xs text-[#DCE8F7]">
                  <div>
                    <span className="block text-[#B6CDE8]">Mulai dihitung sejak</span>
                    <span className="mt-0.5 block font-semibold text-white">
                      {estimate.startDateFormatted}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#B6CDE8]">Durasi kalender</span>
                    <span className="tabular-nums mt-0.5 block font-semibold text-white">
                      {estimate.calendarDays} hari ({estimate.weekendDaysSkipped}{' '}
                      Sabtu/Minggu dilewati)
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="bg-[#FEF2F2] px-5 py-4 text-sm text-[#991B1B] sm:px-7">
                Pilih tanggal pelunasan PNBP yang valid untuk menghitung estimasi.
              </p>
            )}

            <p className="flex items-start gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 text-xs leading-relaxed text-[#475569] sm:px-7">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3563]" aria-hidden="true" />
              <span>{siteConfig.workflow.calculator.disclaimer}</span>
            </p>
          </div>
        </div>
      </div>

      {/* 3 Important Highlights Strip */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {siteConfig.workflow.importantNotes.map((note) => {
          const Icon =
            HIGHLIGHT_ICONS[note.id as keyof typeof HIGHLIGHT_ICONS] ?? Clock;
          return (
            <div
              key={note.id}
              className="rounded-2xl border border-[#FDE68A] bg-[#FEF8E6] p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B3563] text-[#F5B800]">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-sm font-bold text-[#0F172A]">
                  {note.title}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                {note.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
