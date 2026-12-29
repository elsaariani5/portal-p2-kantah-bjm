import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

/**
 * Secondary Dark Band — Deep Slate Navy (#102A43):
 * High-contrast PTP map color legend + 7 native exclusive <details> FAQ accordions
 * (all closed by default; natively discoverable via browser Find-in-Page per Modern Web Guidance).
 */
export function FaqSimbologiSection() {
  return (
    <section
      id="panduan-warna"
      className="no-print bg-[#102A43] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 3-Color PTP Map Result Legend on Dark Slate Navy */}
        <div>
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {siteConfig.simbologi.heading}
            </h2>
            <p className="mt-2 text-[15px] text-[#D4E5F7] sm:text-base">
              {siteConfig.simbologi.description}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {siteConfig.simbologi.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#173756] p-5 shadow-spotlight sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: item.darkBadgeBg,
                        borderColor: item.darkBadgeBorder,
                        color: item.darkBadgeText,
                      }}
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-extrabold"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: item.hex }}
                        className="h-2.5 w-2.5 rounded-full"
                      />
                      {item.colorName} · {item.status}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: item.hex }}
                      className="h-3.5 w-3.5 rounded-full ring-4 ring-white/10"
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#E8F1FA]">
                    {item.shortMeaning}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/12 pt-3 text-xs leading-relaxed text-[#B8D2EC]">
                  {item.implication}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* 7 FAQ Accordion — All Closed by Default, WCAG AA+ Light Ink on Deep Slate Navy */}
        <div className="mt-16 grid grid-cols-1 gap-7 border-t border-white/12 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {siteConfig.faq.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#D4E5F7]">
              {siteConfig.faq.description}
            </p>
          </div>

          <div
            aria-label="Daftar Pertanyaan Umum Layanan PTP"
            className="space-y-3 lg:col-span-8"
          >
            {siteConfig.faq.items.map((item) => (
              <details
                key={item.id}
                name="faq-p2-kantah"
                className="group overflow-hidden rounded-2xl border border-white/14 bg-[#173756] transition-colors open:border-[#F5B800]/45 open:bg-[#1B4063]"
              >
                <summary className="flex min-h-[58px] cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left select-none hover:bg-white/[0.04] sm:px-6">
                  <span className="font-display text-[15px] font-bold leading-snug text-white sm:text-base">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F5B800] transition-transform duration-200 group-open:rotate-180 group-open:bg-[#F5B800] group-open:text-[#061B33]"
                  >
                    <ChevronDown className="h-4.5 w-4.5" />
                  </span>
                </summary>

                <div className="border-t border-white/12 px-5 pt-3.5 pb-5 sm:px-6">
                  <p className="text-sm leading-relaxed text-[#E4EFFA] sm:text-[15px]">
                    {item.answer}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#A5C6E8]">
                    Topik: {item.tag}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
