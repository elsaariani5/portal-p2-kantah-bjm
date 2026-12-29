import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Compass,
  FileCheck2,
  Globe,
  Layers,
  MapPin,
  MessageCircle,
  Route,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  getWitaServiceStatus,
  type WitaServiceStatus,
} from '../utils/witaStatus';

const BADGE_ICONS = {
  sla: Clock,
  scope: Layers,
  oss: Globe,
} as const;

const INTENT_ICONS = {
  syarat: FileCheck2,
  poligon: Compass,
  alur: Route,
  kontak: MessageCircle,
} as const;

const INTENT_ACCENTS = {
  syarat: 'bg-[#E6EFF8] text-[#0B3563]',
  poligon: 'bg-[#E6F6F0] text-[#047857]',
  alur: 'bg-[#FEF6DC] text-[#9A6700]',
  kontak: 'bg-[#EEF2FF] text-[#3730A3]',
} as const;

export function HeroSection() {
  const [witaStatus, setWitaStatus] = useState<WitaServiceStatus>(() =>
    getWitaServiceStatus(),
  );
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWitaStatus(getWitaServiceStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const heroImageSrc =
    siteConfig.assets.officePhotoUrl ?? siteConfig.assets.officeIllustration;
  const heroImageAlt = siteConfig.assets.officePhotoUrl
    ? `Foto tampak depan ${siteConfig.institution.office}`
    : siteConfig.assets.officeIllustrationAlt;

  return (
    <div id="beranda" className="no-print relative bg-[#EDF2F7]">
      {/* Full-bleed Deep Navy Hero Band */}
      <section className="relative -mt-16 overflow-hidden bg-gradient-to-br from-[#07213F] via-[#0B3563] to-[#114275] pt-24 pb-20 text-white md:-mt-[76px] md:pt-32 md:pb-24">
        {/* Topographic Contour & Cadastral Parcel SVG Backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
        >
          <defs>
            <pattern
              id="hero-cadastral-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                stroke="#93C5FD"
                strokeWidth="0.65"
                strokeOpacity="0.45"
              />
            </pattern>
          </defs>
          <rect width="1440" height="720" fill="url(#hero-cadastral-grid)" />
          <path
            d="M-60 560 C 180 470, 360 610, 620 490 C 880 370, 1080 460, 1300 320 C 1380 270, 1440 230, 1520 200"
            stroke="#DBEAFE"
            strokeWidth="1.5"
          />
          <path
            d="M-60 480 C 200 390, 390 520, 650 405 C 910 290, 1100 375, 1320 245 C 1400 198, 1455 162, 1520 135"
            stroke="#DBEAFE"
            strokeWidth="1.15"
          />
          <path
            d="M-60 640 C 210 565, 420 670, 690 570 C 950 475, 1140 535, 1360 420"
            stroke="#F5B800"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
        </svg>

        {/* Subtle warm-gold horizon accent line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F5B800]/55 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Official Identity, Headline, CTAs & Key Specs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              {/* Official Seal Identity + Live Pulsing WITA Status Pill */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-white/10 py-1.5 pl-1.5 pr-3.5 backdrop-blur-sm">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm">
                    <img
                      src={siteConfig.assets.logoAtrBpn}
                      alt={siteConfig.assets.logoAlt}
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                  </span>
                  <span className="text-xs font-bold text-white sm:text-sm">
                    {siteConfig.institution.section}
                  </span>
                </div>

                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/18 bg-[#061B33]/70 px-3 py-1.5 text-xs font-medium text-[#E2EEF9]">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    {!reduceMotion && (
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                          witaStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-300'
                        }`}
                      />
                    )}
                    <span
                      className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                        witaStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-300'
                      }`}
                    />
                  </span>
                  <span className="font-bold text-white">
                    {witaStatus.isOpen ? 'Loket Buka' : 'Di Luar Jam Loket'}
                  </span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="tabular-nums text-[#D4E5F7]">
                    {witaStatus.dayName}, {witaStatus.timeText}
                  </span>
                </div>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
                {siteConfig.hero.title}
              </h1>

              <p className="mt-3 font-display text-base font-bold text-[#FCD34D] sm:text-lg">
                {siteConfig.institution.tagline}
              </p>

              <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#D4E5F7] sm:text-base">
                {siteConfig.hero.subtitle}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={siteConfig.hero.primaryCta.href}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-6 text-sm font-extrabold text-[#061B33] shadow-sm transition-colors duration-150 hover:bg-[#FFCA2C] active:scale-[0.98] sm:text-base"
                >
                  <span>{siteConfig.hero.primaryCta.label}</span>
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </a>

                <a
                  href={siteConfig.hero.secondaryCta.href}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-sm font-bold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/18 active:scale-[0.98] sm:text-base"
                >
                  <Compass
                    className="h-4.5 w-4.5 text-[#FCD34D]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.hero.secondaryCta.label}</span>
                </a>
              </div>

              {/* 3 Compact Operational Proofs */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 border-t border-white/15 pt-5 sm:grid-cols-3">
                {siteConfig.hero.badges.map((badge) => {
                  const Icon =
                    BADGE_ICONS[badge.id as keyof typeof BADGE_ICONS] ?? Clock;
                  return (
                    <div key={badge.id} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F5B800]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="leading-tight">
                        <p className="font-display text-sm font-bold text-white">
                          {badge.label}
                        </p>
                        <p className="mt-0.5 text-xs text-[#C8DDF3]">
                          {badge.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: Framed Architectural / Building Visual Showcase */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-5"
            >
              <figure className="overflow-hidden rounded-2xl border border-white/20 bg-[#061B33]/80 shadow-spotlight">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07213F]">
                  <img
                    src={heroImageSrc}
                    alt={heroImageAlt}
                    width={800}
                    height={520}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061B33]/90 to-transparent"
                  />
                </div>

                <figcaption className="flex items-center justify-between gap-3 border-t border-white/12 bg-[#061B33]/95 px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#F5B800]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 leading-tight">
                      <p className="truncate font-display text-xs font-bold text-white sm:text-sm">
                        {siteConfig.institution.office}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#B8D2EC]">
                        {siteConfig.institution.serviceHours.fullLabel} ·{' '}
                        {siteConfig.institution.motto}
                      </p>
                    </div>
                  </div>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overlapping Quick-Intent Bar — Cuts Across Bottom Edge of Deep Navy Hero */}
      <nav
        aria-label="Pintasan Cepat Layanan"
        className="relative z-20 mx-auto -mt-10 max-w-6xl px-4 sm:-mt-12 sm:px-6"
      >
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {siteConfig.quickIntent.map((item) => {
            const Icon = INTENT_ICONS[item.id];
            const accentClass = INTENT_ACCENTS[item.id];
            return (
              <a
                key={item.id}
                href={item.href}
                className="group flex min-h-[88px] flex-col justify-between rounded-2xl border border-white bg-white p-4 shadow-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#0B3563]/30 hover:shadow-card-hover sm:p-4.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${accentClass}`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <ChevronRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B3563]"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <span className="block font-display text-sm font-extrabold leading-snug text-[#0F172A] group-hover:text-[#0B3563]">
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#475569]">
                    {item.hint}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
