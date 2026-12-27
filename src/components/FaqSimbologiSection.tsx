import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function FaqSimbologiSection() {
  // All FAQ items start closed by default for calm progressive disclosure
  const [openId, setOpenId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section className="no-print mx-auto max-w-6xl px-3 pt-16 sm:px-6 sm:pt-24">
      {/* Compact Horizontal Legend for 3 PTP Map Colors */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#F1F5F9] px-5 py-4 sm:px-6">
          <h2 className="font-display text-lg font-extrabold text-[#0B3563]">
            {siteConfig.simbologi.heading}
          </h2>
          <p className="mt-0.5 text-sm text-[#64748B]">
            {siteConfig.simbologi.description}
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] md:grid-cols-3 md:divide-x md:divide-y-0">
          {siteConfig.simbologi.items.map((item) => (
            <div key={item.id} className="p-4 sm:p-5">
              <span
                style={{
                  backgroundColor: item.tintBg,
                  color: item.textColor,
                  borderColor: item.borderColor,
                }}
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.hex }}
                  className="h-2 w-2 rounded-full"
                />
                {item.colorName} · {item.status}
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {item.shortMeaning}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth FAQ Accordion — All Closed by Default */}
      <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
            {siteConfig.faq.heading}
          </h2>
          <p className="mt-2 text-[15px] text-[#475569]">
            {siteConfig.faq.description}
          </p>
        </div>

        <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white lg:col-span-8">
          {siteConfig.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="px-5 sm:px-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:text-[#0B3563]"
                >
                  <span className="font-display text-[15px] font-bold text-[#0F172A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4.5 w-4.5 shrink-0 text-[#64748B] transition-transform duration-200 ${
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
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pr-2">
                        <p className="text-sm leading-relaxed text-[#475569]">
                          {item.answer}
                        </p>
                        <p className="mt-2 text-xs font-medium text-[#64748B]">
                          Topik: {item.tag}
                        </p>
                      </div>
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
