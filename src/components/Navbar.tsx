import { useCallback, useEffect, useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ClipboardCheck,
  Compass,
  FileCheck2,
  Home,
  LayoutGrid,
  MessageCircle,
} from 'lucide-react';
import { siteConfig, type MobileDockItem } from '../data/siteConfig';

const PILL_SPRING = {
  type: 'spring' as const,
  stiffness: 430,
  damping: 34,
  mass: 0.78,
};

const MOBILE_DOCK_ICONS: Record<MobileDockItem['id'], typeof Home> = {
  beranda: Home,
  layanan: LayoutGrid,
  syarat: FileCheck2,
  poligon: Compass,
  kontak: MessageCircle,
};

const OBSERVED_SECTION_IDS = [
  'beranda',
  'layanan',
  'cek-syarat',
  'alur',
  'poligon',
  'panduan-warna',
  'kontak',
] as const;

function mapSectionToMobileHref(sectionId: string): string {
  switch (sectionId) {
    case 'beranda':
      return '#beranda';
    case 'layanan':
      return '#layanan';
    case 'cek-syarat':
    case 'alur':
      return '#cek-syarat';
    case 'poligon':
    case 'panduan-warna':
      return '#poligon';
    case 'kontak':
      return '#kontak';
    default:
      return '#beranda';
  }
}

function mapSectionToDesktopHref(sectionId: string): string {
  switch (sectionId) {
    case 'layanan':
      return '#layanan';
    case 'cek-syarat':
      return '#cek-syarat';
    case 'alur':
      return '#alur';
    case 'poligon':
    case 'panduan-warna':
      return '#poligon';
    case 'kontak':
      return '#kontak';
    default:
      return '#layanan';
  }
}

/**
 * Dual-mode responsive navigation:
 * - Desktop (>= 768px): Sticky Glass Top Navbar adapted from 21st.dev #45733 (@themeocean).
 * - Mobile (< 768px): Clean compact top bar (no hamburger) + Floating Bottom Navigation Dock
 *   adapted from 21st.dev #8476 ("Floating Dock Navigation" by @erikvalencia1) with Framer Motion morphing pill.
 */
