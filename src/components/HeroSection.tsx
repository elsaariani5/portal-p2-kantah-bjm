import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

/**
 * Full-Bleed Real-Photo Editorial Hero + Compact Quick-Launcher Bar:
 * Uses real facade photograph `/assets/kantor-kantah.png` with directional Deep Navy scrim
 * (left-to-right on desktop, bottom-to-top on mobile). Compact first viewport on mobile
 * so Hero + Quick-Launcher stay airy alongside the top bar and Floating Bottom Dock.
 */
export function HeroSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="beranda"
      className="no-print bg-[#F8F7F4] pt-2.5 pb-10 sm:pt-5 sm:pb-14"
    >
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Rounded Full-Bleed Photo Hero Card */}
        <div className="relative overflow-hidden rounded-[26px] bg-[#0B3563] text-white shadow-hero sm:rounded-[28px]">
          {/* Mobile Real Building Photo Header (Compact height, crisp top signage) */}
          <div className="relative h-[195px] w-full overflow-hidden sm:h-[270px] lg:hidden">
            <img
              src={siteConfig.assets.officePhoto}
              alt={siteConfig.assets.officePhotoAlt}
              width={1575}
              height={999}
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_26%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, #0B3563 0%, rgba(11, 53, 99, 0.85) 26%, rgba(11, 53, 99, 0.12) 58%, rgba(11, 53, 99, 0) 100%)',
              }}
            />
          </div>

          {/* Desktop Real Building Photo (Right 68% bright & intact + silky left-to-right Navy scrim) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[68%] lg:block"
          >
            <img
              src={siteConfig.assets.officePhoto}
              alt=""
              width={1575}
              height={999}
              fetchPriority="high"
              className="h-full w-full object-cover object-[52%_36%]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #0B3563 0%, rgba(11, 53, 99, 0.96) 14%, rgba(11, 53, 99, 0.65) 32%, rgba(11, 53, 99, 0.16) 54%, rgba(11, 53, 99, 0.04) 100%)',
              }}
            />
          </div>

          {/* Editorial Copy Column */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 px-5 pt-1 pb-6 sm:px-8 sm:pb-10 lg:max-w-[560px] lg:px-12 lg:py-16"
          >
            <h1 className="font-display text-[26px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
              {siteConfig.hero.title}
            </h1>

            <p className="mt-2.5 font-display text-[15px] font-bold text-[#F5B800] sm:mt-3 sm:text-lg">
              {siteConfig.institution.tagline}
            </p>

            <p className="mt-2.5 max-w-[50ch] text-sm leading-relaxed text-[#E2ECF7] sm:mt-3 sm:text-[15px]">
              {siteConfig.hero.subtitle}
            </p>

            {/* Primary CTA (Single clean focus on mobile; secondary visible from sm+) */}
            <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#F5B800] px-6 text-sm font-extrabold text-[#071A30] transition-colors duration-150 hover:bg-[#E0A800] active:scale-[0.98]"
              >
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.hero.secondaryCta.href}
                className="hidden min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-[#D4E3F5] bg-[#0B3563] px-6 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#08274B] active:scale-[0.98] sm:inline-flex"
              >
                <span>{siteConfig.hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Clean Static Service Hours & Official Motto */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#245385] pt-4 text-xs text-[#D6E5F5] sm:mt-7 sm:pt-5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {siteConfig.institution.serviceHours.fullLabel}
                </span>
              </span>
              <span aria-hidden="true" className="text-[#6B96C4]">
                ·
              </span>
              <span className="font-semibold text-[#F5B800]">
                {siteConfig.institution.motto}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Compact Quick-Launcher Bar — "Mau urus apa hari ini?" */}
        <nav
          aria-label="Pintasan Cepat Layanan"
          className="relative z-20 mt-3 rounded-2xl border border-[#DCE3EC] bg-white p-3 shadow-sheet sm:mt-4 sm:rounded-3xl sm:p-5 lg:-mt-7 lg:mx-6"
        >
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2 px-1 sm:mb-3">
            <h2 className="font-display text-sm font-extrabold text-[#0B3563] sm:text-base">
              {siteConfig.quickLauncher.heading}
            </h2>
            <span className="hidden text-xs font-semibold text-[#475569] sm:inline">
              {siteConfig.institution.section}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {siteConfig.quickLauncher.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="group flex min-h-[66px] flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8F7F4] p-3 transition-colors duration-150 hover:border-[#0B3563] hover:bg-white sm:min-h-[80px] sm:rounded-2xl sm:p-4"
              >
                <div className="flex items-start justify-between gap-1.5">
                  <span className="font-display text-[13px] font-extrabold leading-snug text-[#0F172A] group-hover:text-[#0B3563] sm:text-sm">
                    {item.title}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#475569] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B3563] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-1 hidden text-xs leading-snug text-[#475569] sm:block">
                  {item.hint}
                </span>
              </a>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
