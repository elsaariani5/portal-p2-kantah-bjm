import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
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

type WizardScreen = 'category' | 'region' | 'certificate' | 'result';

/**
 * Guided 1-Step-Per-Screen Quiz / Card Stepper:
 * Inspired by 21st.dev #23576 ("Wizard Steps" by @ddoemonn) & #52836 ("Step Wizard" by @goosen-x).
 * Displays one clear plain-language question at a time with directional motion and a live progress bar,
 * concluding with an interactive checklist and ink-saving black-and-white PDF print layout.
 */
export function RequirementsWizard() {
  const [screen, setScreen] = useState<WizardScreen>('category');
  const [direction, setDirection] = useState<1 | -1>(1);
  const [category, setCategory] = useState<WizardCategoryId | null>(null);
  const [region, setRegion] = useState<WizardRegionId>('perkotaan');
  const [lanjutSertipikat, setLanjutSertipikat] = useState<boolean>(false);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const reduceMotion = useReducedMotion() ?? false;

  const isBerusaha = category === 'berusaha';
  const totalQuestionSteps = isBerusaha ? 3 : category ? 2 : 3;

  const currentStepNumber =
    screen === 'category'
      ? 1
      : screen === 'region'
        ? 2
        : screen === 'certificate'
          ? isBerusaha
            ? 3
            : 2
          : totalQuestionSteps;

  const progressPercent =
    screen === 'result'
      ? 100
      : Math.round(((currentStepNumber - 0.5) / totalQuestionSteps) * 100);

  const outcome = useMemo(
    () =>
      screen === 'result' && category
        ? resolveWizardOutcome(category, region, lanjutSertipikat)
        : null,
    [screen, category, region, lanjutSertipikat],
  );

  const totalDocs = outcome?.documents.length ?? 0;
  const completedCount = outcome
    ? outcome.documents.filter((doc) => checkedIds[doc.id]).length
    : 0;

  const handleSelectCategory = (selectedId: WizardCategoryId) => {
    setCategory(selectedId);
    setDirection(1);
    if (selectedId === 'berusaha') {
      setScreen('region');
    } else {
      setScreen('certificate');
    }
  };

  const handleSelectRegion = (selectedRegion: WizardRegionId) => {
    setRegion(selectedRegion);
    setDirection(1);
    setScreen('certificate');
  };

  const handleSelectCertificate = (lanjut: boolean) => {
    setLanjutSertipikat(lanjut);
    setDirection(1);
    setScreen('result');
  };

  const handleBack = () => {
    setDirection(-1);
    if (screen === 'result') {
      setScreen('certificate');
    } else if (screen === 'certificate') {
      setScreen(isBerusaha ? 'region' : 'category');
    } else if (screen === 'region') {
      setScreen('category');
    }
  };

  const handleRestart = () => {
    setDirection(-1);
    setCategory(null);
    setRegion('perkotaan');
    setLanjutSertipikat(false);
    setCheckedIds({});
    setScreen('category');
  };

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
      className="bg-[#F8F7F4] py-16 sm:py-24 print:bg-white print:py-0"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="no-print text-center">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.wizard.heading}
          </h2>
          <p className="mx-auto mt-2 max-w-[58ch] text-[15px] text-[#475569] sm:text-base">
            {siteConfig.wizard.description}
          </p>
        </div>

        {/* Focused 1-Step-Per-Screen Card Container */}
        <div className="print-only-root mt-8 overflow-hidden rounded-3xl border border-[#DCE3EC] bg-white shadow-sheet">
          {/* Top Progress Header */}
          <div className="no-print border-b border-[#E2E8F0] bg-white px-5 py-4 sm:px-8 sm:py-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {screen !== 'category' && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-[#F8F7F4] px-3.5 text-xs font-bold text-[#0B3563] transition-colors hover:border-[#0B3563] hover:bg-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kembali</span>
                  </button>
                )}
                <span className="tabular-nums text-xs font-extrabold text-[#0B3563] sm:text-sm">
                  {screen === 'result'
                    ? 'Hasil Analisis & Checklist Berkas'
                    : `Langkah ${currentStepNumber} dari ${totalQuestionSteps}`}
                </span>
              </div>

              {screen !== 'category' && (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-bold text-[#475569] transition-colors hover:bg-[#EEF2F6] hover:text-[#0B3563]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ulangi</span>
                </button>
              )}
            </div>

            {/* Progress Track */}
            <div
              role="progressbar"
              aria-label="Progres pengecekan syarat layanan"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[#EEF2F6]"
            >
              <motion.div
                className="h-full rounded-full bg-[#0B3563]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                }
              />
            </div>
          </div>

          {/* Animated Step Body */}
          <AnimatePresence mode="wait" custom={direction}>
            {screen === 'category' && (
              <motion.div
                key="screen-category"
                custom={direction}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: direction * 22 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -22 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="no-print p-5 sm:p-8"
              >
                <h3 className="font-display text-lg font-extrabold text-[#0F172A] sm:text-xl">
                  Apa jenis kegiatan yang sedang Anda urus?
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Pilih salah satu kategori yang paling sesuai dengan kebutuhan
                  Anda.
                </p>

                <div className="mt-5 flex flex-col gap-2.5">
                  {siteConfig.wizard.categories.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectCategory(item.id)}
                      className="group flex min-h-[64px] w-full items-center justify-between gap-4 rounded-2xl border border-[#DCE3EC] bg-[#F8F7F4] px-4 py-3.5 text-left transition-colors duration-150 hover:border-[#0B3563] hover:bg-white sm:px-5"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span className="tabular-nums mt-0.5 font-display text-sm font-extrabold text-[#475569] group-hover:text-[#0B3563]">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-display text-sm font-extrabold text-[#0F172A] group-hover:text-[#0B3563] sm:text-[15px]">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-[#475569]">
                            {item.hint}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className="h-4.5 w-4.5 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B3563]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {screen === 'region' && (
              <motion.div
                key="screen-region"
                custom={direction}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: direction * 22 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -22 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="no-print p-5 sm:p-8"
              >
                <p className="text-xs font-bold text-[#0F766E]">
                  Dipilih: {selectedCategoryLabel}
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold text-[#0F172A] sm:text-xl">
                  Di mana lokasi atau skala usaha Anda?
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Ketentuan PTP di Kota Banjarmasin berbeda antara Kawasan
                  Perkotaan, KPE Mantuil, dan pelaku UMK.
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  {siteConfig.wizard.regions.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectRegion(item.id)}
                      className="group flex min-h-[68px] w-full items-center justify-between gap-4 rounded-2xl border border-[#DCE3EC] bg-[#F8F7F4] px-4 py-4 text-left transition-colors duration-150 hover:border-[#0B3563] hover:bg-white sm:px-5"
                    >
                      <div className="flex min-w-0 items-start gap-3.5">
                        <span className="tabular-nums mt-0.5 font-display text-sm font-extrabold text-[#475569] group-hover:text-[#0B3563]">
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-display text-sm font-extrabold text-[#0F172A] group-hover:text-[#0B3563] sm:text-[15px]">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-[#475569]">
                            {item.hint}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className="h-4.5 w-4.5 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B3563]"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {screen === 'certificate' && (
              <motion.div
                key="screen-certificate"
                custom={direction}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: direction * 22 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -22 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="no-print p-5 sm:p-8"
              >
                <p className="text-xs font-bold text-[#0F766E]">
                  Dipilih: {selectedCategoryLabel}
                  {isBerusaha ? ` · ${selectedRegionLabel}` : ''}
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold text-[#0F172A] sm:text-xl">
                  Apakah Anda juga lanjut mengurus sertipikat atau hak tanah di
                  Kantah?
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Pertanyaan ini menentukan apakah Anda tetap memerlukan PTP.05
                  saat pendaftaran hak atas tanah.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCertificate(false)}
                    className="group flex min-h-[96px] flex-col justify-between rounded-2xl border border-[#DCE3EC] bg-[#F8F7F4] p-5 text-left transition-colors duration-150 hover:border-[#0B3563] hover:bg-white"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-extrabold text-[#0F172A] group-hover:text-[#0B3563]">
                        Tidak
                      </span>
                      <ChevronRight
                        className="h-4.5 w-4.5 text-[#94A3B8] group-hover:text-[#0B3563]"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="mt-2 text-xs leading-relaxed text-[#475569]">
                      Hanya untuk pengajuan kesesuaian kegiatan / izin usaha
                      atau bangunan saat ini.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectCertificate(true)}
                    className="group flex min-h-[96px] flex-col justify-between rounded-2xl border border-[#DCE3EC] bg-[#F8F7F4] p-5 text-left transition-colors duration-150 hover:border-[#0B3563] hover:bg-white"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-extrabold text-[#0F172A] group-hover:text-[#0B3563]">
                        Ya, Lanjut Urus Hak
                      </span>
                      <ChevronRight
                        className="h-4.5 w-4.5 text-[#94A3B8] group-hover:text-[#0B3563]"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="mt-2 text-xs leading-relaxed text-[#475569]">
                      Akan dilanjutkan ke pendaftaran tanah, pemberian hak, atau
                      pengurusan sertipikat di Kantah.
                    </span>
                  </button>
                </div>
              </motion.div>
            )}

            {screen === 'result' && outcome && (
              <motion.div
                key="screen-result"
                custom={direction}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, x: direction * 22 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -22 }
                }
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Print-Only Official Letterhead with Logo ATR/BPN */}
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
                      {isBerusaha ? ` · ${selectedRegionLabel}` : ''} · Lanjut
                      Sertipikat/Hak:{' '}
                      <strong>{lanjutSertipikat ? 'Ya' : 'Tidak'}</strong>
                    </p>
                  </div>
                </div>

                {/* Solid Outcome Summary Band */}
                <div
                  className={`border-b p-5 sm:p-8 print:border-[#CBD5E1] print:bg-white ${
                    outcome.needPtp
                      ? 'border-[#DCE3EC] bg-[#EEF2F6]'
                      : 'border-[#BBF7D0] bg-[#F0FDF4]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-3.5 py-1 text-xs font-extrabold ${
                        outcome.needPtp
                          ? 'bg-[#0B3563] text-white'
                          : 'bg-[#0F766E] text-white'
                      }`}
                    >
                      {outcome.badgeText}
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#0B3563]">
                      {outcome.ptpCode}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-extrabold text-[#0F172A] sm:text-xl">
                    {outcome.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {outcome.explanation}
                  </p>
                  <p className="mt-3 text-xs font-extrabold text-[#0B3563]">
                    Jalur layanan: {outcome.channelNote}
                  </p>
                </div>

                {/* Digital-only reminder for PTP.01 */}
                {outcome.noPhysicalFileNote && (
                  <div className="flex items-start gap-2.5 border-b border-[#E2E8F0] bg-[#FFFBEB] px-5 py-3.5 text-sm text-[#78350F] sm:px-8 print:bg-white print:text-[#0F172A]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <p className="font-semibold leading-relaxed">
                      {outcome.noPhysicalFileNote}
                    </p>
                  </div>
                )}

                {/* Interactive Printable Checklist */}
                <div className="p-5 sm:p-8">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-base font-extrabold text-[#0F172A]">
                        {outcome.checklistTitle}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {outcome.checklistSubtitle}
                      </p>
                    </div>
                    <span className="no-print tabular-nums shrink-0 rounded-full bg-[#EEF2F6] px-3 py-1 text-xs font-extrabold text-[#0B3563]">
                      {completedCount}/{totalDocs} siap
                    </span>
                  </div>

                  <ul className="mt-4 divide-y divide-[#EEF2F6]">
                    {outcome.documents.map((doc) => {
                      const checked = Boolean(checkedIds[doc.id]);
                      return (
                        <li key={doc.id} className="py-1.5">
                          <label className="flex min-h-[46px] cursor-pointer items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-[#F8F7F4]">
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
                                    ? 'text-[#475569] line-through'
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

                  <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#0B3563] px-5 text-sm font-bold text-white transition-colors hover:bg-[#08274B]"
                      >
                        <Printer className="h-4 w-4" aria-hidden="true" />
                        <span>Cetak / Simpan Checklist (PDF)</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#334155] hover:border-[#0B3563] hover:text-[#0B3563]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Cek Layanan Lain</span>
                      </button>
                    </div>

                    {completedCount === totalDocs && totalDocs > 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-extrabold text-[#166534]">
                        <CheckCircle2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Semua berkas siap
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
