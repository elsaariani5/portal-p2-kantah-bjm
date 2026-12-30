import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

/**
 * Minimalist Hairline FAQ Accordion on Pure White (#FFFFFF):
 * Inspired by 21st.dev #501 ("Accordion" by @originui) & #9602 ("Interactive Accordion").
 * All 7 items start closed by default; uses native exclusive <details name="...">
 * so browser Find-in-Page automatically reveals matching answers (Modern Web Guidance).
 */
export function FaqSimbologiSection() {
  return (
    <section
      id="faq"
      className="no-print border-y border-[#E6E2D8] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-extrabold text-[#0B3563] sm:text-3xl">
              {siteConfig.faq.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#475569]">
              {siteConfig.faq.description}
            </p>
          </div>

          <div
            aria-label="Daftar Pertanyaan Umum Layanan PTP"
            className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] lg:col-span-8"
          >
            {siteConfig.faq.items.map((item) => (
              <details key={item.id} name="faq-p2-kantah" className="group">
                <summary className="flex min-h-[60px] cursor-pointer items-center justify-between gap-4 py-4 text-left select-none transition-colors hover:text-[#0B3563]">
                  <span className="font-display text-[15px] font-bold leading-snug text-[#0F172A] group-open:text-[#0B3563] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#475569] transition-transform duration-200 group-open:rotate-180 group-open:text-[#0B3563]"
                  />
                </summary>

                <div className="pb-5 pr-4">
                  <p className="text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                    {item.answer}
                  </p>
                  <p className="mt-2.5 text-xs font-bold text-[#475569]">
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
