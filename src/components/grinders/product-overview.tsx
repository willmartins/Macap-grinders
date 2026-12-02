import Image from "next/image";

import { DownloadIcon } from "@/components/site/icons";
import { SectionHeader } from "@/components/site/section-header";
import { TextLink } from "@/components/site/text-link";
import type { Grinder } from "@/lib/content/types";
import { focusFor } from "@/lib/imagery";
import { specEntries } from "@/lib/specs";

function plain(value: string): string {
  return value.replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase();
}

/** The answer-first line, without a title that is only the model name. */
function answerParts(grinder: Grinder): { title: string; description?: string } {
  const source = grinder.answerFirst.trim() || grinder.shortDescription.trim();
  if (!source) return { title: grinder.name };
  const take = (value: string) => {
    const match = value.match(/^.*?[.!?](?:\s|$)/);
    const sentence = (match ? match[0] : value).trim();
    return { sentence, rest: value.slice(sentence.length).trim() };
  };
  let { sentence, rest } = take(source);
  if (rest && plain(sentence) === plain(grinder.name)) {
    const next = take(rest);
    sentence = next.sentence;
    rest = next.rest;
  }
  const summary = grinder.shortDescription.trim();
  const description = rest || (summary && summary !== sentence && summary !== source ? summary : undefined);
  return { title: sentence, description };
}

export function ProductOverview({
  grinder,
  videoUrl,
}: {
  grinder: Grinder;
  videoUrl?: string | null;
}) {
  const overviewImage =
    grinder.gallery && grinder.gallery.length > 0
      ? grinder.gallery[0]
      : grinder.imageUrl
        ? { url: grinder.imageUrl, alt: grinder.imageAlt || grinder.name, lqip: grinder.imageLqip }
        : null;
  const copy = answerParts(grinder);
  const ticker = specEntries(grinder)
    .filter((row) => row.label !== "Audience" && row.label !== "Status" && row.label !== "Features")
    .map((row) => `${row.label} ${row.value}`);
  const marqueeString = `${(ticker.length ? ticker : ["Macap, Venice area, since 1930"]).join("  +  ")}  +  `;

  return (
    <section className="section bg-white border-b border-silver overflow-hidden !pb-0" aria-labelledby="overview-heading">
      <div className="frame">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14 lg:gap-20 pb-12 sm:pb-16">
          {/* Left Column: 4:5 Aspect Ratio supporting Video with Image backup */}
          <div className="md:col-span-6 lg:col-span-5 relative">
            {/* Since 1930, set around the year. */}
            <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 z-20 h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-off-black text-white border border-white/20 shadow-2xl flex items-center justify-center p-1.5 select-none pointer-events-none">
              <svg viewBox="0 0 100 100" className="h-full w-full motion-safe:animate-[spin_60s_linear_infinite]">
                <defs>
                  <path
                    id="circleTextPath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                </defs>
                <text fill="currentColor" fontSize="8.2" fontWeight="600" letterSpacing="0.16em">
                  <textPath href="#circleTextPath" startOffset="0%">
                    MACAP • SINCE 1930 • VENICE •
                  </textPath>
                </text>
              </svg>

              {/* Center emblem icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="type-eyebrow text-yellow">1930</span>
              </div>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden border border-silver bg-silver">
              {videoUrl ? (
                <video
                  src={videoUrl}
                  poster={overviewImage?.url || undefined}
                  preload="none"
                  muted
                  loop
                  playsInline
                  controls
                  className="h-full w-full object-cover"
                />
              ) : overviewImage?.url ? (
                <Image
                  src={overviewImage.url}
                  alt={overviewImage.alt || grinder.name}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 92vw"
                  placeholder={overviewImage?.lqip ? "blur" : "empty"}
                  blurDataURL={overviewImage?.lqip || undefined}
                  className="object-cover"
                  style={{ objectPosition: focusFor(overviewImage.url) }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center type-body text-grey">
                  Photography to follow
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Title, one short paragraph, and the spec sheet download */}
          <div className="flex flex-col justify-center md:col-span-6 lg:col-span-7">
            <SectionHeader id="overview-heading" title={copy.title} description={copy.description} />

            <div className="mt-8 flex flex-wrap items-center gap-6">
              {grinder.catalogueUrl ? (
                <a
                  href={grinder.catalogueUrl}
                  className="btn btn-no-arrow"
                  data-analytics="download"
                  data-slug={grinder.slug}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {grinder.catalogueLabel || "Download spec sheet"}
                  <DownloadIcon />
                </a>
              ) : null}
              <TextLink href="#specifications" className="type-body font-semibold text-black link-underline">
                View specifications table
              </TextLink>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Technical Monospace Marquee across the bottom */}
      <div className="w-full border-t border-silver bg-white py-3.5 overflow-hidden">
        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes overview-marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .overview-marquee-track {
                display: flex;
                width: max-content;
                animation: overview-marquee 75s linear infinite;
              }
              .overview-marquee-track:hover {
                animation-play-state: paused;
              }
              @media (prefers-reduced-motion: reduce) {
                .overview-marquee-track {
                  animation: none;
                }
              }
            `,
          }}
        />
        <div className="overview-marquee-track whitespace-nowrap type-eyebrow text-grey select-none">
          <span className="px-4">{marqueeString}</span>
          <span className="px-4">{marqueeString}</span>
        </div>
      </div>
    </section>
  );
}
