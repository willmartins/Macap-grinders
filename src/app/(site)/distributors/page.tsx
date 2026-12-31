import { Suspense } from "react";

import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeader } from "@/components/site/section-header";
import { WorldDots } from "@/components/site/world-dots";
import { countryFlag, countryName } from "@/lib/countries";
import { buildMetadata } from "@/lib/metadata";
import { listDistributors } from "@/server/distributors";
import { ListLoading } from "@/components/site/page-loading";

const title = "Macap distributors";
const description = "Macap grinders are sold and serviced through distributors. Find the partner for your country.";

export async function generateMetadata() {
  return buildMetadata({ title, description, path: "/distributors" });
}

async function DistributorList() {
  const partners = await listDistributors();

  if (partners.length === 0) {
    return (
      <div className="max-w-xl">
        <p className="type-body text-grey">
          The partner list is not online yet. Send an enquiry and Macap will put you in touch with the partner for your
          country.
        </p>
        <p className="mt-6">
          <a href="/contact" className="btn">
            Send an enquiry
          </a>
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-[var(--gap-inner)] sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
      {partners.map((partner) => (
        <li key={partner.name} className="flex flex-col gap-3 border border-silver bg-white p-6">
          <h2 className="type-h3 text-black">{partner.name}</h2>
          <p className="type-body flex flex-wrap gap-x-4 gap-y-1 text-grey">
            {partner.countries.map((code) => (
              <span key={code} className="whitespace-nowrap">
                <span aria-hidden="true" className="mr-1.5">
                  {countryFlag(code)}
                </span>
                {countryName(code)}
              </span>
            ))}
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-4">
            <a href="/contact" className="btn">
              Contact
            </a>
            {partner.website ? (
              <a
                href={partner.website}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function DistributorsPage() {
  return (
    <article>
      <header className="section-tight border-b border-silver">
        <div className="frame">
          <div className="grid items-center gap-[var(--gap-block)] md:grid-cols-2">
            <div data-enter>
              <p className="type-eyebrow text-grey">Distributors</p>
              <h1 className="type-h1 mt-3 max-w-xl text-black">Find your local distributor.</h1>
              <p className="type-lead mt-5 max-w-md text-grey">{description}</p>
              <p className="mt-8">
                <a href="/contact" className="btn">
                  Send an enquiry
                </a>
              </p>
            </div>
            <div className="border border-silver bg-white p-6 text-black sm:p-8">
              <WorldDots className="w-full" />
            </div>
          </div>
        </div>
      </header>

      <section className="section border-b border-silver bg-white" aria-labelledby="partners-heading">
        <div className="frame">
          <SectionHeader
            id="partners-heading"
            eyebrow="By country"
            title="Partners"
            description="Each partner sells and services Macap grinders in the countries listed. If yours is not here, send us a message and we will help."
            className="mb-8"
          />
          <Suspense fallback={<ListLoading />}>
            <DistributorList />
          </Suspense>
        </div>
      </section>
      <Breadcrumbs items={[{ name: "Distributors", path: "/distributors" }]} />
    </article>
  );
}
