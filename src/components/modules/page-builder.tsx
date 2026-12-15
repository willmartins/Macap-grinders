import Image from "next/image";
import { Fragment, type ReactNode } from "react";

import { ContactForm } from "@/components/contact/contact-form";
import { GrinderGrid } from "@/components/grinders/grinder-card";
import { CollectionGrid, RangeGrid } from "@/components/grinders/range-card";
import { FeaturedGrinder } from "@/components/grinders/featured-grinder";
import { CompareTable } from "@/components/grinders/compare-table";
import { SpecTable } from "@/components/grinders/spec-table";
import { ArticleGrid } from "@/components/knowledge/article-card";
import { BleedHero, ChoiceCards, OpeningHero, SplitHero } from "@/components/site/bleed-hero";
import { ImmersiveBand } from "@/components/site/immersive-band";
import { PhotoSlot } from "@/components/site/photo-slot";
import { RichTextBody } from "@/components/site/rich-text";
import { SectionHeader } from "@/components/site/section-header";
import { TextLink } from "@/components/site/text-link";
import { WorldDots } from "@/components/site/world-dots";
import { compareAdvice } from "@/lib/compare";
import type { CollectionCard, Grinder, GrinderCard, RangeCard, Section } from "@/lib/content/types";
import { draftPerspective } from "@/sanity/lib/draft";
import { loadCompareKnowledge } from "@/sanity/lib/load";
import { collectionShot, focusFor, pageShots } from "@/lib/imagery";
import { audiencePages, collectionPath } from "@/lib/paths";
import { safeHref, telHref } from "@/lib/security";

/**
 * Data a section takes from its page rather than from its own fields:
 * the range grid lists the page's ranges and collections, and collection models lists the collection's grinders.
 */
export type PageBuilderContext = {
  /** Columns for the article row on a wide screen. */
  kbColumns?: 3 | 4;
  /** The article row swipes on a phone instead of stacking. */
  kbSwipe?: boolean;
  ranges?: RangeCard[];
  collections?: CollectionCard[];
  grinders?: GrinderCard[];
  /** Company details for the contact block. */
  contact?: { email: string; phone: string; address: string };
  /** The first hero fills the screen under the see-through header. Only the front page has that header. */
  opening?: boolean;
};

export function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") return parsed.pathname.split("/").filter(Boolean)[0] || null;
    if (parsed.hostname === "www.youtube.com" || parsed.hostname === "youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) return parsed.pathname.split("/")[2] || null;
      return parsed.searchParams.get("v");
    }
  } catch {
    return null;
  }
  return null;
}

