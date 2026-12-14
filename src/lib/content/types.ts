import type { FeatureCardItem } from "@/components/site/feature-card";
import type { FeatureTileItem } from "@/components/site/feature-tile";

export type Audience = "home" | "business";
export type AudienceFilter = Audience | "both";
export type GrinderStatus = "new" | "current" | "discontinued";
export type BurrType = "flat" | "conical";
export type GrindType = "espresso" | "filter" | "both";
export type ThemeName = "home" | "professional" | "neutral";

/** How a model doses. Empty in Sanity until an editor confirms it. */
export const dosingMethods = ["timed", "grind-by-weight", "doser", "manual", "single-dose"] as const;
export type DosingMethod = (typeof dosingMethods)[number];

/**
 * Practical compare notes for one grinder. Every field is optional.
 * The site does not invent them when Studio leaves them empty.
 */
export type ComparisonProfile = {
  sharedPlatform: string | null;
  dosingMethod: DosingMethod | null;
  standoutDifference: string | null;
  bestFor: string | null;
  practicalTradeoff: string | null;
};

/** A reusable explanation of one difference, such as flat burrs against conical burrs. */
export type ComparisonConcept = {
  topic: string;
  title: string;
  summary: string;
  guidance: string[];
};

/** One line in a curated comparison: who should choose this model. */
export type ComparisonVerdict = {
  grinderSlug: string;
  grinderName: string;
  chooseIf: string;
};

/** A written comparison for one exact set of two or three grinders. */
export type ModelComparison = {
  title: string;
  headline: string;
  summary: string;
  grinderSlugs: string[];
  verdicts: ComparisonVerdict[];
};

export type CompareKnowledge = {
  concepts: ComparisonConcept[];
  modelComparisons: ModelComparison[];
};

export type RichText = Array<{
  _type: string;
  _key: string;
  style?: string;
  children?: Array<{
    _type: string;
    _key: string;
    text?: string;
    marks?: string[];
  }>;
  markDefs?: Array<{ _key: string; _type: string; href?: string }>;
  alt?: string;
  asset?: unknown;
}>;

export type LinkItem = {
  _key: string;
  label: string;
  href: string;
};

export type FaqItem = {
  _key: string;
  question: string;
  answer: string;
};

export type SeoFields = {
  title: string;
  description: string;
  imageUrl?: string | null;
  noIndex?: boolean;
  canonical?: string | null;
};

export type ExtraSpec = {
  _key: string;
  label: string;
  value: string;
};

export type Specs = {
  burrType: BurrType | null;
  burrDiameterMm: number | null;
  motorPowerW: number | null;
  rpm: number | null;
  hopperCapacityG: number | null;
  outputGPerS: number | null;
  outputMaxGPerS: number | null;
  adjustment: string | null;
  widthMm: number | null;
  depthMm: number | null;
  heightMm: number | null;
  weightKg: number | null;
  voltage: string | null;
  display: string | null;
  grindType: GrindType | null;
  features: string[];
  extra: ExtraSpec[];
};

export type GrinderCard = {
  id: string;
  name: string;
  slug: string;
  audience: Audience;
  status: GrinderStatus;
  shortDescription: string;
  groupName: string | null;
  groupSlug: string | null;
  burrDiameterMm: number | null;
  burrType: BurrType | null;
  grindType: GrindType | null;
  motorPowerW: number | null;
  imageUrl: string | null;
  imageAlt: string;
  imageLqip?: string | null;
};

/** The photograph beside the introduction in the Overview section. */
export type OverviewImage = {
  url: string | null;
  alt: string;
  lqip?: string | null;
};

export type ArticleCard = {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  topicTitle: string | null;
  topicSlug: string | null;
  /** The post's own photograph. Sample posts fall back to the shots in src/lib/imagery.ts. */
  imageUrl?: string | null;
  imageAlt?: string;
};

export type GrinderColour = {
  _key: string;
  name: string;
  code: string | null;
  optional: boolean;
  swatchUrl: string | null;
  swatchAlt: string;
  imageUrl: string | null;
  imageAlt: string;
  imageLqip: string | null;
};

