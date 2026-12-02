import { Enquire } from "@/components/contact/enquire";
import { ColourVisualiser } from "@/components/grinders/colour-visualiser";
import { CompareSection } from "@/components/grinders/compare-section";
import { FeaturesSwipe } from "@/components/grinders/features-swipe";
import { FinalCtaSection } from "@/components/grinders/final-cta";
import { FlexibleGallery } from "@/components/grinders/flexible-gallery";
import { ProductHero } from "@/components/grinders/product-hero";
import { ProductOverview } from "@/components/grinders/product-overview";
import { SpecSection } from "@/components/grinders/spec-section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeader } from "@/components/site/section-header";
import { SampleNote } from "@/components/site/sample-note";
import { TextLink } from "@/components/site/text-link";
import { compareHref } from "@/lib/compare";
import type { FaqItem, Grinder, GrinderCard } from "@/lib/content/types";
import { formatDate } from "@/lib/format";
import { performanceFigures } from "@/lib/specs";
import { grinderPath, rangePath } from "@/lib/paths";

function firstSentence(text: string): string {
  const match = text.match(/^.*?[.!?](?:\s|$)/);
  return (match ? match[0] : text).trim();
}

/** The first full sentence. Migrated copy often opens with the model name alone ("Supra 68."), which is skipped. */
function positionLine(text: string, name: string): string {
  const plain = (value: string) => value.replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase();
  const trimmed = text.trim();
  const first = firstSentence(trimmed);
  const rest = trimmed.slice(first.length).trim();
  if (rest && plain(first) === plain(name)) return firstSentence(rest);
  return first;
}

export function GrinderModel({
  grinder,
  sample,
  faqs,
  siblings,
  allGrinders,
}: {
  grinder: Grinder;
  sample?: boolean;
  faqs: FaqItem[];
  siblings: GrinderCard[];
  allGrinders?: GrinderCard[];
}) {
  const figures = performanceFigures(grinder);
  const relatedCompare = compareHref([grinder.slug, ...siblings.map((item) => item.slug)]);
  // The range name is not an eyebrow here. The trail and the wordmark carry it, and above
  // the model name it only competes with the name. New and Discontinued are a status, so
  // they stay.
  const status = grinder.status === "new" ? "New" : grinder.status === "discontinued" ? "Discontinued" : "";

  const crumbs = (
    <Breadcrumbs
      overlay
      bare
      items={[
        { name: "Grinders", path: "/grinders" },
        ...(grinder.groupSlug ? [{ name: grinder.groupName || grinder.groupSlug, path: rangePath(grinder.groupSlug) }] : []),
        { name: grinder.name, path: grinderPath(grinder) },
      ]}
    />
  );

  return (
    <>
      {/* 1. HERO: Sized for 100vh (taking menu into consideration) without cutting off the grinder */}
      {grinder.imageUrl ? (
        <ProductHero
          imageUrl={grinder.imageUrl}
          alt={grinder.imageAlt || grinder.name}
          eyebrow={status || undefined}
          title={grinder.name}
          logoUrl={grinder.logoUrl}
          text={positionLine(grinder.answerFirst, grinder.name)}
          figures={figures}
          crumbs={crumbs}
          blur={grinder.imageLqip}
        >
          <Enquire
            variant="photo"
            grinder={{
              slug: grinder.slug,
              groupSlug: grinder.groupSlug,
              name: grinder.name,
              imageUrl: grinder.imageUrl,
              imageAlt: grinder.imageAlt,
            }}
          />
          <a href={relatedCompare} className="btn btn-secondary btn-on-photo">
            Compare
          </a>
        </ProductHero>
      ) : (
        <header className="frame section-tight">
          <Breadcrumbs
            items={[
              { name: "Grinders", path: "/grinders" },
              ...(grinder.groupSlug ? [{ name: grinder.groupName || grinder.groupSlug, path: rangePath(grinder.groupSlug) }] : []),
              { name: grinder.name, path: grinderPath(grinder) },
            ]}
          />
          {status ? <p className="type-eyebrow text-grey mt-4">{status}</p> : null}
          <h1 className="type-display text-black mt-4">{grinder.name}</h1>
          <p className="mt-6 max-w-xl type-lead">{positionLine(grinder.answerFirst, grinder.name)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Enquire
              variant="plain"
              grinder={{
                slug: grinder.slug,
              groupSlug: grinder.groupSlug,
                name: grinder.name,
                imageUrl: grinder.imageUrl,
                imageAlt: grinder.imageAlt,
              }}
            />
            <a href={relatedCompare} className="btn btn-secondary">
              Compare
            </a>
          </div>
        </header>
      )}

      {sample ? <SampleNote className="section-tight" /> : null}

      {/* 2. PRODUCT OVERVIEW: Two-column design with image on left and title, written copy & download button on right */}
      <ProductOverview grinder={grinder} />

      {/* 3. FEATURES SWIPE: Swiping cards with image, icon, or bold typographic high-impact styling when neither */}
      <FeaturesSwipe grinder={grinder} />

      {/* 4. COLOUR OPTION SELECTOR & VISUALISER */}
      <ColourVisualiser grinder={grinder} />

      {/* 5. IMAGE GALLERY: Super flexible, single row on desktop, slow infinite auto-scroll on mobile */}
      <FlexibleGallery gallery={grinder.gallery} modelName={grinder.name} />

      {/* 6. SPECIFICATIONS & FAQS: Integrated side-by-side section with spec table on left & FAQs on right */}
      <SpecSection grinder={grinder} faqs={faqs} />

      {/* 7. COMPARE TOOL SECTION: 3-4 cards across on big monitor */}
      <CompareSection grinder={grinder} siblings={siblings} allGrinders={allGrinders} />

      {/* Optional: Related Reading */}
      {grinder.relatedArticles && grinder.relatedArticles.length > 0 ? (
        <section className="frame section border-b border-silver">
          <SectionHeader
            eyebrow="Knowledge"
            title="Related reading"
          />
          <ul className="mt-8 divide-y divide-silver border-y border-silver">
            {grinder.relatedArticles.map((post) => (
              <li key={post.slug} className="grid gap-2 py-6 md:grid-cols-12 items-baseline">
                <div className="md:col-span-9">
                  <h3 className="type-h3 text-black">
                    <TextLink href={`/knowledge/${post.slug}`} className="link-underline">
                      {post.title}
                    </TextLink>
                  </h3>
                  <p className="mt-2 max-w-xl type-body text-grey">{post.excerpt}</p>
                </div>
                {post.publishedAt ? (
                  <p className="type-eyebrow text-grey md:col-span-3 md:text-right">{formatDate(post.publishedAt)}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* 8. FINAL CTA SECTION: High-impact banner before the footer */}
      <FinalCtaSection grinder={grinder} />
    </>
  );
}
