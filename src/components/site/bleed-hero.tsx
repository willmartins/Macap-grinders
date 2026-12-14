import Image from "next/image";
import type { ReactNode } from "react";

import { audiencePages } from "@/lib/paths";
import type { ChoiceCard } from "@/lib/content/types";
import type { Figure } from "@/lib/specs";

export function BleedHero({
  imageUrl,
  alt,
  eyebrow,
  title,
  text,
  children,
  preload = true,
  focus = "center",
  figures,
  crumbs,
  product = false,
  blur = null,
}: {
  imageUrl: string;
  alt: string;
  eyebrow?: string;
  title: string;
  text?: string;
  children?: ReactNode;
  preload?: boolean;
  short?: boolean;
  focus?: string;
  figures?: Figure[];
  crumbs?: ReactNode;
  product?: boolean;
  blur?: string | null;
}) {
  if (product) {
    return (
      <header className="model-hero">
        <div className="model-hero-media" data-enter-media>
          <Image
            src={imageUrl}
            alt={alt}
            fill
            preload={preload}
            sizes="100vw"
            placeholder={blur ? "blur" : "empty"}
            blurDataURL={blur || undefined}
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
        <div className="model-hero-scrim" aria-hidden="true" />
        <div className="model-hero-copy frame" data-enter>
          {crumbs}
          {eyebrow ? <p className="type-eyebrow text-white/80">{eyebrow}</p> : null}
          <h1 className="type-display mt-3 max-w-5xl text-white">{title}</h1>
          {text ? <p className="type-lead mt-3 max-w-xl text-white/85">{text}</p> : null}
          {figures && figures.length ? (
            <ul className="model-hero-figures" aria-label="Key figures">
              {figures.map((figure) => (
                <li key={figure.label}>
                  <p className="type-eyebrow text-white/60">{figure.label}</p>
                  <p className="type-h3 mt-1.5 whitespace-nowrap text-white tabular-nums">
                    {figure.value}
                    <span className="ml-1 text-sm font-normal text-white/70">{figure.unit}</span>
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
          {children ? <div className="model-hero-actions flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </header>
    );
  }

  return (
    <header className="stage border-b border-silver">
      <div className="frame stage-grid">
        <div className="stage-copy" data-enter>
          {crumbs}
          {eyebrow ? <p className="type-eyebrow mt-4 text-grey">{eyebrow}</p> : null}
          <h1 className="type-h1 mt-3 max-w-xl text-black">{title}</h1>
          {text ? <p className="type-lead mt-5 max-w-xl text-grey">{text}</p> : null}
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
        <figure className="stage-media" data-enter-media>
          <Image
            src={imageUrl}
            alt={alt}
            fill
            preload={preload}
            sizes="(min-width: 900px) 36rem, 100vw"
            placeholder={blur ? "blur" : "empty"}
            blurDataURL={blur || undefined}
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </figure>
      </div>
    </header>
  );
}

/** The front page's opening: a full-height photograph under the see-through header. */
export function OpeningHero({
  image,
  alt,
  focus = "center",
  eyebrow,
  title,
  text,
  crumbs,
  headingLevel = "h1",
  children,
}: {
  image: string;
  alt: string;
  focus?: string;
  eyebrow?: string;
  title: string;
  text?: string;
  crumbs?: ReactNode;
  headingLevel?: "h1" | "h2";
  children?: ReactNode;
}) {
  const Heading = headingLevel;
  return (
    <div className="model-hero" data-hero="true">
      <div className="model-hero-media" data-enter-media>
        <Image src={image} alt={alt} fill preload sizes="100vw" className="object-cover" style={{ objectPosition: focus }} />
      </div>
      <div className="model-hero-scrim" aria-hidden="true" />
      <div className="model-hero-copy frame" data-enter>
        {crumbs ? <div className="mb-6">{crumbs}</div> : null}
        {eyebrow ? <p className="type-eyebrow text-white/80">{eyebrow}</p> : null}
        <Heading className="type-display mt-3 max-w-5xl text-white">{title}</Heading>
        {text ? <p className="model-hero-lead">{text}</p> : null}
        {children ? <div className="model-hero-actions flex flex-wrap gap-3">{children}</div> : null}
      </div>
    </div>
  );
}

/** Two cards side by side. Each is one link; the first button is the main one. */
export function ChoiceCards({ cards, preload = false }: { cards: ChoiceCard[]; preload?: boolean }) {
  return (
    <div className="frame grid items-stretch gap-[var(--gap-inner)] md:grid-cols-2" data-reveal-group>
      {cards.map((card, index) => (
        <a key={card._key} href={card.href} className="choice-card">
          <p className="type-h2 max-w-[10ch] text-black">{card.title}</p>
          {card.text ? (
            <p className="type-lead max-w-[22rem] text-grey md:min-h-[3.4rem]">{card.text}</p>
          ) : null}
          <p className={index === 0 ? "btn w-fit" : "btn btn-secondary w-fit"}>{card.label}</p>
          <figure className="choice-frame">
            <Image
              src={card.imageUrl}
              alt={card.imageAlt}
              fill
              preload={preload}
              sizes="(min-width: 768px) 36rem, 100vw"
              className="object-cover"
              style={{ objectPosition: card.focus }}
            />
          </figure>
        </a>
      ))}
    </div>
  );
}

/** The home and professional choice, as the grinders index shows it until it has cards of its own. */
export function audienceChoices({
  homeImage,
  homeAlt,
  homeFocus,
  proImage,
  proAlt,
  proFocus,
}: {
  homeImage: string;
  homeAlt: string;
  homeFocus: string;
  proImage: string;
  proAlt: string;
  proFocus: string;
}): ChoiceCard[] {
  return [
    {
      _key: "home",
      title: "For the home.",
      text: "Leo, for a home counter.",
      label: "Home grinders",
      href: audiencePages.home.path,
      imageUrl: homeImage,
      imageAlt: homeAlt,
      focus: homeFocus,
    },
    {
      _key: "professional",
      title: "For the bar.",
      text: "Supra, Supra G Series and MI, for the bar.",
      label: "Professional grinders",
      href: audiencePages.business.path,
      imageUrl: proImage,
      imageAlt: proAlt,
      focus: proFocus,
    },
  ];
}

export function SplitHero({
  homeImage,
  homeAlt,
  homeFocus,
  proImage,
  proAlt,
  proFocus,
  heroImage,
  heroAlt,
  heroFocus = "center",
  eyebrow = "Macap, since 1930",
  title = "Coffee grinders for the counter and the bar.",
  text,
  crumbs,
  headingLevel = "h1",
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  crumbs?: ReactNode;
  /** The front page and the grinders index both open with this. Each has one h1. */
  headingLevel?: "h1" | "h2";
  /** The opening photograph. Without one the page opens on the two choices alone. */
  heroImage?: string | null;
  heroAlt?: string;
  heroFocus?: string;
  homeImage: string;
  homeAlt: string;
  homeFocus: string;
  proImage: string;
  proAlt: string;
  proFocus: string;
}) {
  const Heading = headingLevel;
  // The opening photograph fills the first screen. The two choices sit under it, so they
  // must not compete for the preload. With no opening photograph, the choices are the first screen.
  const cardsFirst = !heroImage;
  const cards = audienceChoices({ homeImage, homeAlt, homeFocus, proImage, proAlt, proFocus });
  return (
    <header className="border-b border-silver">
      {/* The same full-bleed opening as a grinder page, so the front page sets the tone. */}
      {heroImage ? (
        <OpeningHero
          image={heroImage}
          alt={heroAlt || ""}
          focus={heroFocus}
          eyebrow={eyebrow}
          title={title}
          text={text}
          crumbs={crumbs}
          headingLevel={headingLevel}
        />
      ) : null}
      {/* Two choices, each its own card, set apart by the grid's inner gap. */}
      <div className="home-choice">
        {heroImage ? null : (
          <div className="frame mb-[var(--gap-block)]">
            {crumbs ? <div className="mb-6">{crumbs}</div> : null}
            <p className="type-eyebrow text-grey">{eyebrow}</p>
            <Heading className="type-h1 mt-3 max-w-3xl text-black">{title}</Heading>
          </div>
        )}
        <ChoiceCards cards={cards} preload={cardsFirst} />
      </div>
    </header>
  );
}