export type Grinder = GrinderCard & {
  /** The whole introduction: heading and text together. For search, structured data and llms.txt. */
  answerFirst: string;
  /** The Overview heading. Empty on a grinder not yet split, which falls back to the first sentence. */
  introHeading: string;
  /** The Overview text under the heading. Empty when there is no heading field. */
  introBody: string;
  /** The model's own wordmark, drawn in place of the typeset title. */
  logoUrl: string | null;
  /** The sentence under the name in the Hero. Empty until written in Studio. */
  heroLine: string;
  overviewImage: OverviewImage | null;
  colours: GrinderColour[];
  /** Optional extras and configurations, shown as a list under the colour picker. */
  extras: string[];
  /** Curated in Studio. Not derived from the specifications. */
  features: FeatureTileItem[];
  specs: Specs;
  faqs: FaqItem[];
  relatedGrinders: GrinderCard[];
  relatedArticles: ArticleCard[];
  catalogueUrl: string | null;
  catalogueLabel: string | null;
  /** Absent until Studio has a comparison profile for this model. */
  comparisonProfile?: ComparisonProfile | null;
  seo: SeoFields;
};

export type Group = {
  id: string;
  name: string;
  slug: string;
  summary: string;
  audience: AudienceFilter;
};

export type CollectionCard = {
  name: string;
  slug: string;
  summary: string;
  audience: AudienceFilter;
  imageUrl?: string | null;
  imageAlt?: string;
};

/** A range on a card: the audience pages and the grinders index list these. */
export type RangeCard = {
  id: string;
  name: string;
  slug: string;
  summary: string;
  audience: AudienceFilter;
  position: number | null;
  imageUrl: string | null;
  imageAlt: string;
  imageLqip?: string | null;
  /** The range's own picture is a photograph. Without one, the first model's cut-out stands in. */
  imageKind: "photo" | "cutout";
  /** Current and new models. Discontinued models are not counted. */
  modelCount: number;
};

/** A range page. The layout is fixed; these are the fields that fill it. */
/** The closer-look row on a range page: one picture beside a longer piece. */
export type RangeDetail = {
  title: string;
  body: RichText;
  imageUrl: string | null;
  imageAlt: string;
  imageLqip?: string | null;
};

/** The lifestyle band on a range page: one wide photograph with a title and a short piece under it. */
export type RangeLifestyle = {
  title: string;
  body: RichText;
  imageUrl: string | null;
  imageAlt: string;
  imageLqip?: string | null;
};

export type Range = RangeCard & {
  answerFirst: string;
  /** The range's own wordmark, drawn in place of the typeset title. */
  logoUrl: string | null;
  story: RichText;
  detail: RangeDetail | null;
  lifestyle: RangeLifestyle | null;
  features: FeatureCardItem[];
  grinders: GrinderCard[];
  /** Collections that hold at least one of this range's models. */
  collections: CollectionCard[];
  seo: SeoFields;
};

export type Collection = CollectionCard & {
  id: string;
  answerFirst: string;
  grinders: GrinderCard[];
  sections: Section[];
  seo: SeoFields;
};

export type Author = {
  name: string;
  slug: string;
  role: string;
  bio: string;
  sameAs: string[];
};

export type Topic = {
  title: string;
  slug: string;
  description: string;
  seo: SeoFields;
};

export type Post = ArticleCard & {
  updatedAt: string | null;
  answerFirst: string;
  author: Author;
  body: RichText;
  faqs: FaqItem[];
  relatedGrinders: GrinderCard[];
  imageUrl: string | null;
  imageAlt: string;
  imageLqip?: string | null;
  seo: SeoFields;
};

export type LegalPage = {
  title: string;
  slug: string;
  effectiveDate: string;
  body: RichText;
  seo: SeoFields;
};

export type FeatureItem = {
  _key: string;
  title: string;
  text: string;
};

/** One card in a choice cards section. `focus` is a CSS object-position from the image hotspot. */
export type ChoiceCard = {
  _key: string;
  title: string;
  text?: string;
  label: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  focus: string;
};

