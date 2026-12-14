import Image from "next/image";
import { Suspense } from "react";

import { DealerEnquiryForm } from "@/components/dealers/dealer-enquiry-form";
import { DealerPackLink } from "@/components/dealers/dealer-pack-link";
import { GrinderCardView } from "@/components/grinders/grinder-card";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ImmersiveBand } from "@/components/site/immersive-band";
import { JsonLd } from "@/components/site/json-ld";
import { SampleNote } from "@/components/site/sample-note";
import { SectionHeader } from "@/components/site/section-header";
import { pageShots } from "@/lib/imagery";
import { webPageJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/metadata";
import { dealersPath } from "@/lib/paths";
import { draftPerspective } from "@/sanity/lib/draft";
import { loadDealers } from "@/sanity/lib/load";
import { PageLoading } from "@/components/site/page-loading";

export async function generateMetadata() {
  const page = await loadDealers("published");
  return buildMetadata({
    title: page.seo.title || page.title,
    description: page.seo.description || page.introduction,
    path: dealersPath,
    noIndex: page.seo.noIndex,
    canonical: page.seo.canonical,
    image: page.seo.imageUrl,
  });
}

async function DealersContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [search, perspective] = await Promise.all([searchParams, draftPerspective()]);
  const enquiry = typeof search.enquiry === "string" ? search.enquiry : "";
  const page = await loadDealers(perspective);
  const shot = pageShots.dose;

  return (
    <article>
      <header className="section-tight border-b border-silver">
        <div className="frame">
          <div className="grid items-center gap-[var(--gap-block)] md:grid-cols-2">
            <div className="min-w-0" data-enter>
              <p className="type-eyebrow text-grey">Dealers</p>
              <h1 className="type-h1 mt-3 text-black">{page.title}</h1>
              {page.introduction ? <p className="type-lead mt-5 max-w-xl text-grey">{page.introduction}</p> : null}
              <p className="mt-8">
                <DealerPackLink label={page.heroCtaLabel} />
              </p>
            </div>
            <div className="relative aspect-[3/2] min-w-0 overflow-hidden border border-silver bg-light-grey" data-enter-media>
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                priority
                sizes="(min-width: 768px) 40rem, 100vw"
                className="object-cover"
                style={{ objectPosition: shot.focus }}
              />
            </div>
          </div>
        </div>
      </header>

      {page.sample ? <SampleNote /> : null}
      {page.photoBandIsSample && !page.sample ? <SampleNote /> : null}

      <ImmersiveBand id="dealer-band" band={page.photoBand} />

      {page.whyPartnerPoints.length ? (
        <section className="section border-b border-silver bg-white" aria-labelledby="why-partner">
          <div className="frame">
            <SectionHeader id="why-partner" title={page.whyPartnerHeading} />
            <ul className="mt-10 grid list-none gap-[var(--gap-inner)] sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
              {page.whyPartnerPoints.map((point) => (
                <li key={point._key} className="flex h-full min-w-0 flex-col border border-silver bg-white p-6">
                  <h3 className="type-h3 text-black">{point.title}</h3>
                  <p className="type-body mt-3 text-grey">{point.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {page.heroProductsHeading ? (
        <section className="section border-b border-silver bg-light-grey" aria-labelledby="hero-grinders">
          <div className="frame">
            <SectionHeader
              id="hero-grinders"
              title={page.heroProductsHeading}
              description={page.heroProductsIntro || undefined}
            />
            {page.featuredGrinders.length ? (
              <ul className="machine-grid machine-grid-swipe dealer-grinder-row mt-10" aria-label={page.heroProductsHeading}>
                {page.featuredGrinders.map((grinder) => (
                  <li key={grinder.id}>
                    <GrinderCardView grinder={grinder} />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      <section id="dealer-pack-form" className="section" aria-labelledby="dealer-form-heading">
        <div className="frame dealer-form-layout">
          <div className="min-w-0">
            <h2 id="dealer-form-heading" className="type-h2 text-black">
              {page.formHeading}
            </h2>
            {page.formIntroduction ? <p className="type-lead mt-4 text-grey">{page.formIntroduction}</p> : null}
            <p className="type-body mt-6 max-w-md text-grey">
              The dealer information pack covers the commercial range and how Macap works with partners. If the pack is
              ready, you can download it after you send this form.
            </p>
          </div>
          <div className="dealer-form-card min-w-0">
            <DealerEnquiryForm
              submitLabel={page.formSubmitLabel}
              initialSent={enquiry === "sent"}
              initialNotice={enquiry === "error" ? "Check the form and try again." : ""}
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={webPageJsonLd({
          name: page.seo.title || page.title,
          description: page.seo.description || page.introduction,
          path: dealersPath,
        })}
      />
      <Breadcrumbs items={[{ name: page.title, path: dealersPath }]} />
    </article>
  );
}

export default function DealersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PageLoading />}>
      <DealersContent searchParams={searchParams} />
    </Suspense>
  );
}
