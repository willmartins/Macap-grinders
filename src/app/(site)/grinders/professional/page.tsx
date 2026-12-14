import { Suspense } from "react";

import { JsonLd } from "@/components/site/json-ld";
import { ContentPage } from "@/components/site/content-page";
import { TextLink } from "@/components/site/text-link";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/metadata";
import { audiencePages, dealersPath } from "@/lib/paths";
import { draftPerspective } from "@/sanity/lib/draft";
import { loadJourney, loadRanges, loadShell } from "@/sanity/lib/load";
import { PageLoading } from "@/components/site/page-loading";

const audience = "business" as const;
const page = audiencePages[audience];

export async function generateMetadata() {
  const journey = await loadJourney("professional", "published");
  return buildMetadata({
    title: journey.seo.title || journey.title,
    description: journey.seo.description || journey.introduction,
    path: page.path,
    noIndex: journey.seo.noIndex,
    canonical: journey.seo.canonical,
  });
}

async function AudienceContent() {
  const perspective = await draftPerspective();
  const [journey, { ranges }, shell] = await Promise.all([
    loadJourney("professional", perspective),
    loadRanges(perspective),
    loadShell(perspective),
  ]);
  const rangeSlugs = new Set(ranges.map((range) => range.slug));
  return (
    <>
      <ContentPage
        page={journey}
        journey="professional"
        context={{
          ranges: ranges.filter((range) => range.audience === audience || range.audience === "both"),
          // A collection that shares a range's slug is shadowed by the range, so it is left out.
          collections: shell.collections.filter(
            (item) => (item.audience === audience || item.audience === "both") && !rangeSlugs.has(item.slug),
          ),
        }}
      />
      <section className="section border-t border-silver" aria-labelledby="become-a-dealer">
        <div className="frame flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 id="become-a-dealer" className="type-h3 text-black">
              Sell Macap grinders
            </h2>
            <p className="type-body mt-2 text-grey">
              Request the dealer information pack to explore partnering with Macap in your market.
            </p>
          </div>
          <TextLink href={dealersPath} className="type-body font-semibold text-black link-underline">
            Become a dealer
          </TextLink>
        </div>
      </section>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Macap", path: "/" },
          { name: "Grinders", path: "/grinders" },
          { name: page.label, path: page.path },
        ])}
      />
    </>
  );
}

export default function ProfessionalGrindersPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <AudienceContent />
    </Suspense>
  );
}
