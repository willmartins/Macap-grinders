import { FaqList } from "@/components/grinders/faq-list";
import { PinIcon } from "@/components/site/icons";
import type { FaqItem, Range } from "@/lib/content/types";

/**
 * The row that closes a range page before the other ranges: an enquiry on the left,
 * the range's questions on the right. One dark ground runs under both halves, with a
 * hairline between them, so the two read as one section rather than two blocks.
 */
export function RangeContactFaqs({ range, faqs }: { range: Range; faqs: FaqItem[] }) {
  return (
    <section
      className="relative isolate overflow-hidden bg-off-black text-white"
      aria-labelledby="range-cta-heading"
    >
      {/* The same quiet lift as the grinder page's closing call to action. */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-radial-[circle_at_30%_40%] from-white/6 to-transparent to-70%"
        aria-hidden="true"
      />

      <div className="frame relative z-10">
        <div className="grid lg:grid-cols-2">
          {/* Left: the enquiry. */}
          <div className="py-[var(--space-standard)] lg:pr-14" data-reveal-group>
            <p className="type-eyebrow mb-2.5 text-yellow">Macap, since 1930</p>
            <h2 id="range-cta-heading" className="type-h2 text-white">
              Enquire about the {range.name} range.
            </h2>
            <p className="mt-3 max-w-md type-lead text-white/80">
              Tell us how you will use it and we will help you pick the right model, or find a distributor for your country.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="/contact" className="btn btn-on-photo">
                Contact Macap
              </a>
              <a href="/distributors" className="btn btn-secondary btn-on-photo">
                <PinIcon />
                Find a distributor
              </a>
            </div>
          </div>

          {/* Right: the questions, on a hairline that becomes the divide on a wide screen. */}
          <div className="border-t border-white/15 pt-10 pb-[var(--space-standard)] lg:border-t-0 lg:border-l lg:py-[var(--space-standard)] lg:pl-14">
            <h2 data-reveal className="type-h3 text-white">Questions</h2>
            <div className="mt-6">
              <FaqList faqs={faqs} tone="dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
