import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  Globe,
  Layers,
  MapPin,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { getWitaServiceStatus, type WitaServiceStatus } from '../utils/witaStatus';

const BADGE_ICONS = {
  sla: Clock,
  scope: Layers,
  oss: Globe,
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
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#072445] via-[#0B3563] to-[#13467C] px-5 py-10 text-white shadow-ambient-lg sm:px-10 sm:py-14 lg:px-14 lg:py-16">
        {/* Subtle topographic contour & cadastral parcel SVG backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 620"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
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
          <rect width="1200" height="620" fill="url(#cadastral-grid)" />
          <path
            d="M-60 490 C 120 420, 260 540, 460 440 C 660 340, 820 420, 1020 310 C 1110 260, 1180 220, 1260 190"
            stroke="#F5B800"
            strokeWidth="1.5"
          />
          <path
            d="M-40 430 C 160 360, 290 470, 490 380 C 690 290, 860 350, 1050 245 C 1135 200, 1195 160, 1260 130"
            stroke="#DBEAFE"
            strokeWidth="1.2"
          />
          <path
            d="M-20 360 C 190 290, 320 400, 520 315 C 720 230, 880 280, 1080 185 C 1150 150, 1210 110, 1260 80"
            stroke="#DBEAFE"
            strokeWidth="1"
          />
          <path
            d="M620 -20 C 710 90, 790 120, 910 105 C 1020 90, 1100 180, 1230 270"
            stroke="#F5B800"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
          <path
            d="M740 590 C 820 510, 930 520, 1020 440 C 1090 380, 1160 390, 1240 330"
            stroke="#93C5FD"
            strokeWidth="1.1"
          />
          <polygon
            points="885,155 1015,130 1060,235 945,280 865,225"
            stroke="#F5B800"
            strokeWidth="1.4"
            fill="#F5B800"
            fillOpacity="0.06"
          />
          <circle cx="965" cy="205" r="4" fill="#F5B800" />
          <circle cx="885" cy="155" r="2.5" fill="#DBEAFE" />
          <circle cx="1015" cy="130" r="2.5" fill="#DBEAFE" />
          <circle cx="1060" cy="235" r="2.5" fill="#DBEAFE" />
          <circle cx="945" cy="280" r="2.5" fill="#DBEAFE" />
        </svg>

        <div className="relative z-10 max-w-3xl">
          {/* Live WITA service hours status indicator */}
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/18 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#E2EEF9] backdrop-blur-sm sm:text-sm">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                  witaStatus.isOpen ? 'bg-emerald-400' : 'bg-amber-300'
                }`}
              />
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  witaStatus.isOpen ? 'bg-emerald-400' : 'bg-[#F5B800]'
                }`}
              />
            </span>
            <span className="font-semibold text-white">{witaStatus.label}</span>
            <span aria-hidden="true" className="text-white/45">
              ·
            </span>
            <span className="tabular-nums text-[#DCE8F7]">
              {witaStatus.dayName}, {witaStatus.timeText} ({siteConfig.institution.serviceHours.fullLabel})
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            {siteConfig.hero.title}
          </h1>

          <p className="mt-3 font-display text-lg font-semibold text-[#F5B800] sm:text-xl">
            {siteConfig.institution.tagline}
          </p>

          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#DCE8F7]">
            {siteConfig.hero.subtitle}
          </p>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F5B800] px-6 text-base font-bold text-[#072445] shadow-sm transition-colors duration-150 hover:bg-[#FFCA2C] active:scale-[0.98]"
            >
              <span>{siteConfig.hero.primaryCta.label}</span>
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.hero.secondaryCta.href}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 text-base font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/18 active:scale-[0.98]"
            >
              <Compass className="h-4.5 w-4.5 text-[#F5B800]" aria-hidden="true" />
              <span>{siteConfig.hero.secondaryCta.label}</span>
            </a>
          </div>

          {/* 3 Highlight Badges + Official Identity Strip */}
          <div className="mt-9 border-t border-white/15 pt-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {siteConfig.hero.badges.map((badge) => {
                const Icon =
                  BADGE_ICONS[badge.id as keyof typeof BADGE_ICONS] ?? Clock;
                return (
                  <div key={badge.id} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F5B800]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-white">
                        {badge.label}
                      </p>
                      <p className="text-xs text-[#C7D9EE]">{badge.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#C7D9EE]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#F5B800]" aria-hidden="true" />
                {siteConfig.institution.office} — {siteConfig.institution.section}
              </span>
              <span aria-hidden="true" className="hidden text-white/35 sm:inline">
                |
              </span>
              <span className="font-medium text-white">
                {siteConfig.institution.motto}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