export function Navbar() {
  const desktopNavItems = siteConfig.navigation.items;
  const mobileDockItems = siteConfig.navigation.mobileDockItems;

  const [activeSectionId, setActiveSectionId] = useState<string>('beranda');
  const [hoveredDesktopHref, setHoveredDesktopHref] = useState<string | null>(
    null,
  );
  const [scrolled, setScrolled] = useState(false);

  const desktopPillId = useId();
  const mobileDockPillId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const activeDesktopHref = mapSectionToDesktopHref(activeSectionId);
  const highlightedDesktop = hoveredDesktopHref ?? activeDesktopHref;
  const activeMobileHref = mapSectionToMobileHref(activeSectionId);

  const handleSelectHref = useCallback((href: string) => {
    const id = href.replace('#', '');
    if (id) setActiveSectionId(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y < 140) {
        setActiveSectionId('beranda');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) {
          setActiveSectionId('beranda');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.45, 0.75] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Mobile Compact Top Bar (< 768px) — Zero Hamburger Menu */}
      <header className="no-print sticky top-0 z-40 border-b border-white/12 bg-[#07213F]/95 backdrop-blur-md md:hidden">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-3.5">
          <a
            href="#beranda"
            onClick={() => handleSelectHref('#beranda')}
            className="flex min-h-[44px] min-w-0 items-center gap-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-1 ring-white/25">
              <img
                src={siteConfig.assets.logoAtrBpn}
                alt={siteConfig.assets.logoAlt}
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate font-display text-sm font-extrabold text-white">
                {siteConfig.institution.mobileBrandShort}
              </span>
              <span className="truncate text-xs font-medium text-[#B8D2EC]">
                ATR/BPN Banjarmasin
              </span>
            </span>
          </a>

          <a
            href={siteConfig.links.surveiKepuasan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#F5B800] px-3.5 text-xs font-extrabold text-[#061B33] shadow-sm transition-colors hover:bg-[#FFCA2C] active:scale-[0.97]"
          >
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.navigation.mobileSurveyLabel}</span>
          </a>
        </div>
      </header>

      {/* Desktop Sticky Glass Top Navbar (>= 768px) */}
      <header className="no-print sticky top-0 z-40 hidden bg-[#07213F]/0 px-4 pt-3 pb-1 md:block sm:px-6">
        <nav
          aria-label="Navigasi Utama"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border px-3 py-1.5 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-200 ${
            scrolled
              ? 'border-[#CBD5E1] bg-white/95 shadow-card-hover'
              : 'border-white/70 bg-white/92 shadow-card'
          }`}
        >
          <a
            href="#beranda"
            onClick={() => handleSelectHref('#beranda')}
            className="flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2.5 text-left transition-opacity hover:opacity-90"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white p-0.5 ring-1 ring-[#DCE5F0]">
              <img
                src={siteConfig.assets.logoAtrBpn}
                alt={siteConfig.assets.logoAlt}
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-extrabold text-[#0B3563]">
                {siteConfig.institution.shortName}
              </span>
              <span className="text-xs font-medium text-[#475569]">
                {siteConfig.institution.shortSection}
              </span>
            </span>
          </a>

          <ul
            role="list"
            className="flex items-center gap-0.5"
            onPointerLeave={() => setHoveredDesktopHref(null)}
          >
            {desktopNavItems.map((item) => {
              const isActive =
                activeSectionId !== 'beranda' &&
                item.href === activeDesktopHref;
              const isHighlighted = item.href === highlightedDesktop;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectHref(item.href)}
                    onPointerEnter={(e) =>
                      e.pointerType === 'mouse' &&
                      setHoveredDesktopHref(item.href)
                    }
                    onFocus={() => setHoveredDesktopHref(item.href)}
                    onBlur={() => setHoveredDesktopHref(null)}
                    className={`relative isolate inline-flex min-h-[42px] items-center rounded-full px-3 text-sm font-semibold transition-colors duration-150 lg:px-3.5 ${
                      isHighlighted ? 'text-[#0B3563]' : 'text-[#334155]'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId={`desktop-nav-pill-${desktopPillId}`}
                        aria-hidden="true"
                        transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-[#E8F0FA]"
                      />
                    )}
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="ml-1.5 h-1.5 w-1.5 rounded-full bg-[#F5B800]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={siteConfig.links.surveiKepuasan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full bg-[#F5B800] px-4 text-sm font-extrabold text-[#061B33] shadow-sm transition-colors duration-150 hover:bg-[#FFCA2C] active:scale-[0.98]"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.navigation.ctaLabel}</span>
          </a>
        </nav>
      </header>

      {/* Mobile Floating Bottom Navigation Dock (< 768px) — Always Crisp Over Dark & Light Bands */}
      <nav
        aria-label="Navigasi Bawah Mobile"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
        className="no-print print:hidden fixed inset-x-3 bottom-3 z-40 md:hidden"
      >
        <div className="mx-auto max-w-md rounded-2xl border border-[#0B3563]/15 bg-white/96 p-1.5 shadow-dock ring-1 ring-white/85 backdrop-blur-xl">
          <ul role="list" className="grid grid-cols-5 gap-1">
            {mobileDockItems.map((item) => {
              const Icon = MOBILE_DOCK_ICONS[item.id];
              const isActive = item.href === activeMobileHref;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectHref(item.href)}
                    className={`relative isolate flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-center transition-colors duration-150 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0B3563]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`mobile-dock-pill-${mobileDockPillId}`}
                        aria-hidden="true"
                        transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#0B3563] shadow-sm"
                      />
                    )}
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 ${
                        isActive ? 'text-[#F5B800]' : 'text-[#0B3563]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-bold leading-none tracking-tight">
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
