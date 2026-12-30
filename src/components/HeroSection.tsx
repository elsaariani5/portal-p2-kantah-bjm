import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

/**
 * Full-Bleed Real-Photo Editorial Hero + Quick-Launcher Bar:
 * Uses real facade photograph `/assets/kantor-kantah.png` with directional Deep Navy scrim
 * (left-to-right on desktop, bottom-to-top on mobile so signage at the top stays bright & crisp).
 * Zero SVG illustrations, zero pulsing dots, zero translucent neon pills.
 */
export function HeroSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="beranda"
      className="no-print bg-[#F8F7F4] pt-3 pb-12 sm:pt-5 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6">
        {/* Rounded Full-Bleed Photo Hero Card */}
        <div className="relative overflow-hidden rounded-[28px] bg-[#0B3563] text-white shadow-hero">
          {/* Mobile Real Building Photo Header (Unobstructed top signage + bottom-to-top scrim) */}
          <div className="relative h-[230px] w-full overflow-hidden sm:h-[300px] lg:hidden">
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
                  'linear-gradient(to top, #0B3563 0%, rgba(11, 53, 99, 0.85) 26%, rgba(11, 53, 99, 0.14) 58%, rgba(11, 53, 99, 0) 100%)',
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
            className="relative z-10 px-5 pt-2 pb-8 sm:px-8 sm:pb-10 lg:max-w-[560px] lg:px-12 lg:py-16"
          >
            <h1 className="font-display text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
              {siteConfig.hero.title}
            </h1>

            <p className="mt-3 font-display text-base font-bold text-[#F5B800] sm:text-lg">
              {siteConfig.institution.tagline}
            </p>

            <p className="mt-3 max-w-[50ch] text-sm leading-relaxed text-[#E2ECF7] sm:text-[15px]">
              {siteConfig.hero.subtitle}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F5B800] px-6 text-sm font-extrabold text-[#071A30] transition-colors duration-150 hover:bg-[#E0A800] active:scale-[0.98]"
              >
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={siteConfig.hero.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#D4E3F5] bg-[#0B3563] px-6 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#08274B] active:scale-[0.98]"
              >
                <span>{siteConfig.hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Clean Static Service Hours & Official Motto (Zero Pulsing Dots) */}
            <div className="mt-7 flex flex-col gap-2 border-t border-[#245385] pt-5 text-xs text-[#D6E5F5] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-[#F5B800]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {siteConfig.institution.serviceHours.fullLabel}
                </span>
              </span>
              <span aria-hidden="true" className="hidden text-[#6B96C4] sm:inline">
                ·
              </span>
              <span className="font-semibold text-[#F5B800]">
                {siteConfig.institution.motto}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Quick-Launcher Bar — "Mau urus apa hari ini?" */}
        <nav
          aria-label="Pintasan Cepat Layanan"
          className="relative z-20 mt-4 rounded-3xl border border-[#DCE3EC] bg-white p-4 shadow-sheet sm:p-5 lg:-mt-7 lg:mx-6"
        >
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 px-1">
            <h2 className="font-display text-sm font-extrabold text-[#0B3563] sm:text-base">
              {siteConfig.quickLauncher.heading}
            </h2>
            <span className="text-xs font-semibold text-[#475569]">
              {siteConfig.institution.section}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {siteConfig.quickLauncher.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="group flex min-h-[82px] flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8F7F4] p-3.5 transition-colors duration-150 hover:border-[#0B3563] hover:bg-white sm:p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-sm font-extrabold leading-snug text-[#0F172A] group-hover:text-[#0B3563]">
                    {item.title}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B3563]"
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-2 block text-xs leading-snug text-[#475569]">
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
