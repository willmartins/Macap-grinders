import Link from "next/link";

import { ChoiceCards, audienceChoices } from "@/components/site/bleed-hero";
import { TextLink } from "@/components/site/text-link";
import { pageShots } from "@/lib/imagery";
import { dealersPath, grindersPath } from "@/lib/paths";

/** Where a visitor who missed a page most often meant to go. */
const elsewhere = [
  { label: "All grinders", href: grindersPath },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Find a distributor", href: "/distributors" },
  { label: "For dealers", href: dealersPath },
  { label: "About Macap", href: "/about" },
];

/**
 * The page-not-found body, shared by the root and site not-found files. It opens like any
 * other page, then offers the two audience doors and the pages people look for most.
 */
export function NotFoundContent() {
  const cards = audienceChoices({
    homeImage: pageShots.homeSplit.src,
    homeAlt: pageShots.homeSplit.alt,
    homeFocus: pageShots.homeSplit.focus,
    proImage: pageShots.professionalSplit.src,
    proAlt: pageShots.professionalSplit.alt,
    proFocus: pageShots.professionalSplit.focus,
  });

  return (
    <article>
      <header className="section">
        <div className="frame" data-reveal>
          <p className="type-eyebrow mb-4 text-grey">Error 404</p>
          <h1 className="type-h1 max-w-3xl text-black">This page is not here.</h1>
          <p className="type-lead mt-5 max-w-xl text-grey">
            The link may be old, or the address mistyped. Pick up from one of the pages below, or ask us
            directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn" href="/">
              Go to the home page
            </Link>
            <Link className="btn btn-secondary" href="/contact">
              Contact Macap
            </Link>
          </div>
        </div>
      </header>

      <section aria-label="Grinders by setting" className="border-b border-silver pb-[var(--space-standard)]">
        <ChoiceCards cards={cards} />
      </section>

      <nav aria-labelledby="not-found-more" className="section-tight">
        <div className="frame" data-reveal>
          <h2 id="not-found-more" className="type-eyebrow mb-4 text-grey">
            Also on the site
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {elsewhere.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href} className="type-body font-semibold text-black link-underline">
                  {link.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </article>
  );
}
