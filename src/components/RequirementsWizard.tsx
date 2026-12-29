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
  const progressPct =
    totalDocs > 0 ? Math.round((completedCount / totalDocs) * 100) : 0;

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
      className="bg-[#FAF8F3] py-16 sm:py-24 print:bg-white print:py-0"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="no-print max-w-xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.wizard.heading}
          </h2>
          <p className="mt-2 max-w-[60ch] text-[15px] text-[#475569] sm:text-base">
            {siteConfig.wizard.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left: Tactile Numbered Progressive Questions */}
          <div className="no-print rounded-3xl border border-[#EAE3D5] bg-white p-5 shadow-card sm:p-6 lg:col-span-5 lg:self-start">
            <fieldset>
              <legend className="flex items-center gap-2.5 font-display text-sm font-extrabold text-[#0B3563]">
                <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B3563] text-xs font-extrabold text-[#F5B800]">
                  1
                </span>
                <span>Apa jenis kegiatan Anda?</span>
              </legend>
              <div className="mt-3.5 flex flex-col gap-2">
                {siteConfig.wizard.categories.map((item) => {
                  const active = category === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(item.id)}
                      className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-150 ${
                        active
                          ? 'border-[#0B3563] bg-[#0B3563] text-white shadow-sm'
                          : 'border-[#E2E8F0] bg-[#FAF8F3]/60 text-[#0F172A] hover:border-[#0B3563]/45 hover:bg-white'
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-bold leading-snug">
                          {item.label}
                        </span>
                        <span
                          className={`mt-0.5 block text-xs ${
                            active ? 'text-[#D4E5F7]' : 'text-[#475569]'
                          }`}
                        >
                          {item.hint}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          active
                            ? 'border-[#F5B800] bg-[#F5B800] text-[#061B33]'
                            : 'border-[#CBD5E1] bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {category === 'berusaha' && (
              <fieldset className="mt-5 border-t border-[#EFECE4] pt-5">
                <legend className="flex items-center gap-2.5 font-display text-sm font-extrabold text-[#0B3563]">
                  <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B3563] text-xs font-extrabold text-[#F5B800]">
                    2
                  </span>
                  <span>Di mana lokasi / skala usaha Anda?</span>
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
                        className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left transition-all duration-150 ${
                          active
                            ? 'border-[#0B3563] bg-[#0B3563] text-white shadow-sm'
                            : 'border-[#E2E8F0] bg-[#FAF8F3]/60 text-[#0F172A] hover:border-[#0B3563]/45 hover:bg-white'
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block text-sm font-bold leading-snug">
                            {item.label}
                          </span>
                          <span
                            className={`mt-0.5 block text-xs ${
                              active ? 'text-[#D4E5F7]' : 'text-[#475569]'
                            }`}
                          >
                            {item.hint}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? 'border-[#F5B800] bg-[#F5B800] text-[#061B33]'
                              : 'border-[#CBD5E1] bg-white text-transparent'
                          }`}
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            {category !== null && (
              <fieldset className="mt-5 border-t border-[#EFECE4] pt-5">
                <legend className="flex items-center gap-2.5 font-display text-sm font-extrabold text-[#0B3563]">
                  <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B3563] text-xs font-extrabold text-[#F5B800]">
                    {category === 'berusaha' ? '3' : '2'}
                  </span>
                  <span>Lanjut mengurus sertipikat / hak tanah di Kantah?</span>
                </legend>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    aria-pressed={!lanjutSertipikat}
                    onClick={() => setLanjutSertipikat(false)}
                    className={`min-h-[46px] rounded-xl border px-3 text-sm font-bold transition-colors ${
                      !lanjutSertipikat
                        ? 'border-[#0B3563] bg-[#0B3563] text-white'
                        : 'border-[#E2E8F0] bg-[#FAF8F3]/60 text-[#334155] hover:bg-white'
                    }`}
                  >
                    Tidak
                  </button>
                  <button
                    type="button"
                    aria-pressed={lanjutSertipikat}
                    onClick={() => setLanjutSertipikat(true)}
                    className={`min-h-[46px] rounded-xl border px-3 text-sm font-bold transition-colors ${
                      lanjutSertipikat
                        ? 'border-[#0B3563] bg-[#0B3563] text-white'
                        : 'border-[#E2E8F0] bg-[#FAF8F3]/60 text-[#334155] hover:bg-white'
                    }`}
                  >
                    Ya, Lanjut
                  </button>
                </div>
              </fieldset>
            )}
          </div>

          {/* Right: Empty State OR Interactive Printable Checklist Sheet */}
          <div className="print-only-root overflow-hidden rounded-3xl border border-[#EAE3D5] bg-white shadow-card lg:col-span-7">
            {!outcome ? (
              <div className="no-print flex h-full min-h-[340px] flex-col items-center justify-center p-7 text-center sm:p-10">
                <div className="inline-flex items-center gap-2.5 text-[#0B3563]">
                  <FileCheck2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-lg font-extrabold text-[#0B3563]">
                    {siteConfig.wizard.emptyTitle}
                  </h3>
                </div>
                <p className="mt-2 max-w-[46ch] text-sm text-[#475569]">
                  {siteConfig.wizard.emptyDescription}
                </p>

                <p className="mt-6 text-xs font-bold text-[#64748B]">
                  Atau coba pintasan cepat:
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('berusaha');
                      setRegion('perkotaan');
                      setLanjutSertipikat(false);
                    }}
                    className="min-h-[44px] rounded-xl border border-[#CBD5E1] bg-[#FAF8F3] px-4 text-xs font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-white"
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
                    className="min-h-[44px] rounded-xl border border-[#CBD5E1] bg-[#FAF8F3] px-4 text-xs font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-white"
                  >
                    Usaha di KPE Mantuil
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('nonberusaha');
                      setLanjutSertipikat(false);
                    }}
                    className="min-h-[44px] rounded-xl border border-[#CBD5E1] bg-[#FAF8F3] px-4 text-xs font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-white"
                  >
                    Bangunan Non-Usaha
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Print-only Official Letterhead with ATR/BPN Logo */}
                <div className="hidden items-center gap-4 border-b-2 border-[#0B3563] px-5 py-4 print:flex">
                  <img
                    src={siteConfig.assets.logoAtrBpn}
                    alt={siteConfig.assets.logoAlt}
                    width={52}
                    height={52}
                    className="h-13 w-13 shrink-0 object-contain"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                      {siteConfig.institution.ministry}
                    </p>
                    <h1 className="font-display text-lg font-extrabold text-[#0B3563]">
                      {siteConfig.institution.office} —{' '}
                      {siteConfig.institution.section}
                    </h1>
                    <p className="mt-0.5 text-xs text-[#334155]">
                      {siteConfig.institution.address} · WhatsApp Admin P2:{' '}
                      {siteConfig.links.waAdminP2Display}
                    </p>
                    <p className="mt-1.5 text-xs text-[#475569]">
                      Pilihan: <strong>{selectedCategoryLabel}</strong>
                      {category === 'berusaha'
                        ? ` · ${selectedRegionLabel}`
                        : ''}{' '}
                      · Lanjut Sertipikat/Hak:{' '}
                      <strong>{lanjutSertipikat ? 'Ya' : 'Tidak'}</strong>
                    </p>
                  </div>
                </div>

                {/* Result Header Band */}
                <div
                  className={`border-b p-5 sm:p-6 print:border-[#E2E8F0] print:bg-white ${
                    outcome.needPtp
                      ? 'border-[#DCE5F0] bg-[#EFF5FC]'
                      : 'border-[#BBF7D0] bg-[#F0FDF4]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                        outcome.needPtp
                          ? 'bg-[#0B3563] text-white'
                          : 'bg-[#15803D] text-white'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          outcome.needPtp ? 'bg-[#F5B800]' : 'bg-[#BBF7D0]'
                        }`}
                      />
                      {outcome.badgeText}
                    </span>
                    <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-xs font-bold text-[#0B3563]">
                      {outcome.ptpCode}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#0F172A]">
                    {outcome.headline}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                    {outcome.explanation}
                  </p>
                  <p className="mt-2.5 text-xs font-bold text-[#0B3563]">
                    Jalur layanan: {outcome.channelNote}
                  </p>
                </div>

                {/* Digital-only reminder for PTP.01 */}
                {outcome.noPhysicalFileNote && (
                  <div className="flex items-start gap-2.5 border-b border-[#E2E8F0] bg-[#FFFBEB] px-5 py-3.5 text-sm text-[#78350F] sm:px-6 print:bg-white print:text-[#0F172A]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <p className="font-medium leading-relaxed">
                      {outcome.noPhysicalFileNote}
                    </p>
                  </div>
                )}

                {/* Interactive Checklist */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-base font-extrabold text-[#0F172A]">
                        {outcome.checklistTitle}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {outcome.checklistSubtitle}
                      </p>
                    </div>
                    <span className="no-print tabular-nums shrink-0 rounded-full bg-[#EDF3FA] px-3 py-1 text-xs font-extrabold text-[#0B3563]">
                      {completedCount}/{totalDocs} siap
                    </span>
                  </div>

                  {/* Slim visual checklist progress bar */}
                  <div
                    aria-hidden="true"
                    className="no-print mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
                  >
                    <div
                      className="h-full rounded-full bg-[#0B3563] transition-[width] duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>

                  <ul className="mt-4 divide-y divide-[#F1F5F9]">
                    {outcome.documents.map((doc) => {
                      const checked = Boolean(checkedIds[doc.id]);
                      return (
                        <li key={doc.id} className="py-1.5">
                          <label className="flex min-h-[46px] cursor-pointer items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-[#FAF8F3]">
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
                                className={`block text-sm font-semibold ${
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
                    Dasar hukum: {outcome.legalBasis}
                  </p>

                  <div className="no-print mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#EDF2F7] pt-4">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#07213F] active:scale-[0.98]"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>Cetak / Simpan PDF</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {completedCount > 0 && (
                        <button
                          type="button"
                          onClick={() => setCheckedIds({})}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#CBD5E1] px-3.5 text-xs font-bold text-[#334155] hover:bg-[#F8FAFC]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      )}
                      {completedCount === totalDocs && totalDocs > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#166534]">
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Berkas Lengkap
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
