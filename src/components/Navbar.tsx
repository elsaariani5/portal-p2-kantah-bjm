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
  stiffness: 440,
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
  'faq',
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
    case 'faq':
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
    case 'faq':
      return '#poligon';
    case 'kontak':
      return '#kontak';
    default:
      return '';
  }
}

/**
 * Responsive GovTech Super-App Navigation:
 * - Desktop (>= 768px): Sticky Floating White Pill Navbar adapted from 21st.dev #45733 (@themeocean).
 * - Mobile (< 768px): Compact solid white top bar (zero hamburger) + Native-feel solid white
 *   Floating Pill Bottom Navigation Dock adapted from 21st.dev #8476 (@erikvalencia1) & #52886 (@xevrion).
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
      setScrolled(y > 20);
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
      { rootMargin: '-24% 0px -56% 0px', threshold: [0, 0.2, 0.45, 0.75] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Mobile Compact Top Bar (< 768px) — Zero Hamburger Menu */}
      <header className="no-print sticky top-0 z-40 border-b border-[#E2E8F0] bg-white md:hidden">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <a
            href="#beranda"
            onClick={() => handleSelectHref('#beranda')}
            className="flex min-h-[44px] min-w-0 items-center gap-2.5"
          >
            <img
              src={siteConfig.assets.logoAtrBpn}
              alt={siteConfig.assets.logoAlt}
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 object-contain"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate font-display text-sm font-extrabold text-[#0B3563]">
                {siteConfig.institution.mobileBrandShort}
              </span>
              <span className="truncate text-xs font-medium text-[#475569]">
                ATR/BPN Banjarmasin
              </span>
            </span>
          </a>

          <a
            href={siteConfig.links.surveiKepuasan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#F5B800] px-4 text-xs font-extrabold text-[#071A30] transition-colors hover:bg-[#E0A800] active:scale-[0.97]"
          >
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.navigation.mobileSurveyLabel}</span>
          </a>
        </div>
      </header>

      {/* Desktop Sticky Floating White Pill Navbar (>= 768px) */}
      <header className="no-print sticky top-3 z-40 hidden px-4 md:block sm:px-6">
        <nav
          aria-label="Navigasi Utama"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border bg-white px-3 py-1.5 transition-[box-shadow,border-color] duration-200 ${
            scrolled
              ? 'border-[#CBD5E1] shadow-nav'
              : 'border-[#DCE3EC] shadow-sheet'
          }`}
        >
          <a
            href="#beranda"
            onClick={() => handleSelectHref('#beranda')}
            className="flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-full py-1 pl-1.5 pr-3 text-left transition-opacity hover:opacity-90"
          >
            <img
              src={siteConfig.assets.logoAtrBpn}
              alt={siteConfig.assets.logoAlt}
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 object-contain"
            />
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
            className="flex items-center gap-1"
            onPointerLeave={() => setHoveredDesktopHref(null)}
          >
            {desktopNavItems.map((item) => {
              const isActive = item.href === activeDesktopHref;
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
                    className={`relative isolate inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-bold transition-colors duration-150 ${
                      isActive && !hoveredDesktopHref
                        ? 'text-white'
                        : isHighlighted
                          ? 'text-[#0B3563]'
                          : 'text-[#334155]'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId={`desktop-pill-${desktopPillId}`}
                        aria-hidden="true"
                        transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          isActive && !hoveredDesktopHref
                            ? 'bg-[#0B3563]'
                            : 'bg-[#EEF2F6]'
                        }`}
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={siteConfig.links.surveiKepuasan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full bg-[#F5B800] px-4.5 text-sm font-extrabold text-[#071A30] transition-colors duration-150 hover:bg-[#E0A800] active:scale-[0.98]"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>{siteConfig.navigation.ctaLabel}</span>
          </a>
        </nav>
      </header>

      {/* Mobile Native-Feel Floating Pill Bottom Navigation Dock (< 768px) */}
      <nav
        aria-label="Navigasi Bawah Mobile"
        style={{
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
        className="no-print print:hidden fixed inset-x-3 bottom-3 z-40 md:hidden"
      >
        <div className="mx-auto max-w-md rounded-full border border-[#CBD5E1] bg-white p-1.5 shadow-dock">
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
                    className={`relative isolate flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-full px-1 py-1.5 text-center transition-colors duration-150 ${
                      isActive
                        ? 'text-white'
                        : 'text-[#334155] hover:bg-[#F8F7F4] hover:text-[#0B3563]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`mobile-dock-pill-${mobileDockPillId}`}
                        aria-hidden="true"
                        transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-[#0B3563]"
                      />
                    )}
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 ${
                        isActive ? 'text-[#F5B800]' : 'text-[#0B3563]'
                      }`}
                      strokeWidth={isActive ? 2.2 : 1.9}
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
