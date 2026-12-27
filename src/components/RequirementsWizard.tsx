import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  FileText,
  Printer,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  resolveWizardOutcome,
  siteConfig,
  type WizardCategoryId,
  type WizardRegionId,
} from '../data/siteConfig';

export function RequirementsWizard() {
  const [category, setCategory] = useState<WizardCategoryId>('berusaha');
  const [region, setRegion] = useState<WizardRegionId>('perkotaan');
  const [lanjutSertipikat, setLanjutSertipikat] = useState<boolean>(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const outcome = useMemo(
    () => resolveWizardOutcome(category, region, lanjutSertipikat),
    [category, region, lanjutSertipikat],
  );

  const totalDocs = outcome.documents.length;
  const completedCount = outcome.documents.filter(
    (doc) => checkedIds[doc.id],
  ).length;
  const progressPercent =
    totalDocs > 0 ? Math.round((completedCount / totalDocs) * 100) : 0;

  const toggleDoc = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedIds({});
  };

  const selectedCategoryLabel =
    siteConfig.wizard.categories.find((c) => c.id === category)?.label ?? '';
  const selectedRegionLabel =
    siteConfig.wizard.regions.find((r) => r.id === region)?.label ?? '';

  return (
    <section
      id="cek-syarat"
      className="mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-20"
    >
      <div className="no-print max-w-2xl">
        <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
          {siteConfig.wizard.heading}
        </h2>
        <p className="mt-3 max-w-[65ch] text-base text-[#475569]">
          {siteConfig.wizard.description}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Wizard Controls */}
        <div className="no-print rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-ambient sm:p-7 lg:col-span-5">
          {/* Question A */}
          <fieldset>
            <legend className="font-display text-sm font-bold text-[#0B3563]">
              1. Pilih Kategori Kegiatan
            </legend>
            <div className="mt-3 flex flex-col gap-2">
              {siteConfig.wizard.categories.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item.id)}
                    className={`flex min-h-[48px] w-full flex-col items-start rounded-xl border px-4 py-3 text-left transition-colors duration-150 ${
                      active
                        ? 'border-[#0B3563] bg-[#EDF3FA] text-[#0B3563]'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#94A3B8] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span className="text-sm font-bold">{item.label}</span>
                    <span className="mt-0.5 text-xs text-[#475569]">
                      {item.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Question B: Region (only for Berusaha) */}
          {category === 'berusaha' && (
            <fieldset className="mt-6 border-t border-[#E2E8F0] pt-6">
              <legend className="font-display text-sm font-bold text-[#0B3563]">
                2. Pilih Wilayah / Skala Usaha
              </legend>
              <div className="mt-3 flex flex-col gap-2">
                {siteConfig.wizard.regions.map((item) => {
                  const active = region === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRegion(item.id)}
                      className={`flex min-h-[48px] w-full flex-col items-start rounded-xl border px-4 py-3 text-left transition-colors duration-150 ${
                        active
                          ? 'border-[#0B3563] bg-[#EDF3FA] text-[#0B3563]'
                          : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#94A3B8] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span className="text-sm font-bold">{item.label}</span>
                      <span className="mt-0.5 text-xs text-[#475569]">
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* Question C: Continuing to land registration/certificate at Kantah */}
          <fieldset className="mt-6 border-t border-[#E2E8F0] pt-6">
            <legend className="font-display text-sm font-bold text-[#0B3563]">
              {category === 'berusaha' ? '3.' : '2.'} Lanjut mengurus sertipikat /
              administrasi hak tanah di Kantah?
            </legend>
            <p className="mt-1 text-xs text-[#475569]">
              Berpengaruh bagi pemegang KKKPR KPE Mantuil, PKKPR Otomatis, atau
              Pernyataan Mandiri UMK.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={!lanjutSertipikat}
                onClick={() => setLanjutSertipikat(false)}
                className={`min-h-[44px] rounded-xl border px-4 text-sm font-semibold transition-colors ${
                  !lanjutSertipikat
                    ? 'border-[#0B3563] bg-[#0B3563] text-white'
                    : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                }`}
              >
                Tidak
              </button>
              <button
                type="button"
                aria-pressed={lanjutSertipikat}
                onClick={() => setLanjutSertipikat(true)}
                className={`min-h-[44px] rounded-xl border px-4 text-sm font-semibold transition-colors ${
                  lanjutSertipikat
                    ? 'border-[#0B3563] bg-[#0B3563] text-white'
                    : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                }`}
              >
                Ya, Lanjut
              </button>
            </div>
          </fieldset>
        </div>

        {/* Right: Dynamic Outcome + Printable Checklist (flush split bands, no nested cards) */}
        <div className="print-only-root overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-ambient lg:col-span-7">
          {/* Print-only Official Letterhead */}
          <div className="hidden border-b-2 border-[#0B3563] px-5 py-4 print:block">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
              {siteConfig.institution.ministry}
            </p>
            <h1 className="font-display text-lg font-extrabold text-[#0B3563]">
              {siteConfig.institution.office} — {siteConfig.institution.section}
            </h1>
            <p className="mt-1 text-xs text-[#334155]">
              {siteConfig.institution.address} · WhatsApp Admin P2:{' '}
              {siteConfig.links.waAdminP2Display}
            </p>
            <p className="mt-2 text-xs text-[#475569]">
              Pilihan Pemohon: <strong>{selectedCategoryLabel}</strong>
              {category === 'berusaha' ? ` · ${selectedRegionLabel}` : ''} ·
              Lanjut Sertipikat/Hak:{' '}
              <strong>{lanjutSertipikat ? 'Ya' : 'Tidak'}</strong>
            </p>
          </div>

          {/* Outcome Verdict Flush Band */}
          <div
            className={`border-b p-5 sm:p-7 ${
              outcome.needPtp
                ? 'border-[#BFDBFE] bg-[#EDF3FA]'
                : 'border-[#BBF7D0] bg-[#F0FDF4]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  outcome.needPtp
                    ? 'bg-[#0B3563] text-white'
                    : 'bg-[#15803D] text-white'
                }`}
              >
                {outcome.needPtp ? (
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{outcome.badgeText}</span>
              </span>
              <span className="font-display text-xs font-bold text-[#0B3563]">
                {outcome.ptpCode}
              </span>
            </div>

            <h3 className="mt-3 font-display text-lg font-bold text-[#0F172A] sm:text-xl">
              {outcome.headline}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">
              {outcome.explanation}
            </p>
            <p className="mt-3 text-sm font-semibold text-[#0B3563]">
              Jalur Layanan: {outcome.channelNote}
            </p>
          </div>

          {/* Special Flush Callout for PTP.01 (No physical file required) */}
          {outcome.noPhysicalFileNote && (
            <div className="flex items-start gap-3 border-b border-[#FDE68A] bg-[#FEF8E6] px-5 py-4 text-sm text-[#78350F] sm:px-7">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                aria-hidden="true"
              />
              <p className="leading-relaxed font-medium">
                {outcome.noPhysicalFileNote}
              </p>
            </div>
          )}

          {/* Checklist Body */}
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  {outcome.checklistTitle}
                </h4>
                <p className="mt-0.5 text-sm text-[#475569]">
                  {outcome.checklistSubtitle}
                </p>
              </div>
              <span className="no-print tabular-nums shrink-0 rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-bold text-[#0B3563]">
                {completedCount}/{totalDocs} siap ({progressPercent}%)
              </span>
            </div>

            {/* Thin progress bar */}
            <div
              aria-hidden="true"
              className="no-print mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
            >
              <div
                className="h-full rounded-full bg-[#0B3563] transition-[width] duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Interactive Checklist Items */}
            <ul className="mt-4 divide-y divide-[#F1F5F9]">
              {outcome.documents.map((doc) => {
                const checked = Boolean(checkedIds[doc.id]);
                return (
                  <li key={doc.id} className="py-2">
                    <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-[#F8FAFC]">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleDoc(doc.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          checked
                            ? 'border-[#0B3563] bg-[#0B3563] text-white'
                            : 'border-[#94A3B8] bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block text-[15px] font-medium ${
                            checked
                              ? 'text-[#64748B] line-through'
                              : 'text-[#0F172A]'
                          }`}
                        >
                          {doc.label}
                        </span>
                        {doc.detail && (
                          <span className="mt-0.5 block text-xs text-[#475569]">
                            {doc.detail}
                          </span>
                        )}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            <p className="mt-4 text-xs text-[#475569]">
              <strong className="text-[#334155]">Dasar Hukum:</strong>{' '}
              {outcome.legalBasis}
            </p>

            {/* Action Buttons */}
            <div className="no-print mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#072445] active:scale-[0.98]"
              >
                <Printer className="h-4 w-4 text-[#F5B800]" aria-hidden="true" />
                <span>Cetak / Simpan Checklist (PDF)</span>
              </button>

              <div className="flex items-center gap-2">
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 text-sm font-medium text-[#334155] transition-colors hover:bg-[#F8FAFC]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Reset Centang</span>
                  </button>
                )}
                {completedCount === totalDocs && totalDocs > 0 && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Semua siap
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
