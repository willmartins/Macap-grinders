import { Suspense } from "react";

import { ContactForm } from "@/components/contact/contact-form";
import { EnquiryGrinderProvider } from "@/components/contact/enquiry-context";
import { ContentPage } from "@/components/site/content-page";
import type { PageDocument } from "@/lib/content/types";
import { buildMetadata } from "@/lib/metadata";
import { draftPerspective } from "@/sanity/lib/draft";
import { loadContact, loadGrinder, loadShell } from "@/sanity/lib/load";
import { PageLoading } from "@/components/site/page-loading";

export async function generateMetadata() {
  const page = await loadContact("published");
  return buildMetadata({
    title: page.seo.title || page.title,
    description: page.seo.description || page.introduction,
    path: "/contact",
    noIndex: page.seo.noIndex,
    canonical: page.seo.canonical,
  });
}

/** The title stands alone. The intro stays in the metadata description. */
function titleOnly(page: PageDocument): PageDocument {
  return { ...page, introduction: "" };
}

async function ContactContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const search = await searchParams;
  const slug = typeof search.grinder === "string" ? search.grinder : "";
  const perspective = await draftPerspective();
  const [page, shell, loaded] = await Promise.all([
    loadContact(perspective),
    loadShell(perspective),
    slug ? loadGrinder(slug, perspective) : Promise.resolve(null),
  ]);
  const hasForm = page.sections.some((section) => section._type === "contactBlock");
  const grinder = loaded
    ? {
        slug: loaded.grinder.slug,
        name: loaded.grinder.name,
        imageUrl: loaded.grinder.imageUrl,
        imageAlt: loaded.grinder.imageAlt,
      }
    : null;
  return (
    <EnquiryGrinderProvider grinder={grinder}>
      <ContentPage
        page={titleOnly(page)}
        context={{
          contact: { email: shell.settings.email, phone: shell.settings.phone, address: shell.settings.address },
        }}
      />
      {hasForm ? null : (
        <div className="section">
          <div className="frame">
            <ContactForm />
          </div>
        </div>
      )}
    </EnquiryGrinderProvider>
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<PageLoading />}>
      <ContactContent searchParams={searchParams} />
    </Suspense>
  );
}
