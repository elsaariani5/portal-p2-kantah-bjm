import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  FileCheck2,
  Info,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  resolveWizardOutcome,
  siteConfig,
  type WizardCategoryId,
  type WizardRegionId,
} from '../data/siteConfig';

export function RequirementsWizard() {
  const [category, setCategory] = useState<WizardCategoryId | null>(null);
  const [region, setRegion] = useState<WizardRegionId>('perkotaan');
  const [lanjutSertipikat, setLanjutSertipikat] = useState<boolean>(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const outcome = useMemo(
    () =>
      category
        ? resolveWizardOutcome(category, region, lanjutSertipikat)
        : null,
    [category, region, lanjutSertipikat],
  );

  const totalDocs = outcome?.documents.length ?? 0;
  const completedCount = outcome
    ? outcome.documents.filter((doc) => checkedIds[doc.id]).length
    : 0;

  const toggleDoc = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCategoryLabel =
    siteConfig.wizard.categories.find((c) => c.id === category)?.label ?? '';
  const selectedRegionLabel =
    siteConfig.wizard.regions.find((r) => r.id === region)?.label ?? '';

  return (
    <section
      id="cek-syarat"
      className="mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-24"
    >
      <div className="no-print max-w-xl">
        <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
          {siteConfig.wizard.heading}
        </h2>
        <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569] sm:text-base">
          {siteConfig.wizard.description}
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Calm Progressive Question Panel */}
        <div className="no-print rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5 lg:self-start">
          <fieldset>
            <legend className="font-display text-sm font-bold text-[#0F172A]">
              1. Apa jenis kegiatan Anda?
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
                    className={`flex min-h-[48px] w-full flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                      active
                        ? 'border-[#0B3563] bg-[#F8FAFC] text-[#0B3563]'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#94A3B8]'
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="mt-0.5 text-xs text-[#64748B]">
                      {item.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {category === 'berusaha' && (
            <fieldset className="mt-5 border-t border-[#E2E8F0] pt-5">
              <legend className="font-display text-sm font-bold text-[#0F172A]">
                2. Di mana lokasi / skala usaha Anda?
              </legend>
              <div className="mt-2.5 flex flex-col gap-2">
                {siteConfig.wizard.regions.map((item) => {
                  const active = region === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRegion(item.id)}
                      className={`flex min-h-[46px] w-full flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                        active
                          ? 'border-[#0B3563] bg-[#F8FAFC] text-[#0B3563]'
                          : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#94A3B8]'
                      }`}
                    >
                      <span className="text-sm font-semibold">{item.label}</span>
                      <span className="mt-0.5 text-xs text-[#64748B]">
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {category !== null && (
            <fieldset className="mt-5 border-t border-[#E2E8F0] pt-5">
              <legend className="font-display text-sm font-bold text-[#0F172A]">
                {category === 'berusaha' ? '3.' : '2.'} Lanjut mengurus sertipikat
                / hak tanah di Kantah?
              </legend>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  aria-pressed={!lanjutSertipikat}
                  onClick={() => setLanjutSertipikat(false)}
                  className={`min-h-[44px] rounded-xl border px-3 text-sm font-semibold transition-colors ${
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
                  className={`min-h-[44px] rounded-xl border px-3 text-sm font-semibold transition-colors ${
                    lanjutSertipikat
                      ? 'border-[#0B3563] bg-[#0B3563] text-white'
                      : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                  }`}
                >
                  Ya, Lanjut
                </button>
              </div>
            </fieldset>
          )}
        </div>

        {/* Right: Calm Empty-State OR Clean Outcome + Printable Checklist */}
        <div className="print-only-root overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white lg:col-span-7">
          {!outcome ? (
            <div className="no-print flex h-full min-h-[280px] flex-col items-center justify-center p-7 text-center sm:p-10">
              <FileCheck2
                className="h-9 w-9 text-[#94A3B8]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                {siteConfig.wizard.emptyTitle}
              </h3>
              <p className="mt-1.5 max-w-[44ch] text-sm text-[#64748B]">
                {siteConfig.wizard.emptyDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCategory('berusaha');
                    setRegion('perkotaan');
                    setLanjutSertipikat(false);
                  }}
                  className="min-h-[44px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0B3563] transition-colors hover:border-[#0B3563]"
                >
                  Usaha di Perkotaan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('berusaha');
                    setRegion('mantuil');
                    setLanjutSertipikat(false);
                  }}
                  className="min-h-[44px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0B3563] transition-colors hover:border-[#0B3563]"
                >
                  Usaha di KPE Mantuil
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('nonberusaha');
                    setLanjutSertipikat(false);
                  }}
                  className="min-h-[44px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-semibold text-[#0B3563] transition-colors hover:border-[#0B3563]"
                >
                  Bangunan Non-Usaha
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Print-only Official Letterhead */}
              <div className="hidden border-b-2 border-[#0B3563] px-5 py-4 print:block">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                  {siteConfig.institution.ministry}
                </p>
                <h1 className="font-display text-lg font-extrabold text-[#0B3563]">
                  {siteConfig.institution.office} —{' '}
                  {siteConfig.institution.section}
                </h1>
                <p className="mt-1 text-xs text-[#334155]">
                  {siteConfig.institution.address} · WhatsApp Admin P2:{' '}
                  {siteConfig.links.waAdminP2Display}
                </p>
                <p className="mt-2 text-xs text-[#475569]">
                  Pilihan: <strong>{selectedCategoryLabel}</strong>
                  {category === 'berusaha' ? ` · ${selectedRegionLabel}` : ''} ·
                  Lanjut Sertipikat/Hak:{' '}
                  <strong>{lanjutSertipikat ? 'Ya' : 'Tidak'}</strong>
                </p>
              </div>

              {/* Calm Result Header Band */}
              <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                      outcome.needPtp
                        ? 'bg-[#0B3563] text-white'
                        : 'bg-[#DCFCE7] text-[#166534]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        outcome.needPtp ? 'bg-white' : 'bg-[#15803D]'
                      }`}
                    />
                    {outcome.badgeText}
                  </span>
                  <span className="text-xs font-semibold text-[#64748B]">
                    {outcome.ptpCode}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-[#0F172A]">
                  {outcome.headline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {outcome.explanation}
                </p>
                <p className="mt-2.5 text-xs font-semibold text-[#0B3563]">
                  Jalur layanan: {outcome.channelNote}
                </p>
              </div>

              {/* Quiet neutral reminder for PTP.01 (no loud yellow box) */}
              {outcome.noPhysicalFileNote && (
                <div className="flex items-start gap-2.5 border-b border-[#E2E8F0] bg-white px-5 py-3.5 text-sm text-[#334155] sm:px-6">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3563]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">{outcome.noPhysicalFileNote}</p>
                </div>
              )}

              {/* Checklist */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0F172A]">
                      {outcome.checklistTitle}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {outcome.checklistSubtitle}
                    </p>
                  </div>
                  <span className="no-print tabular-nums shrink-0 rounded-full bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#0B3563]">
                    {completedCount}/{totalDocs} siap
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-[#F1F5F9]">
                  {outcome.documents.map((doc) => {
                    const checked = Boolean(checkedIds[doc.id]);
                    return (
                      <li key={doc.id} className="py-1.5">
                        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg px-1.5 py-2 transition-colors hover:bg-[#F8FAFC]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleDoc(doc.id)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              checked
                                ? 'border-[#0B3563] bg-[#0B3563] text-white'
                                : 'border-[#94A3B8] bg-white text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </span>
                          <span className="flex-1">
                            <span
                              className={`block text-sm font-medium ${
                                checked
                                  ? 'text-[#64748B] line-through'
                                  : 'text-[#0F172A]'
                              }`}
                            >
                              {doc.label}
                            </span>
                            {doc.detail && (
                              <span className="mt-0.5 block text-xs text-[#64748B]">
                                {doc.detail}
                              </span>
                            )}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-4 text-xs text-[#64748B]">
                  Dasar hukum: {outcome.legalBasis}
                </p>

                <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#F1F5F9] pt-4">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#072445]"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>Cetak / Simpan PDF</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {completedCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setCheckedIds({})}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3.5 text-xs font-semibold text-[#475569] hover:bg-[#F8FAFC]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    )}
                    {completedCount === totalDocs && totalDocs > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Lengkap
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
