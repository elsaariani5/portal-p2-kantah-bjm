import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ClipboardCheck, ExternalLink, Landmark } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const PILL_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

/**
 * Adapted from 21st.dev component #45733
 * ("Floating Glassmorphic Navbar with Morphing Pill Indicator" by @themeocean)
 * Re-themed to ATR/BPN Light Mode Civic-Tech tokens (#0B3563, #F5B800, #F8FAFC).
 */
export function Navbar() {
  const navItems = siteConfig.navigation.items;
  const [activeHref, setActiveHref] = useState(navItems[0]?.href ?? '#layanan');
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const desktopPillId = useId();
  const mobilePillId = useId();
  const panelId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const highlighted = hoveredHref ?? activeHref;

  const handleSelect = useCallback((href: string) => {
    setActiveHref(href);
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-30% 0px -58% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [navItems]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    wide.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      wide.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  return (
    <header className="no-print sticky top-3 z-40 mx-auto w-full max-w-6xl px-3 sm:top-4 sm:px-6">
      <div ref={rootRef} className="relative">
        <nav
          aria-label="Navigasi Utama"
          className={`flex items-center justify-between gap-2 rounded-2xl border px-2.5 py-2 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-200 lg:rounded-full lg:px-3 ${
            scrolled
              ? 'border-[#CBD5E1] bg-white/95 shadow-ambient-lg'
              : 'border-[#E2E8F0] bg-white/88 shadow-ambient'
          }`}
        >
          <a
            href="#beranda"
            className="flex min-h-[44px] items-center gap-2.5 rounded-full py-1 pl-1 pr-2 text-left transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B3563] text-[#F5B800]">
              <Landmark className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold text-[#0B3563]">
                {siteConfig.institution.shortName}
              </span>
              <span className="text-xs font-medium text-[#475569]">
                {siteConfig.institution.shortSection}
              </span>
            </span>
          </a>

          <ul
            role="list"
            className="hidden items-center gap-0.5 lg:flex"
            onPointerLeave={() => setHoveredHref(null)}
          >
            {navItems.map((item) => {
              const isActive = item.href === activeHref;
              const isHighlighted = item.href === highlighted;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelect(item.href)}
                    onPointerEnter={(e) =>
                      e.pointerType === 'mouse' && setHoveredHref(item.href)
                    }
                    onFocus={() => setHoveredHref(item.href)}
                    onBlur={() => setHoveredHref(null)}
                    className={`relative isolate inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-150 ${
                      isHighlighted ? 'text-[#0B3563]' : 'text-[#475569]'
                    }`}
                  >
                    {isHighlighted && (
                      <motion.span
                        layoutId={`nav-pill-${desktopPillId}`}
                        aria-hidden="true"
                        transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-[#EDF3FA]"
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

          <div className="hidden items-center lg:flex">
            <a
              href={siteConfig.links.surveiKepuasan}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B3563] px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#072445] active:scale-[0.98]"
            >
              <ClipboardCheck className="h-4 w-4 text-[#F5B800]" aria-hidden="true" />
              <span>{siteConfig.navigation.ctaLabel}</span>
            </a>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls={panelId}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#0B3563] transition-colors hover:bg-[#EDF3FA] lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
                  menuOpen ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-5 rounded-full bg-current transition-opacity duration-150 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
                  menuOpen ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id={panelId}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full mt-2 rounded-2xl border border-[#E2E8F0] bg-white/98 p-2.5 shadow-ambient-lg backdrop-blur-xl lg:hidden"
            >
              <ul role="list" className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = item.href === activeHref;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => handleSelect(item.href)}
                        className={`relative isolate flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'text-[#0B3563]'
                            : 'text-[#334155] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId={`nav-pill-${mobilePillId}`}
                            aria-hidden="true"
                            transition={reduceMotion ? { duration: 0 } : PILL_SPRING}
                            className="absolute inset-0 -z-10 rounded-xl bg-[#EDF3FA]"
                          />
                        )}
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-[#F5B800]"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 border-t border-[#E2E8F0] pt-2.5">
                <a
                  href={siteConfig.links.surveiKepuasan}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B3563] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#072445]"
                >
                  <ClipboardCheck className="h-4 w-4 text-[#F5B800]" aria-hidden="true" />
                  <span>{siteConfig.navigation.ctaLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
