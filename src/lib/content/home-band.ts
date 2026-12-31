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
      title: "Supra 68 and Supra 83",
      text: "One design, two burr sizes. The 68 suits a busy café. The 83 is for bars that grind all day.",
      imageUrl: grinderMedia["supra-68-g-series"].hero.src,
      imageAlt: grinderMedia["supra-68-g-series"].hero.alt,
      href: "/grinders/supra",
    },
    {
      _key: "c2",
      title: "A new interface",
      text: "Your doses and grinding modes on a 3.5 inch touchscreen, laid out so a barista can tap and get on with service.",
      imageUrl: pageShots.homeHero.src,
      imageAlt: pageShots.homeHero.alt,
    },
    {
      _key: "c3",
      title: "Coffee Targeting System",
      text: "Turn the spout to aim the grounds into the centre of the portafilter. More coffee in the basket, less on the counter.",
      imageUrl: grinderMedia["supra-68"].hero.src,
      imageAlt: grinderMedia["supra-68"].hero.alt,
    },
    {
      _key: "c4",
      title: "G Series: grind by weight",
      text: "A built-in scale weighs the dose as it grinds and stops at your target, so every shot starts on recipe.",
      imageUrl: collectionShots["professional-espresso"].src,
      imageAlt: collectionShots["professional-espresso"].alt,
    },
  ],
};