function ButtonLink({
  href,
  label,
  journey,
  step,
  className = "btn",
}: {
  href: string;
  label: string;
  journey?: string;
  step?: string;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      data-analytics={journey ? "journey" : undefined}
      data-journey={journey}
      data-step={step || label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {label}
    </a>
  );
}

/** A section opening. The journey step number, when there is one, sits in the eyebrow. */
function SectionIntro({
  heading,
  intro,
  step,
  tone = "light",
}: {
  heading?: string;
  intro?: string;
  step?: string | null;
  tone?: "light" | "dark";
}) {
  if (heading) {
    return (
      <SectionHeader
        eyebrow={step || undefined}
        title={heading}
        description={intro}
        className="mb-8"
        tone={tone}
      />
    );
  }
  if (intro) {
    return (
      <p className={`type-lead mb-8 max-w-2xl ${tone === "dark" ? "text-white/75" : "text-grey"}`}>{intro}</p>
    );
  }
  return null;
}

/**
 * The ground a module sits on, from the design system: white by default,
 * light grey for reference content, off-black for the closing banner.
 */
/** The named grounds a feature list may take, as the icon cards name them. */
const featureGrounds = {
  "light-grey": "bg-light-grey",
  sand: "bg-sand",
  "off-black": "bg-off-black text-white",
} as const;

function groundFor(section: Section, isLast: boolean, journey?: string): string {
  if (section._type === "featureList" && section.ground) return featureGrounds[section.ground];
  if (section._type === "specTable" || section._type === "comparisonTable") return "bg-light-grey";
  if (section._type === "ctaBanner" && isLast) return "bg-off-black text-white";
  // An audience page opens on a white hero, so what follows takes a light ground to part from it.
  return journey ? "bg-light-grey" : "bg-white";
}

async function ComparisonNotes({ grinders }: { grinders: Grinder[] }) {
  if (grinders.length < 2) return null;
  const perspective = await draftPerspective();
  const knowledge = await loadCompareKnowledge(perspective);
  const notes = compareAdvice(grinders, knowledge);
  if (!notes.length) return null;
  return (
    <ul className="type-body mt-10 grid max-w-3xl gap-4 text-black">
      {notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  );
}

export function PageBuilder({
  sections,
  journey,
  context = {},
  afterHero,
}: {
  sections: Section[];
  journey?: string;
  context?: PageBuilderContext;
  /** Drawn once, under the opening hero, so nothing sits above a full-bleed picture. */
  afterHero?: ReactNode;
}) {
  // A hairline closes each module. The last one has none, because the footer draws its own.
  const rule = (index: number) => (index === sections.length - 1 ? "" : "border-b border-silver");
  const leadsWithHero = sections[0]?._type === "heroBanner";
  // A page that opens on words alone and then a grid of cards (the professional page) keeps
  // the words short and the grid close under them, so the first row of cards fits above the
  // fold on a laptop screen (see .fits-fold in globals.css).
  const isCardGrid = (section?: Section) => section?._type === "rangeGrid" || section?._type === "grinderGrid";
  const first = sections[0];
  const wordsOnly = first?._type === "heroBanner" && !context.opening && (!first.imageUrl || Boolean(journey));
  const cardsIndex = isCardGrid(first) ? 0 : wordsOnly && isCardGrid(sections[1]) ? 1 : -1;
  return (
    <div>
      {leadsWithHero ? null : afterHero}
      {sections.map((section, sectionIndex) => {
        const note = leadsWithHero && sectionIndex === 0 ? afterHero : null;
        const rendered = (() => {
        if (section._type === "heroBanner") {
          const hrefs = section.links.map((link) => link.href);
          // Before choice cards, links to both audience pages made the front page's two-door hero.
          // A page still built that way keeps it until it has a choice cards section of its own.
          const home = hrefs.includes(audiencePages.home.path) || hrefs.includes("/home-grinders");
          const professional = hrefs.includes(audiencePages.business.path) || hrefs.includes("/professional");
          const hasChoiceCards = sections.some((item) => item._type === "choiceCards");
          if (home && professional && !hasChoiceCards) {
            return (
              <SplitHero
                key={section._key}
                eyebrow={section.eyebrow || undefined}
                title={section.heading || undefined}
                text={section.text || undefined}
                heroImage={section.imageUrl || pageShots.homeHero.src}
                heroAlt={section.imageAlt || pageShots.homeHero.alt}
                heroFocus={focusFor(section.imageUrl || pageShots.homeHero.src)}
                homeImage={pageShots.homeSplit.src}
                homeAlt={pageShots.homeSplit.alt}
                homeFocus={pageShots.homeSplit.focus}
                proImage={pageShots.professionalSplit.src}
                proAlt={pageShots.professionalSplit.alt}
                proFocus={pageShots.professionalSplit.focus}
              />
            );
          }
          const links = section.links.map((link, index) => (
            <ButtonLink
              key={link._key}
              href={link.href}
              label={link.label}
              journey={journey}
              step={link.label}
              className={index === 0 ? "btn" : "btn btn-secondary"}
            />
          ));
          if (context.opening && sectionIndex === 0) {
            const image = section.imageUrl || pageShots.homeHero.src;
            return (
              <header key={section._key} id={section._key}>
                <OpeningHero
                  image={image}
                  alt={section.imageUrl ? section.imageAlt || "" : pageShots.homeHero.alt}
                  focus={focusFor(image)}
                  eyebrow={section.eyebrow}
                  title={section.heading}
                  text={section.text}
                >
                  {section.links.length ? links : null}
                </OpeningHero>
              </header>
            );
          }
          // The home and professional pages open on words alone, so the models come sooner.
          if (section.imageUrl && !journey) {
            return (
              <BleedHero
                key={section._key}
                imageUrl={section.imageUrl}
                alt={section.imageAlt || ""}
                blur={section.imageLqip}
                eyebrow={section.eyebrow}
                title={section.heading}
                text={section.text}
                focus={focusFor(section.imageUrl)}
                /* Words over the photograph, full height, as a grinder page opens. */
                product={section.layout === "full"}
              >
                {section.links.length ? links : null}
              </BleedHero>
            );
          }
          return (
            <header
              key={section._key}
              id={section._key}
              className={`${cardsIndex === 1 && sectionIndex === 0 ? "py-8" : "section-tight"} border-b border-silver`}
            >
              <div className="frame" data-enter>
                {section.eyebrow ? <p className="type-eyebrow mb-3 text-grey">{section.eyebrow}</p> : null}
                <h1 className="type-h1 max-w-5xl text-black">{section.heading}</h1>
                {section.text ? (
                  <p className={`type-lead ${cardsIndex === 1 && sectionIndex === 0 ? "mt-3" : "mt-5"} max-w-2xl text-grey`}>
                    {section.text}
                  </p>
                ) : null}
                {section.links.length ? <div className="mt-8 flex flex-wrap gap-3">{links}</div> : null}
              </div>
            </header>
          );
        }

        if (section._type === "choiceCards") {
          return (
            <section key={section._key} id={section._key} className="home-choice border-b border-silver">
              <ChoiceCards cards={section.cards} preload={sectionIndex === 0} />
            </section>
          );
        }

        if (section._type === "featuredGrinder") {
          if (!section.grinder) return null;
          return (
            <section key={section._key} id={section._key} className="bg-off-black text-white">
              <FeaturedGrinder
                grinder={section.grinder}
                eyebrow={section.eyebrow}
                heading={section.heading}
                text={section.text}
                videoUrl={section.videoUrl}
                link={section.link}
              />
            </section>
          );
        }

        if (section._type === "immersiveBand") {
          return <ImmersiveBand key={section._key} id={section._key} band={section} />;
        }

        if (section._type === "imageText") {
          const step = journey
            ? String(sections.slice(0, sectionIndex).filter((item) => item._type === "imageText").length + 1).padStart(2, "0")
            : null;
          const next = journey
            ? sections
                .slice(sectionIndex + 1)
                .find((item) => item._type === "imageText" || item._type === "grinderGrid" || item._type === "rangeGrid")
            : undefined;
          const flip = section.imagePosition === "right";
          return (
            <section
              key={section._key}
              id={section._key}
              className={`${journey ? "section" : "section-hero"} bg-white ${rule(sectionIndex)}`.trim()}
            >
              <div
                className={`frame grid items-center gap-[var(--gap-block)] ${
                  flip ? "md:grid-cols-[0.85fr_1.15fr]" : "md:grid-cols-[1.15fr_0.85fr]"
                }`}
              >
                {section.imageUrl ? (
                  <div
                    data-reveal-media
                    className={`editorial-media ${journey ? "" : "is-tall"} ${flip ? "md:order-2" : ""}`.replace(/\s+/g, " ").trim()}
                  >
                    <Image
                      src={section.imageUrl}
                      alt={section.imageAlt}
                      fill
                      sizes="(min-width: 768px) 58vw, 100vw"
                      placeholder={section.imageLqip ? "blur" : "empty"}
                      blurDataURL={section.imageLqip || undefined}
                      className="object-cover"
                      style={{ objectPosition: focusFor(section.imageUrl) }}
                    />
                  </div>
                ) : null}
                <div className="flex flex-col justify-center" data-reveal-group data-reveal-after-media>
                  {step ? <p className="type-eyebrow mb-2.5 tabular-nums text-grey">{step}</p> : null}
                  <h2 className="type-h2 max-w-xl text-black">{section.heading}</h2>
                  <p className="type-lead mt-5 max-w-md text-grey">{section.text}</p>
                  {section.link ? (
                    <p className="mt-8">
                      <ButtonLink href={section.link.href} label={section.link.label} journey={journey} />
                    </p>
                  ) : next ? (
                    <p className="mt-8">
                      <TextLink href={`#${next._key}`} className="type-body font-semibold text-black link-underline">
                        {next.heading}
                      </TextLink>
                    </p>
                  ) : null}
                </div>
              </div>
            </section>
          );
        }

        const isLast = sectionIndex === sections.length - 1;
        const opensPage = sectionIndex === cardsIndex;
        const dark =
          (section._type === "ctaBanner" && isLast) ||
          (section._type === "featureList" && section.ground === "off-black");
        return (
          <section
            key={section._key}
            id={section._key}
            className={`section ${groundFor(section, isLast, journey)} ${rule(sectionIndex)} ${
              section._type === "distributorLocator" ? "section-hero overflow-hidden" : ""
            } ${section._type === "ctaBanner" && isLast ? "cta-closing" : ""} ${opensPage ? "fits-fold" : ""}`.trim()}
          >
            <div className="frame">
              {section._type === "richText" ? (
                <>
                  {section.heading ? <h2 data-reveal className="type-h2 max-w-3xl text-black">{section.heading}</h2> : null}
                  <RichTextBody value={section.body} />
                </>
              ) : null}

              {section._type === "grinderGrid" ? (
                <>
                  <SectionIntro
                    heading={section.heading}
                    intro={section.intro}
                    step={journey && section.heading === "Find your grinder" ? "03" : null}
                  />
                  <GrinderGrid grinders={section.grinders} />
                </>
              ) : null}

              {section._type === "collectionCarousel" ? (
                <>
                  <SectionIntro heading={section.heading} intro={section.intro} />
                  <ul className="grid gap-[var(--gap-block)] sm:grid-cols-2 lg:grid-cols-3" data-reveal-group>
                    {section.collections.map((collection) => {
                      const shot = collectionShot(collection.slug);
                      return (
                        <li key={collection.slug} className="border border-silver bg-white">
                          {shot ? (
                            <a href={collectionPath(collection.slug)} className="block">
                              <PhotoSlot
                                imageUrl={shot.src}
                                alt={shot.alt}
                                ratio="16/9"
                                sizes="(min-width: 1024px) 30rem, 100vw"
                              />
                            </a>
                          ) : null}
                          <div className="p-5">
                            <h3 className="type-h3 text-black">
                              <TextLink href={collectionPath(collection.slug)} className="link-underline">
                                {collection.name}
                              </TextLink>
                            </h3>
                            <p className="type-body mt-2 text-grey">{collection.summary}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : null}

              {section._type === "rangeGrid" ? (
                <>
                  <SectionIntro heading={section.heading} intro={section.intro} />
                  {context.ranges?.length ? (
                    <RangeGrid ranges={context.ranges} />
                  ) : (
                    <p className="type-body text-grey">Ranges to follow.</p>
                  )}
                  {context.collections?.length ? (
                    <div className="mt-[var(--space-tight)]">
                      <SectionHeader eyebrow="Collections" title="Across the ranges" className="mb-8" />
                      <CollectionGrid collections={context.collections} />
                    </div>
                  ) : null}
                  <p className="mt-10">
                    <TextLink href="/grinders#all-models" className="tap type-body font-semibold text-black link-underline">
                      See every model
                    </TextLink>
                  </p>
                </>
              ) : null}

              {section._type === "collectionModels" ? (
                <>
                  <SectionIntro heading={section.heading} intro={section.intro} />
                  <GrinderGrid grinders={context.grinders || []} />
                </>
              ) : null}

              {section._type === "featureList" ? (
                <>
                  <SectionIntro heading={section.heading} intro={section.intro} tone={dark ? "dark" : "light"} />
                  <ol className="module-grid" data-reveal-group>
                    {section.features.map((feature) => (
                      <li
                        key={feature._key}
                        className={`border-t pt-5 ${dark ? "border-white/25" : "border-silver"}`}
                      >
                        <h3 className={`type-h3 ${dark ? "text-white" : "text-black"}`}>{feature.title}</h3>
                        <p className={`type-body mt-3 max-w-sm ${dark ? "text-white/75" : "text-grey"}`}>
                          {feature.text}
                        </p>
                      </li>
                    ))}
                  </ol>
                </>
              ) : null}

              {section._type === "distributorLocator" ? (
                <div className="relative md:flex md:min-h-[34rem] md:items-center lg:min-h-[40rem]">
                  {/*
                    The map is oversized and runs off the left of the section, fading out
                    just behind the copy, so only a faint trace sits behind the title. On a phone it sits above the words at its own size.
                  */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none mb-10 text-black md:absolute md:top-1/2 md:-left-[14%] md:mb-0 md:w-[112%] md:-translate-y-1/2 md:[-webkit-mask-image:linear-gradient(to_right,#000_6%,rgb(0_0_0/0.75)_22%,rgb(0_0_0/0.45)_38%,rgb(0_0_0/0.2)_54%,rgb(0_0_0/0.07)_66%,transparent_76%)] md:[mask-image:linear-gradient(to_right,#000_6%,rgb(0_0_0/0.75)_22%,rgb(0_0_0/0.45)_38%,rgb(0_0_0/0.2)_54%,rgb(0_0_0/0.07)_66%,transparent_76%)]"
                  >
                    <WorldDots className="w-full" />
                  </div>
                  <div className="relative md:ml-auto md:w-[42%]" data-reveal-group>
                    {section.eyebrow ? <p className="type-eyebrow mb-3 text-grey">{section.eyebrow}</p> : null}
                    <h2 className="type-h2 text-black">{section.heading}</h2>
                    {section.text ? <p className="type-lead mt-5 text-grey">{section.text}</p> : null}
                    <p className="mt-8">
                      <ButtonLink href={section.link.href} label={section.link.label} journey={journey} />
                    </p>
                  </div>
                </div>
              ) : null}

              {section._type === "specTable" && section.grinder ? (
                <>
                  {section.heading ? <SectionHeader title={section.heading} className="mb-8" /> : null}
                  <SpecTable grinder={section.grinder} />
                </>
              ) : null}

              {section._type === "comparisonTable" ? (
                <>
                  <SectionIntro heading={section.heading} intro={section.intro} />
                  <CompareTable grinders={section.grinders} />
                  <ComparisonNotes grinders={section.grinders} />
                </>
              ) : null}

              {section._type === "faqAccordion" ? (
                <>
                  <SectionHeader title={section.heading} className="mb-8" />
                  <div className="max-w-3xl divide-y divide-silver border-y border-silver">
                    {section.faqs.map((faq) => (
                      <details key={faq._key} className="group">
                        <summary className="cursor-pointer justify-between gap-6 py-4">
                          <h3 className="type-body font-semibold text-black">{faq.question}</h3>
                          <span className="type-h3 shrink-0 font-normal text-grey" aria-hidden="true">
                            <span className="group-open:hidden">+</span>
                            <span className="hidden group-open:inline">−</span>
                          </span>
                        </summary>
                        <p className="type-body max-w-prose pb-5 text-grey">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </>
              ) : null}

              {section._type === "ctaBanner" ? (
                isLast ? (
                  <div className="cta-closing-inner" data-reveal-group>
                    <p className="type-eyebrow text-yellow">Get in touch</p>
                    <h2 className="cta-closing-title">{section.heading}</h2>
                    {section.text ? <p className="type-lead mx-auto mt-6 max-w-xl text-white/75">{section.text}</p> : null}
                    <div className="mt-10 flex flex-wrap justify-center gap-3">
                      <ButtonLink
                        href={section.link.href}
                        label={section.link.label}
                        journey={journey}
                        step={section.step}
                        className="btn btn-yellow"
                      />
                      {section.secondaryLink ? (
                        <ButtonLink
                          href={section.secondaryLink.href}
                          label={section.secondaryLink.label}
                          journey={journey}
                          step={section.secondaryLink.label}
                          className="btn btn-secondary btn-on-photo"
                        />
                      ) : null}
                    </div>
                  </div>
                ) : (
                <div className="max-w-3xl" data-reveal-group>
                  <h2 className={`type-h2 ${dark ? "text-white" : "text-black"}`}>{section.heading}</h2>
                  {section.text ? (
                    <p className={`type-lead mt-5 max-w-2xl ${dark ? "text-white/80" : "text-grey"}`}>{section.text}</p>
                  ) : null}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink
                      href={section.link.href}
                      label={section.link.label}
                      journey={journey}
                      step={section.step}
                      className={dark ? "btn btn-on-photo" : "btn"}
                    />
                    {section.secondaryLink ? (
                      <ButtonLink
                        href={section.secondaryLink.href}
                        label={section.secondaryLink.label}
                        journey={journey}
                        step={section.secondaryLink.label}
                        className={dark ? "btn btn-secondary btn-on-photo" : "btn btn-secondary"}
                      />
                    ) : null}
                  </div>
                </div>
                )
              ) : null}

              {section._type === "videoEmbed" ? (
                <VideoBlock url={section.url} heading={section.heading} caption={section.caption} />
              ) : null}

              {section._type === "kbPostGrid" ? (
                <>
                  <SectionIntro heading={section.heading} intro={section.intro} />
                  {/* The same card as the knowledge index, so an article reads the same everywhere. */}
                  <ArticleGrid posts={section.posts} columns={context.kbColumns} swipe={context.kbSwipe} />
                </>
              ) : null}

              {section._type === "quote" ? (
                <figure>
                  <blockquote className="type-h2 max-w-4xl text-black">{section.quote}</blockquote>
                  <figcaption className="type-body mt-6 text-grey">
                    <span className="block">{section.attribution}</span>
                    {section.role ? <span className="block">{section.role}</span> : null}
                  </figcaption>
                </figure>
              ) : null}

              {section._type === "contactBlock" ? (
                <div className="contact-layout">
                  <aside className="contact-aside">
                    <p className="type-eyebrow text-yellow">Get in touch</p>
                    <h2 className="type-h2 mt-3 text-white">{section.heading}</h2>
                    {section.text ? <p className="type-lead mt-4 max-w-md text-white/75">{section.text}</p> : null}
                    {context?.contact ? (
                      <address className="contact-details">
                        <dl>
                          <dt className="type-eyebrow">Email</dt>
                          <dd>
                            <TextLink href={`mailto:${context.contact.email}`} className="link-underline">
                              {context.contact.email}
                            </TextLink>
                          </dd>
                          <dt className="type-eyebrow">Phone</dt>
                          <dd>
                            <TextLink href={telHref(context.contact.phone)} className="link-underline">
                              {context.contact.phone}
                            </TextLink>
                          </dd>
                          <dt className="type-eyebrow">Address</dt>
                          <dd>{context.contact.address}</dd>
                        </dl>
                      </address>
                    ) : null}
                    <div className="contact-steps">
                      <h3 className="type-eyebrow">What happens next</h3>
                      <ol>
                        <li>You send the form. It takes a minute.</li>
                        <li>You get a confirmation by email.</li>
                        <li>Macap replies by email. If a partner serves your country, we put you in touch with them.</li>
                      </ol>
                    </div>
                  </aside>
                  <div className="contact-panel">
                    <ContactForm />
                  </div>
                </div>
              ) : null}
            </div>
          </section>
        );
        })();
        if (!note) return rendered;
        return (
          <Fragment key={`${section._key}-opening`}>
            {rendered}
            {note}
          </Fragment>
        );
      })}
    </div>
  );
}

function VideoBlock({ url, heading, caption }: { url: string; heading?: string; caption?: string }) {
  const id = youtubeId(url);
  const safe = safeHref(url);
  return (
    <div>
      {heading ? <SectionHeader title={heading} className="mb-8" /> : null}
      {id ? (
        <div className="relative aspect-video max-w-4xl bg-silver">
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`}
            title={heading || "Video"}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : safe ? (
        <p>
          <TextLink href={safe} className="type-body font-semibold text-black link-underline">
            Watch the video
          </TextLink>
        </p>
      ) : null}
      {caption ? <p className="type-body mt-3 text-grey">{caption}</p> : null}
    </div>
  );
}