export type Section =
  | {
      _key: string;
      _type: "heroBanner";
      eyebrow?: string;
      heading: string;
      text?: string;
      layout?: "stage" | "full";
      links: LinkItem[];
      imageUrl?: string | null;
      imageAlt?: string;
      imageLqip?: string | null;
    }
  | {
      _key: string;
      _type: "choiceCards";
      /** Two cards side by side, such as the front page's home and professional choice. */
      cards: ChoiceCard[];
    }
  | { _key: string; _type: "richText"; heading?: string; body: RichText }
  | {
      _key: string;
      _type: "imageText";
      heading: string;
      text: string;
      imageUrl: string | null;
      imageAlt: string;
      imageLqip?: string | null;
      imagePosition: "left" | "right";
      link?: LinkItem;
    }
  | {
      _key: string;
      _type: "grinderGrid";
      heading: string;
      intro?: string;
      grinders: GrinderCard[];
    }
  | {
      _key: string;
      _type: "collectionCarousel";
      heading: string;
      intro?: string;
      collections: CollectionCard[];
    }
  | {
      _key: string;
      _type: "featureList";
      ground?: "light-grey" | "sand" | "off-black";
      heading: string;
      intro?: string;
      features: FeatureItem[];
    }
  | {
      _key: string;
      _type: "featuredGrinder";
      eyebrow?: string;
      heading: string;
      text?: string;
      grinder: Grinder | null;
      videoUrl?: string | null;
      link: LinkItem;
    }
  | {
      _key: string;
      _type: "immersiveBand";
      eyebrow?: string;
      heading: string;
      text?: string;
      /** The full-width photograph that darkens into black. */
      imageUrl: string;
      imageAlt: string;
      imageFocus?: string;
      link?: LinkItem;
      cards: { _key: string; title: string; text?: string; imageUrl: string; imageAlt: string; videoUrl?: string; href?: string }[];
    }
  | {
      _key: string;
      _type: "distributorLocator";
      eyebrow?: string;
      heading: string;
      text?: string;
      link: LinkItem;
    }
  | { _key: string; _type: "specTable"; heading?: string; grinder: Grinder | null }
  | {
      _key: string;
      _type: "comparisonTable";
      heading: string;
      intro?: string;
      grinders: Grinder[];
    }
  | { _key: string; _type: "faqAccordion"; heading: string; faqs: FaqItem[] }
  | {
      _key: string;
      _type: "ctaBanner";
      heading: string;
      text?: string;
      link: LinkItem;
      secondaryLink?: LinkItem;
      step?: string;
    }
  | {
      _key: string;
      _type: "videoEmbed";
      heading?: string;
      url: string;
      caption?: string;
    }
  | {
      _key: string;
      _type: "kbPostGrid";
      heading: string;
      intro?: string;
      posts: ArticleCard[];
    }
  | {
      _key: string;
      _type: "quote";
      quote: string;
      attribution: string;
      role?: string;
    }
  | { _key: string; _type: "contactBlock"; heading: string; text?: string }
  /** Filled from the page's ranges and collections, passed to the page builder. */
  | { _key: string; _type: "rangeGrid"; heading: string; intro?: string }
  /** Filled from the collection's grinders, passed to the page builder. */
  | { _key: string; _type: "collectionModels"; heading: string; intro?: string };

export type SiteSettings = {
  siteName: string;
  navigation: LinkItem[];
  footerNavigation: LinkItem[];
  socials: LinkItem[];
  email: string;
  phone: string;
  address: string;
  organisation: {
    name: string;
    legalName: string;
    url: string;
    email: string;
    telephone: string;
    address: string;
    sameAs: string[];
  };
  seo: SeoFields;
};

export type Shell = {
  sample: boolean;
  settings: SiteSettings;
  collections: CollectionCard[];
  ranges: Array<{ name: string; slug: string }>;
  legal: Array<{ title: string; slug: string }>;
};

export type PageDocument = {
  title: string;
  introduction: string;
  sections: Section[];
  seo: SeoFields;
  sample: boolean;
};

export type Journey = PageDocument & {
  slug: string;
  audience: Audience;
};

export type DealerPoint = {
  _key: string;
  title: string;
  description: string;
};

export type DealerPack = {
  url: string | null;
  filename: string | null;
  title: string;
};

/** The Become a dealer page. `sample` is true when dealersPage is not published. */
export type DealersPage = {
  sample: boolean;
  title: string;
  introduction: string;
  heroCtaLabel: string;
  whyPartnerHeading: string;
  whyPartnerPoints: DealerPoint[];
  /** The homepage photo band. `photoBandIsSample` is true when this is the fallback. */
  photoBand: Extract<Section, { _type: "immersiveBand" }>;
  photoBandIsSample: boolean;
  heroProductsHeading: string;
  heroProductsIntro: string;
  featuredGrinders: GrinderCard[];
  formHeading: string;
  formIntroduction: string;
  formSubmitLabel: string;
  dealerPack: DealerPack;
  seo: SeoFields;
};
