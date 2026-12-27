import { useEffect, useState } from 'react';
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
import { getWitaServiceStatus, type WitaServiceStatus } from '../utils/witaStatus';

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

export function HeroSection() {
  const [witaStatus, setWitaStatus] = useState<WitaServiceStatus>(() =>
    getWitaServiceStatus(),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWitaStatus(getWitaServiceStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="beranda"
      className="no-print relative mx-auto mt-3 max-w-6xl px-3 sm:mt-4 sm:px-6"
    >
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#072445] via-[#0B3563] to-[#124174] px-5 py-9 text-white shadow-ambient-lg sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        {/* Subtle topographic contour & cadastral parcel SVG backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 560"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
        >
          <defs>
            <pattern
              id="cadastral-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                stroke="#93C5FD"
                strokeWidth="0.6"
                strokeOpacity="0.4"
              />
            </pattern>
          </defs>
          <rect width="1200" height="560" fill="url(#cadastral-grid)" />
          <path
            d="M-60 460 C 120 390, 260 510, 460 410 C 660 310, 820 390, 1020 280 C 1110 230, 1180 190, 1260 160"
            stroke="#DBEAFE"
            strokeWidth="1.4"
          />
          <path
            d="M-40 390 C 160 320, 290 430, 490 340 C 690 250, 860 310, 1050 215 C 1135 170, 1195 130, 1260 100"
            stroke="#DBEAFE"
            strokeWidth="1.1"
          />
          <polygon
            points="895,135 1025,112 1068,215 952,258 874,205"
            stroke="#DBEAFE"
            strokeWidth="1.3"
            fill="#FFFFFF"
            fillOpacity="0.05"
          />
          <circle cx="972" cy="184" r="3.5" fill="#F5B800" />
        </svg>

        <div className="relative z-10 max-w-3xl">
          {/* Live WITA service hours status pill */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#E2EEF9] backdrop-blur-sm">
            <span className="relative flex h-2 w-2 shrink-0">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                  witaStatus.isOpen ? 'bg-emerald-400' : 'bg-slate-300'
                }`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  witaStatus.isOpen ? 'bg-emerald-400' : 'bg-slate-300'
                }`}
              />
            </span>
            <span className="font-semibold text-white">{witaStatus.label}</span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="tabular-nums text-[#DCE8F7]">
              {witaStatus.dayName}, {witaStatus.timeText} (
              {siteConfig.institution.serviceHours.fullLabel})
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            {siteConfig.hero.title}
          </h1>

          <p className="mt-2.5 font-display text-base font-semibold text-[#DCE8F7] sm:text-lg">
            {siteConfig.institution.tagline}
          </p>

          <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#C7D9EE] sm:text-base">
            {siteConfig.hero.subtitle}
          </p>

          {/* Primary CTAs — Gold reserved strictly for 1 signature Hero CTA */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-6 text-sm font-bold text-[#072445] shadow-sm transition-colors duration-150 hover:bg-[#FFCA2C] active:scale-[0.98] sm:text-base"
            >
              <span>{siteConfig.hero.primaryCta.label}</span>
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/8 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/16 active:scale-[0.98] sm:text-base"
            >
              <Compass className="h-4.5 w-4.5 text-[#DCE8F7]" aria-hidden="true" />
              <span>{siteConfig.hero.secondaryCta.label}</span>
            </a>
          </div>

          {/* Minimal 3 Highlights + Official Office Line */}
          <div className="mt-7 border-t border-white/15 pt-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {siteConfig.hero.badges.map((badge) => {
                const Icon =
                  BADGE_ICONS[badge.id as keyof typeof BADGE_ICONS] ?? Clock;
                return (
                  <div key={badge.id} className="flex items-center gap-2.5">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#93C5FD]"
                      aria-hidden="true"
                    />
                    <div className="leading-tight">
                      <p className="font-display text-sm font-bold text-white">
                        {badge.label}
                      </p>
                      <p className="text-xs text-[#C7D9EE]">{badge.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C7D9EE]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
                {siteConfig.institution.office} — {siteConfig.institution.section}
              </span>
              <span aria-hidden="true" className="hidden text-white/30 sm:inline">
                ·
              </span>
              <span className="font-medium text-white">
                {siteConfig.institution.motto}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick-Intent Bar — 4 clean shortcuts (1 row on desktop, 2x2 on mobile) */}
      <nav
        aria-label="Pintasan Cepat Layanan"
        className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {siteConfig.quickIntent.map((item) => {
          const Icon = INTENT_ICONS[item.id];
          return (
            <a
              key={item.id}
              href={item.href}
              className="group flex min-h-[76px] flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-ambient transition-colors duration-150 hover:border-[#0B3563]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon
                    className="h-4.5 w-4.5 shrink-0 text-[#0B3563]"
                    aria-hidden="true"
                  />
                  <span className="font-display text-sm font-bold text-[#0F172A] group-hover:text-[#0B3563]">
                    {item.title}
                  </span>
                </div>
                <ChevronRight
                  className="hidden h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0B3563] sm:block"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-xs text-[#64748B]">{item.hint}</p>
            </a>
          );
        })}
      </nav>
    </section>
  );
}
