import type { Section } from "@/lib/content/types";
import { collectionShots, grinderMedia, pageShots } from "@/lib/imagery";

/**
 * SAMPLE content for the immersive band, so it renders without Sanity. Photographs are
 * from the library in `imagery.ts`. The words are a first draft, and any figures are sample figures.
 */
export const homeBand: Extract<Section, { _type: "immersiveBand" }> = {
  _key: "home-band",
  _type: "immersiveBand",
  eyebrow: "A new chapter for Macap",
  heading: "Meet Supra.",
  text: "Our years of experience, with a newly designed interface and new features. Built for demanding cafes and bars that need fast, capable espresso grinders.",
  imageUrl: pageShots.professionalSplit.src,
  imageAlt: pageShots.professionalSplit.alt,
  imageFocus: pageShots.professionalSplit.focus,
  link: { _key: "home-band-link", label: "Explore the Supra G Series", href: "/grinders/supra-g-series" },
  cards: [
    {
      _key: "c1",
      title: "Supra 68 G Series",
      text: "Our latest addition to the Supra family. Grind by weight that is fast, consistent and affordable.",
      imageUrl: grinderMedia["supra-68-g-series"].hero.src,
      imageAlt: grinderMedia["supra-68-g-series"].hero.alt,
      href: "/grinders/supra-g-series/supra-68-g-series",
    },
    {
      _key: "c2",
      title: "A new interface",
      text: "A redesigned touchscreen and grind adjustment, made for a busy bar.",
      imageUrl: pageShots.homeHero.src,
      imageAlt: pageShots.homeHero.alt,
    },
    {
      _key: "c3",
      title: "Supra 68",
      text: "Flat burrs, 68 mm. The burr set the G Series is built on.",
      imageUrl: grinderMedia["supra-68"].hero.src,
      imageAlt: grinderMedia["supra-68"].hero.alt,
    },
    {
      _key: "c4",
      title: "Supra 83",
      text: "The larger Supra, for the busiest counters.",
      imageUrl: collectionShots["professional-espresso"].src,
      imageAlt: collectionShots["professional-espresso"].alt,
    },
  ],
};
