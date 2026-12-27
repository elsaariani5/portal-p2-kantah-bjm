import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function FaqSimbologiSection() {
  const [openId, setOpenId] = useState<string | null>(
    siteConfig.faq.items[0]?.id ?? null,
  );
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-20">
      {/* Part 1: 3 Simbologi Warna Baku Peta PTP */}
      <div>
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.simbologi.heading}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base text-[#475569]">
            {siteConfig.simbologi.description}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {siteConfig.simbologi.items.map((item) => (
            <article
              key={item.id}
              style={{
                backgroundColor: item.tintBg,
                borderColor: item.borderColor,
              }}
              className="flex flex-col justify-between rounded-2xl border p-6"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.hex }}
                    className="h-6 w-6 shrink-0 rounded-full ring-4 ring-white"
                  />
                  <div>
                    <span
                      style={{ color: item.textColor }}
                      className="block text-xs font-bold uppercase tracking-wide"
                    >
                      Warna {item.colorName}
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-[#0F172A]">
                      {item.status}
                    </h3>
                  </div>
                </div>
                <p className="mt-3.5 text-[15px] leading-relaxed text-[#334155]">
                  {item.meaning}
                </p>
              </div>
              <p
                style={{ color: item.textColor }}
                className="mt-4 border-t border-black/10 pt-3 text-xs font-semibold leading-relaxed"
              >
                {item.implication}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Part 2: Smooth FAQ Accordion */}
      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.faq.heading}
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            {siteConfig.faq.description}
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white shadow-ambient lg:col-span-8">
          {siteConfig.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="px-5 py-1 sm:px-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#0B3563]"
                >
                  <div>
                    <span className="block text-xs font-semibold text-[#0B3563]">
                      {item.tag}
                    </span>
                    <span className="mt-0.5 block font-display text-base font-bold text-[#0F172A]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0B3563]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={
                        reduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        reduceMotion
                          ? { opacity: 1 }
                          : { height: 'auto', opacity: 1 }
                      }
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-2 text-[15px] leading-relaxed text-[#475569]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
