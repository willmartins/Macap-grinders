import { Suspense } from "react";

import { ContentPage } from "@/components/site/content-page";
import { homeBand } from "@/lib/content/home-band";
import { buildMetadata } from "@/lib/metadata";
import { defaultDescription } from "@/lib/site";
import { draftPerspective } from "@/sanity/lib/draft";
import { loadHome } from "@/sanity/lib/load";

export async function generateMetadata() {
  const page = await loadHome("published");
  return buildMetadata({
    title: page.seo.title || "Macap coffee grinders",
    description: page.seo.description || page.introduction || defaultDescription,
    path: "/",
    noIndex: page.seo.noIndex,
    canonical: page.seo.canonical,
    image: page.seo.imageUrl,
  });
}

async function HomeContent() {
  const page = await loadHome(await draftPerspective());
  // Sample band under the opening hero, until the page has a photo band of its own in Studio.
  const sections = [...page.sections];
  if (!sections.some((section) => section._type === "immersiveBand")) sections.splice(1, 0, homeBand);
  return <ContentPage page={{ ...page, sections }} context={{ kbColumns: 4, kbSwipe: true }} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<p className="frame section type-body text-grey">Loading.</p>}>
      <HomeContent />
    </Suspense>
  );
}
