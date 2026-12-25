import { stegaClean } from "next-sanity";

import { homeBand } from "@/lib/content/home-band";

import type {
  ArticleCard,
  Audience,
  AudienceFilter,
  BurrType,
  Collection,
  CollectionCard,
  CompareKnowledge,
  ComparisonProfile,
  ComparisonVerdict,
  DealersPage,
  DosingMethod,
  ExtraSpec,
  FaqItem,
  FeatureItem,
  OverviewImage,
  GrindType,
  Grinder,
  GrinderCard,
  GrinderColour,
  GrinderStatus,
  Group,
  Journey,
  LegalPage,
  LinkItem,
  ModelComparison,
  PageDocument,
  Post,
  Range,
  RangeCard,
  RangeDetail,
  RangeLifestyle,
  RichText,
  Section,
  SeoFields,
  Shell,
  SiteSettings,
  Specs,
  Topic,
} from "@/lib/content/types";
import { dosingMethods } from "@/lib/content/types";
import type { FeatureCardItem, FeatureGround, FeatureIconName } from "@/components/site/feature-card";
import type { FeatureBackground, FeatureKind, FeatureTileItem } from "@/components/site/feature-tile";
import { safeHref, sanityFileUrl } from "@/lib/security";
import { imageUrl } from "@/sanity/lib/image";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function display(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function logic(value: unknown): string {
  return typeof value === "string" ? stegaClean(value).trim() : "";
}

function numberValue(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && stegaClean(value).trim()) {
    const parsed = Number(stegaClean(value));
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function audience(value: unknown): Audience {
  return logic(value) === "business" ? "business" : "home";
}

function audienceFilter(value: unknown): AudienceFilter {
  const text = logic(value);
  if (text === "home" || text === "business" || text === "both") return text;
  return "both";
}

function status(value: unknown): GrinderStatus {
  const text = logic(value);
  if (text === "new" || text === "current" || text === "discontinued") return text;
  return "current";
}

function burr(value: unknown): BurrType | null {
  const text = logic(value);
  if (text === "flat" || text === "conical") return text;
  return null;
}

function grind(value: unknown): GrindType | null {
  const text = logic(value);
  if (text === "espresso" || text === "filter" || text === "both") return text;
  return null;
}

function mapSeo(value: unknown): SeoFields {
  const record = isRecord(value) ? value : {};
  const sharing = picture(record.seoImage, 1200);
  return {
    title: display(record.seoTitle),
    description: display(record.seoDescription),
    noIndex: record.noIndex === true,
    canonical: logic(record.canonical) || null,
    imageUrl: sharing.url,
  };
}

export function mapLink(value: unknown): LinkItem | null {
  if (!isRecord(value)) return null;
  const href = safeHref(logic(value.href));
  const label = display(value.label).trim();
  if (!href || !label) return null;
  return { _key: logic(value._key) || href, label, href };
}

function mapLinks(value: unknown): LinkItem[] {
  return list(value).flatMap((item) => {
    const link = mapLink(item);
    return link ? [link] : [];
  });
}

function mapFaqs(value: unknown): FaqItem[] {
  return list(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const question = display(item.question).trim();
    const answer = display(item.answer).trim();
    if (!question || !answer) return [];
    return [{ _key: logic(item._key) || question, question, answer }];
  });
}

function mapFeatures(value: unknown): FeatureItem[] {
  return list(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const title = display(item.title).trim();
    const text = display(item.text).trim();
    if (!title || !text) return [];
    return [{ _key: logic(item._key) || title, title, text }];
  });
}

function mapExtra(value: unknown): ExtraSpec[] {
  return list(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const label = display(item.label).trim();
    const specValue = display(item.value).trim();
    if (!label || !specValue) return [];
    return [{ _key: logic(item._key) || label, label, value: specValue }];
  });
}

function mapStrings(value: unknown): string[] {
  return list(value).flatMap((item) => {
    const text = display(item).trim();
    return text ? [text] : [];
  });
}

const dosingMethodSet = new Set<string>(dosingMethods);

function dosingMethod(value: unknown): DosingMethod | null {
  const text = logic(value);
  return dosingMethodSet.has(text) ? (text as DosingMethod) : null;
}

/** Null when Studio has not filled any compare field. */
export function mapComparisonProfile(value: unknown): ComparisonProfile | null {
  if (!isRecord(value)) return null;
  const profile: ComparisonProfile = {
    sharedPlatform: logic(value.sharedPlatform).toLowerCase() || null,
    dosingMethod: dosingMethod(value.dosingMethod),
    standoutDifference: display(value.standoutDifference).trim() || null,
    bestFor: display(value.bestFor).trim() || null,
    practicalTradeoff: display(value.practicalTradeoff).trim() || null,
  };
  if (
    !profile.sharedPlatform &&
    !profile.dosingMethod &&
    !profile.standoutDifference &&
    !profile.bestFor &&
    !profile.practicalTradeoff
  ) {
    return null;
  }
  return profile;
}

function mapVerdicts(value: unknown): ComparisonVerdict[] {
  return list(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const grinderSlug = logic(item.grinderSlug);
    const chooseIf = display(item.chooseIf).trim();
    if (!grinderSlug || !chooseIf) return [];
    return [
      {
        grinderSlug,
        grinderName: display(item.grinderName).trim(),
        chooseIf,
      },
    ];
  });
}

function mapModelComparison(value: unknown): ModelComparison | null {
  if (!isRecord(value)) return null;
  const title = display(value.title).trim();
  const headline = display(value.headline).trim();
  const summary = display(value.summary).trim();
  const grinderSlugs = list(value.grinderSlugs).flatMap((item) => {
    const slug = logic(item);
    return slug ? [slug] : [];
  });
  if (!title || !headline || !summary || grinderSlugs.length < 2) return null;
  return {
    title,
    headline,
    summary,
    grinderSlugs,
    verdicts: mapVerdicts(value.verdicts),
  };
}

/** Published compare advice. An empty result is the normal state until editors write it. */
export function mapCompareKnowledge(value: unknown): CompareKnowledge {
  const record = isRecord(value) ? value : {};
  const concepts = list(record.concepts).flatMap((item) => {
    if (!isRecord(item)) return [];
    const topic = logic(item.topic);
    const title = display(item.title).trim();
    const summary = display(item.summary).trim();
    if (!topic || !title || !summary) return [];
    return [{ topic, title, summary, guidance: mapStrings(item.guidance) }];
  });
  const modelComparisons = list(record.modelComparisons).flatMap((item) => {
    const comparison = mapModelComparison(item);
    return comparison ? [comparison] : [];
  });
  return { concepts, modelComparisons };
}

export function mapSpecs(value: unknown, extra: unknown): Specs {
  const spec = isRecord(value) ? value : {};
  return {
    burrType: burr(spec.burrType),
    burrDiameterMm: numberValue(spec.burrDiameterMm),
    motorPowerW: numberValue(spec.motorPowerW),
    rpm: numberValue(spec.rpm),
    hopperCapacityG: numberValue(spec.hopperCapacityG),
    outputGPerS: numberValue(spec.outputGPerS),
    outputMaxGPerS: numberValue(spec.outputMaxGPerS),
    adjustment: display(spec.adjustment).trim() || null,
    widthMm: numberValue(spec.widthMm),
    depthMm: numberValue(spec.depthMm),
    heightMm: numberValue(spec.heightMm),
    weightKg: numberValue(spec.weightKg),
    voltage: display(spec.voltage).trim() || null,
    display: display(spec.display).trim() || null,
    grindType: grind(spec.grindType),
    features: mapStrings(spec.features),
    extra: mapExtra(extra),
  };
}

function picture(value: unknown, width: number): { url: string | null; alt: string; lqip: string | null } {
  if (!isRecord(value)) return { url: null, alt: "", lqip: null };
  const lqip = typeof value.lqip === "string" && value.lqip.startsWith("data:") ? value.lqip : null;
  return {
    url: imageUrl(value, width),
    alt: display(value.alt || value.imageAlt),
    lqip,
  };
}

/** A wordmark served straight from the asset URL. Sanity does not transform an SVG. */
function logoUrl(value: unknown): string | null {
  const url = logic(value);
  return url.startsWith("https://cdn.sanity.io/") ? url : null;
}

export function mapCard(value: unknown): GrinderCard | null {
  if (!isRecord(value)) return null;
  const slug = logic(value.slug);
  const name = display(value.name).trim();
  if (!slug || !name) return null;
  const image = picture(value.heroImage, 1200);
  return {
    id: logic(value._id) || slug,
    name,
    slug,
    audience: audience(value.audience),
    status: status(value.status),
    shortDescription: display(value.shortDescription),
    groupName: display(value.groupName).trim() || null,
    groupSlug: logic(value.groupSlug) || null,
    burrDiameterMm: numberValue(value.burrDiameterMm),
    burrType: burr(value.burrType),
    grindType: grind(value.grindType),
    motorPowerW:
      numberValue(value.motorPowerW) ??
      (isRecord(value.specs) ? numberValue(value.specs.motorPowerW) : null),
    imageUrl: image.url,
    imageAlt: image.alt || display(value.imageAlt),
    imageLqip: image.lqip,
  };
}

function mapCards(value: unknown): GrinderCard[] {
  return list(value).flatMap((item) => {
    const card = mapCard(item);
    return card ? [card] : [];
  });
}

/** The introduction as the heading and text fields, and as one piece for search and structured data. */
function mapIntro(value: Record<string, unknown>): Pick<Grinder, "answerFirst" | "introHeading" | "introBody"> {
  const heading = display(value.introHeading).trim();
  const text = display(value.answerFirst).trim();
  if (!heading) return { answerFirst: text, introHeading: "", introBody: "" };
  return { answerFirst: [heading, text].filter(Boolean).join(" "), introHeading: heading, introBody: text };
}

function mapDetail(value: unknown): Grinder | null {
  const card = mapCard(value);
  if (!card || !isRecord(value)) return null;
  const image = picture(value.heroImage, 1600);
  return {
    ...card,
    imageUrl: image.url || card.imageUrl,
    imageAlt: image.alt || card.imageAlt,
    imageLqip: image.lqip || card.imageLqip,
    ...mapIntro(value),
    logoUrl: logoUrl(value.logoUrl),
    heroLine: display(value.heroLine).trim(),
    overviewImage: mapOverviewImage(value.overviewImage),
    colours: mapColours(value.colours),
    extras: list(value.extras).map((item) => display(item).trim()).filter(Boolean),
    features: mapGrinderFeatures(value.features),
    specs: mapSpecs(value.specs, value.extraSpecs),
    faqs: mapFaqs(value.faqs),
    relatedGrinders: mapCards(value.relatedGrinders),
    relatedArticles: mapArticleCards(value.relatedArticles),
    catalogueUrl: safeHref(logic(value.catalogueUrl)),
    catalogueLabel: display(value.catalogueLabel).trim() || null,
    comparisonProfile: mapComparisonProfile(value.comparisonProfile),
    seo: mapSeo(value),
  };
}

function mapColours(value: unknown): GrinderColour[] {
  return list(value).flatMap((item, index) => {
    if (!isRecord(item)) return [];
    const name = display(item.name).trim();
    if (!name) return [];
    const swatch = picture(item.swatch, 160);
    const photo = picture(item.photo, 1200);
    return [
      {
        _key: logic(item._key) || `colour-${index}`,
        name,
        code: display(item.code).trim() || null,
        optional: item.optional === true,
        swatchUrl: swatch.url,
        swatchAlt: swatch.alt || `The ${name} finish.`,
        imageUrl: photo.url,
        imageAlt: photo.alt,
        imageLqip: photo.lqip,
      },
    ];
  });
}

/** The grounds a feature list may take. Anything else means white. */
function featureListGround(value: string | null): "light-grey" | "sand" | "off-black" | undefined {
  return value === "light-grey" || value === "sand" || value === "off-black" ? value : undefined;
}

function mapOverviewImage(value: unknown): OverviewImage | null {
  const image = picture(value, 1600);
  return image.url ? { url: image.url, alt: image.alt, lqip: image.lqip } : null;
}

export function mapArticleCard(value: unknown): ArticleCard | null {
  if (!isRecord(value)) return null;
  const slug = logic(value.slug);
  const title = display(value.title).trim();
  if (!slug || !title) return null;
  return {
    title,
    slug,
    excerpt: display(value.excerpt),
    publishedAt: logic(value.publishedAt),
    topicTitle: display(value.topicTitle).trim() || null,
    topicSlug: logic(value.topicSlug) || null,
    imageUrl: picture(value.image, 1200).url,
    imageAlt: picture(value.image, 1200).alt,
  };
}

function mapArticleCards(value: unknown): ArticleCard[] {
  return list(value).flatMap((item) => {
    const card = mapArticleCard(item);
    return card ? [card] : [];
  });
}

function mapCollectionCards(value: unknown): CollectionCard[] {
  return list(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const slug = logic(item.slug);
    const name = display(item.name).trim();
    if (!slug || !name) return [];
    const image = picture(item.image, 1200);
    return [
      {
        name,
        slug,
        summary: display(item.summary),
        audience: audienceFilter(item.audience),
        imageUrl: image.url,
        imageAlt: image.alt,
      },
    ];
  });
}

export function mapRangeCard(value: unknown): RangeCard | null {
  if (!isRecord(value)) return null;
  const slug = logic(value.slug);
  const name = display(value.name).trim();
  if (!slug || !name) return null;
  const own = picture(value.image, 1400);
  const fallback = isRecord(value.fallback)
    ? picture(value.fallback.image, 1400)
    : { url: null, alt: "", lqip: null };
  const useOwn = Boolean(own.url);
  return {
    id: logic(value._id) || slug,
    name,
    slug,
    summary: display(value.summary),
    audience: audienceFilter(value.audience),
    position: numberValue(value.position),
    imageUrl: useOwn ? own.url : fallback.url,
    imageAlt: (useOwn ? own.alt : fallback.alt) || name,
    imageLqip: (useOwn ? own.lqip : fallback.lqip) || null,
    imageKind: useOwn ? "photo" : "cutout",
    modelCount: numberValue(value.modelCount) ?? 0,
  };
}

export function mapRangeCards(value: unknown): RangeCard[] {
  return list(value).flatMap((item) => {
    const card = mapRangeCard(item);
    return card ? [card] : [];
  });
}

const featureIcons = new Set<FeatureIconName>(["burrs", "motor", "dial", "screen", "scale", "cooling"]);
const featureGrounds = new Set<FeatureGround>(["light-grey", "sand", "dark-sand", "silver", "off-black"]);

function mapRangeFeatures(value: unknown): FeatureCardItem[] {
  return list(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const title = display(item.title).trim();
    const text = display(item.text).trim();
    if (!title || !text) return [];
    const image = picture(item.image, 1200);
    const icon = logic(item.icon) as FeatureIconName;
    const ground = logic(item.ground) as FeatureGround;
    const href = safeHref(logic(item.linkHref));
    const label = display(item.linkLabel).trim();
    return [
      {
        _key: logic(item._key) || title,
        title,
        text,
        imageUrl: image.url,
        imageAlt: image.alt || title,
        icon: featureIcons.has(icon) ? icon : null,
        containerBg: featureGrounds.has(ground) ? ground : null,
        buttonLabel: href && label ? label : null,
        buttonHref: href && label ? href : null,
      },
    ];
  });
}

const featureKinds = new Set<FeatureKind>(["image", "image-text", "icon-text", "text"]);
const featureBackgrounds = new Set<FeatureBackground>([
  "light-grey",
  "sand",
  "dark-sand",
  "silver",
  "yellow",
  "off-black",
  "sand-gradient",
  "grey-gradient",
  "yellow-gradient",
  "dark-gradient",
]);

/** Curated cards for the Features row. A card missing what its kind needs is left out. */
function mapGrinderFeatures(value: unknown): FeatureTileItem[] {
  return list(value).flatMap((item) => {
    if (!isRecord(item)) return [];
    const kind = logic(item.kind) as FeatureKind;
    if (!featureKinds.has(kind)) return [];
    const title = display(item.title).trim();
    const text = display(item.text).trim();
    const image = picture(item.image, 1200);
    const icon = logic(item.icon) as FeatureIconName;
    const background = logic(item.background) as FeatureBackground;
    const href = safeHref(logic(item.linkHref));
    const label = display(item.linkLabel).trim();
    const withImage = kind === "image" || kind === "image-text";
    if (withImage && !image.url) return [];
    if (!withImage && !title) return [];
    if (kind === "icon-text" && !featureIcons.has(icon)) return [];
    return [
      {
        _key: logic(item._key) || title || image.url || kind,
        kind,
        title: kind === "image" ? "" : title,
        text: kind === "image" ? "" : text,
        imageUrl: withImage ? image.url : null,
        imageAlt: withImage ? image.alt || title : "",
        videoUrl: withImage ? logoUrl(item.videoUrl) : null,
        icon: kind === "icon-text" ? icon : null,
        background: withImage ? null : featureBackgrounds.has(background) ? background : "light-grey",
        buttonLabel: kind !== "image" && href && label ? label : null,
        buttonHref: kind !== "image" && href && label ? href : null,
      },
    ];
  });
}

export function mapRange(value: unknown): Range | null {
  const card = mapRangeCard(value);
  if (!card || !isRecord(value)) return null;
  const grinders = mapCards(value.grinders);
  const ids = new Set(grinders.map((grinder) => grinder.id));
  const collections = list(value.collections).filter(
    (item) => isRecord(item) && list(item.grinderIds).some((id) => ids.has(logic(id))),
  );
  return {
    ...card,
    answerFirst: display(value.answerFirst),
    logoUrl: logoUrl(value.logoUrl),
    story: richText(value.story),
    detail: mapRangeDetail(value.detail),
    lifestyle: mapRangeLifestyle(value.lifestyle),
    features: mapRangeFeatures(value.features),
    grinders,
    // A collection with the range's own slug is shadowed by the range, so it is not offered as a link.
    collections: mapCollectionCards(collections).filter((item) => item.slug !== card.slug),
    seo: mapSeo(value),
  };
}

function richText(value: unknown): RichText {
  return Array.isArray(value) ? (value as RichText) : [];
}

/** The closer-look row. Without text and without a picture there is no row. */
function mapRangeDetail(value: unknown): RangeDetail | null {
  if (!isRecord(value)) return null;
  const body = richText(value.body);
  const image = picture(value.image, 1600);
  if (!body.length && !image.url) return null;
  return {
    title: display(value.title).trim() || "A closer look",
    body,
    imageUrl: image.url,
    imageAlt: image.alt,
    imageLqip: image.lqip,
  };
}

/** The lifestyle band. Without a picture there is no band, because the picture is the point. */
function mapRangeLifestyle(value: unknown): RangeLifestyle | null {
  if (!isRecord(value)) return null;
  const image = picture(value.image, 2400);
  if (!image.url) return null;
  const title = display(value.title).trim();
  if (!title) return null;
  return {
    title,
    body: richText(value.body),
    imageUrl: image.url,
    imageAlt: image.alt,
    imageLqip: image.lqip,
  };
}

/** The photo band. Without a photograph, a heading, or at least two cards, there is no band. */
export function mapImmersiveBand(
  value: unknown,
  key = "band",
): Extract<Section, { _type: "immersiveBand" }> | null {
  if (!isRecord(value)) return null;
  const heading = display(value.heading).trim();
  const image = picture(value.image, 1600);
  if (!image.url || !heading) return null;
  const cards = list(value.cards).flatMap((item) => {
    if (!isRecord(item)) return [];
    const title = display(item.title).trim();
    const card = picture(item.image, 1200);
    if (!title || !card.url) return [];
    const href = safeHref(logic(item.href));
    return [
      {
        _key: logic(item._key) || title,
        title,
        text: display(item.text).trim() || undefined,
        imageUrl: card.url,
        imageAlt: card.alt,
        videoUrl: logoUrl(item.videoUrl) || undefined,
        href: href || undefined,
      },
    ];
  });
  if (cards.length < 2) return null;
  return {
    _key: logic(value._key) || key,
    _type: "immersiveBand",
    eyebrow: display(value.eyebrow) || undefined,
    heading,
    text: display(value.text) || undefined,
    imageUrl: image.url,
    imageAlt: image.alt,
    imageFocus: hotspotFocus(value.image),
    link: mapLink(value.link) || undefined,
    cards,
  };
}

/**
 * A CSS object-position from an image hotspot, so a fixed frame keeps the subject in view.
 * Undefined when the image has no hotspot, so the caller can fall back.
 */
function hotspotFocus(value: unknown): string | undefined {
  if (!isRecord(value) || !isRecord(value.hotspot)) return undefined;
  const { x, y } = value.hotspot;
  if (typeof x !== "number" || typeof y !== "number") return undefined;
  return `${Math.round(x * 100)}% ${Math.round(y * 100)}%`;
}

/** Choice cards. Each card needs a title, a button label, a page link and a photograph. Two make a section. */
function mapChoiceCards(value: Record<string, unknown>, key: string): Extract<Section, { _type: "choiceCards" }> | null {
  const cards = list(value.cards).flatMap((item) => {
    if (!isRecord(item)) return [];
    const title = display(item.title).trim();
    const label = display(item.label).trim();
    const href = safeHref(logic(item.href));
    const image = picture(item.image, 1200);
    if (!title || !label || !href || !image.url) return [];
    return [
      {
        _key: logic(item._key) || title,
        title,
        text: display(item.text).trim() || undefined,
        label,
        href,
        imageUrl: image.url,
        imageAlt: image.alt,
        focus: hotspotFocus(item.image) ?? "center",
      },
    ];
  });
  if (cards.length < 2) return null;
  return { _key: key, _type: "choiceCards", cards: cards.slice(0, 2) };
}

function mapSection(value: unknown): Section | null {
  if (!isRecord(value)) return null;
  const type = logic(value._type);
  const key = logic(value._key) || type;
  const heading = display(value.heading);
  const image = picture(value.image, 1600);

  if (type === "heroBanner") {
    if (!heading.trim()) return null;
    return {
      _key: key,
      _type: "heroBanner",
      eyebrow: display(value.eyebrow) || undefined,
      heading,
      text: display(value.text) || undefined,
      layout: logic(value.layout) === "full" ? "full" : "stage",
      links: mapLinks(value.links),
      imageUrl: image.url,
      imageAlt: image.alt,
      imageLqip: image.lqip,
    };
  }
  if (type === "choiceCards") return mapChoiceCards(value, key);
  if (type === "richText") {
    return { _key: key, _type: "richText", heading: heading || undefined, body: richText(value.body) };
  }
  if (type === "imageText") {
    const position = logic(value.imagePosition) === "left" ? "left" : "right";
    return {
      _key: key,
      _type: "imageText",
      heading,
      text: display(value.text),
      imageUrl: image.url,
      imageAlt: image.alt,
      imageLqip: image.lqip,
      imagePosition: position,
      link: mapLink(value.link) || undefined,
    };
  }
  if (type === "grinderGrid") {
    return {
      _key: key,
      _type: "grinderGrid",
      heading,
      intro: display(value.intro) || undefined,
      grinders: mapCards(value.grinders),
    };
  }
  if (type === "collectionCarousel") {
    return {
      _key: key,
      _type: "collectionCarousel",
      heading,
      intro: display(value.intro) || undefined,
      collections: mapCollectionCards(value.collections),
    };
  }
  if (type === "featureList") {
    return {
      _key: key,
      _type: "featureList",
      ground: featureListGround(logic(value.ground)),
      heading,
      intro: display(value.intro) || undefined,
      features: mapFeatures(value.features),
    };
  }
  if (type === "featuredGrinder") {
    const link = mapLink(value.link);
    const grinder = mapDetail(value.specGrinder);
    // Without a grinder or a way through there is nothing to feature, so the band is left out.
    if (!link || !grinder) return null;
    return {
      _key: key,
      _type: "featuredGrinder",
      eyebrow: display(value.eyebrow) || undefined,
      heading,
      text: display(value.text) || undefined,
      grinder,
      videoUrl: safeHref(logic(value.videoUrl)) || null,
      link,
    };
  }
  if (type === "immersiveBand") return mapImmersiveBand(value, key);
  if (type === "distributorLocator") {
    const link = mapLink(value.link);
    // Without a way through, the band is only a picture, so it is left out.
    if (!link) return null;
    return {
      _key: key,
      _type: "distributorLocator",
      eyebrow: display(value.eyebrow) || undefined,
      heading,
      text: display(value.text) || undefined,
      link,
    };
  }
  if (type === "specTable") {
    return { _key: key, _type: "specTable", heading: heading || undefined, grinder: mapDetail(value.specGrinder) };
  }
  if (type === "comparisonTable") {
    return {
      _key: key,
      _type: "comparisonTable",
      heading,
      intro: display(value.intro) || undefined,
      grinders: list(value.detailGrinders).flatMap((item) => {
        const grinder = mapDetail(item);
        return grinder ? [grinder] : [];
      }),
    };
  }
  if (type === "faqAccordion") {
    return { _key: key, _type: "faqAccordion", heading, faqs: mapFaqs(value.faqs) };
  }
  if (type === "ctaBanner") {
    const link = mapLink(value.link);
    if (!link) return null;
    return {
      _key: key,
      _type: "ctaBanner",
      heading,
      text: display(value.text) || undefined,
      link,
      secondaryLink: mapLink(value.secondaryLink) || undefined,
      step: logic(value.step) || undefined,
    };
  }
  if (type === "videoEmbed") {
    const url = safeHref(logic(value.url));
    if (!url) return null;
    return {
      _key: key,
      _type: "videoEmbed",
      heading: heading || undefined,
      url,
      caption: display(value.caption) || undefined,
    };
  }
  if (type === "kbPostGrid") {
    return {
      _key: key,
      _type: "kbPostGrid",
      heading,
      intro: display(value.intro) || undefined,
      posts: mapArticleCards(value.posts),
    };
  }
  if (type === "quote") {
    const quote = display(value.quote).trim();
    if (!quote) return null;
    return {
      _key: key,
      _type: "quote",
      quote,
      attribution: display(value.attribution),
      role: display(value.role) || undefined,
    };
  }
  if (type === "contactBlock") {
    return { _key: key, _type: "contactBlock", heading, text: display(value.text) || undefined };
  }
  if (type === "rangeGrid" || type === "collectionModels") {
    return { _key: key, _type: type, heading: heading || (type === "rangeGrid" ? "Ranges" : "The models"), intro: display(value.intro) || undefined };
  }
  return null;
}

export function mapSections(value: unknown): Section[] {
  return list(value).flatMap((item) => {
    const section = mapSection(item);
    return section ? [section] : [];
  });
}

export function mapDealers(value: unknown): DealersPage | null {
  if (!isRecord(value)) return null;
  const title = display(value.title).trim();
  if (!title) return null;
  const points = list(value.whyPartnerPoints).flatMap((item, index) => {
    if (!isRecord(item)) return [];
    const pointTitle = display(item.title).trim();
    const description = display(item.description).trim();
    if (!pointTitle || !description) return [];
    return [{ _key: logic(item._key) || `point-${index}`, title: pointTitle, description }];
  });
  const photoBand = mapImmersiveBand(value.photoBand, "dealers-band");
  const filename = display(value.dealerPackFilename).trim();
  return {
    sample: false,
    title,
    introduction: display(value.introduction).trim(),
    heroCtaLabel: display(value.heroCtaLabel).trim() || "Request the dealer pack",
    whyPartnerHeading: display(value.whyPartnerHeading).trim() || "Why partner with Macap",
    whyPartnerPoints: points,
    photoBand: photoBand ?? homeBand,
    photoBandIsSample: !photoBand,
    heroProductsHeading: display(value.heroProductsHeading).trim() || "Hero commercial grinders",
    heroProductsIntro: display(value.heroProductsIntro).trim(),
    featuredGrinders: mapCards(value.featuredGrinders).slice(0, 5),
    formHeading: display(value.formHeading).trim() || "Request the dealer information pack",
    formIntroduction: display(value.formIntroduction).trim(),
    formSubmitLabel: display(value.formSubmitLabel).trim() || "Send me the dealer pack",
    dealerPack: {
      url: sanityFileUrl(logic(value.dealerPackUrl)),
      filename: filename || null,
      title: display(value.dealerPackTitle).trim() || "Dealer information pack",
    },
    seo: mapSeo(value),
  };
}

export function mapPage(value: unknown): PageDocument | null {
  if (!isRecord(value) || !display(value.title).trim()) return null;
  return {
    sample: false,
    title: display(value.title),
    introduction: display(value.introduction),
    sections: mapSections(value.sections),
    seo: mapSeo(value),
  };
}

export function mapJourney(value: unknown): Journey | null {
  const page = mapPage(value);
  if (!page || !isRecord(value)) return null;
  const slug = logic(value.slug);
  if (slug !== "home-grinders" && slug !== "professional") return null;
  return { ...page, slug, audience: audience(value.audience) };
}

/**
 * The site shell. Without a Site settings document, the settings fall back to the sample,
 * but ranges and collections still come from Sanity, so the footer never links to sample pages.
 */
export function mapShell(value: unknown, fallback: Shell): Shell | null {
  if (!isRecord(value)) return null;
  const hasSettings = isRecord(value.settings);
  const settings = isRecord(value.settings) ? value.settings : {};
  const organisation = isRecord(settings.organisation) ? settings.organisation : {};
  const navigation = mapLinks(settings.navigation);
  const mapped: SiteSettings = {
    siteName: display(settings.siteName).trim() || fallback.settings.siteName,
    navigation: navigation.length ? navigation : fallback.settings.navigation,
    footerNavigation: mapLinks(settings.footerNavigation),
    socials: mapLinks(settings.socials),
    email: display(settings.email).trim() || fallback.settings.email,
    phone: display(settings.phone).trim() || fallback.settings.phone,
    address: display(settings.address).trim() || fallback.settings.address,
    organisation: {
      name: display(organisation.name).trim() || fallback.settings.organisation.name,
      legalName: display(organisation.legalName).trim() || fallback.settings.organisation.legalName,
      url: logic(organisation.url) || fallback.settings.organisation.url,
      email: display(organisation.email).trim() || fallback.settings.organisation.email,
      telephone: display(organisation.telephone).trim() || fallback.settings.organisation.telephone,
      address: display(organisation.address).trim() || fallback.settings.organisation.address,
      sameAs: mapStrings(organisation.sameAs).filter((item) => safeHref(item)),
    },
    seo: {
      title: display(settings.seoTitle) || fallback.settings.seo.title,
      description: display(settings.seoDescription) || fallback.settings.seo.description,
    },
  };
  const collections = mapCollectionCards(value.collections);
  const legal = list(value.legal).flatMap((item) => {
    if (!isRecord(item)) return [];
    const slug = logic(item.slug);
    const title = display(item.title).trim();
    return slug && title ? [{ title, slug }] : [];
  });
  const ranges = list(value.ranges).flatMap((item) => {
    if (!isRecord(item)) return [];
    const slug = logic(item.slug);
    const name = display(item.name).trim();
    return slug && name ? [{ name, slug }] : [];
  });
  return {
    sample: !hasSettings,
    settings: hasSettings ? mapped : fallback.settings,
    // An empty list is a real answer: there are no collections yet.
    collections,
    ranges: ranges.length ? ranges : fallback.ranges,
    legal: legal.length ? legal : fallback.legal,
  };
}

export function mapGrinder(value: unknown): Grinder | null {
  return mapDetail(value);
}

export function mapCollection(value: unknown): Collection | null {
  if (!isRecord(value)) return null;
  const slug = logic(value.slug);
  const name = display(value.name).trim();
  if (!slug || !name) return null;
  return {
    id: logic(value._id) || slug,
    name,
    slug,
    summary: display(value.summary),
    audience: audienceFilter(value.audience),
    answerFirst: display(value.answerFirst),
    imageUrl: picture(value.image, 1200).url,
    imageAlt: picture(value.image, 1200).alt,
    grinders: mapCards(value.grinders),
    sections: mapSections(value.sections),
    seo: mapSeo(value),
  };
}

export function mapPost(value: unknown): Post | null {
  const card = mapArticleCard(value);
  if (!card || !isRecord(value)) return null;
  const image = picture(value.image, 1600);
  return {
    ...card,
    updatedAt: logic(value.updatedAt) || null,
    answerFirst: display(value.answerFirst),
    author: {
      name: display(value.authorName).trim() || "Macap",
      slug: logic(value.authorSlug) || "macap",
      role: display(value.authorRole),
      bio: display(value.authorBio),
      sameAs: mapStrings(value.authorSameAs).filter((item) => item.startsWith("https://")),
    },
    body: richText(value.body),
    faqs: mapFaqs(value.faqs),
    relatedGrinders: mapCards(value.relatedGrinders),
    imageUrl: image.url,
    imageAlt: image.alt,
    imageLqip: image.lqip,
    seo: mapSeo(value),
  };
}

export function mapTopic(value: unknown): Topic | null {
  if (!isRecord(value)) return null;
  const slug = logic(value.slug);
  const title = display(value.title).trim();
  if (!slug || !title) return null;
  return {
    title,
    slug,
    description: display(value.description),
    seo: mapSeo(value),
  };
}

export function mapLegal(value: unknown): LegalPage | null {
  if (!isRecord(value)) return null;
  const slug = logic(value.slug);
  const title = display(value.title).trim();
  if (!slug || !title) return null;
  return {
    title,
    slug,
    effectiveDate: logic(value.effectiveDate),
    body: richText(value.body),
    seo: mapSeo(value),
  };
}

export type SitemapEntry = { slug: string; updatedAt: string; image?: string | null; groupSlug?: string | null };
export type SitemapPage = { path: string; updatedAt: string };

export function mapSitemap(value: unknown): {
  pages: SitemapPage[];
  grinders: SitemapEntry[];
  ranges: SitemapEntry[];
  collections: SitemapEntry[];
  posts: SitemapEntry[];
  topics: SitemapEntry[];
  legal: SitemapEntry[];
  redirected: string[];
} {
  const empty = { pages: [], grinders: [], ranges: [], collections: [], posts: [], topics: [], legal: [], redirected: [] };
  if (!isRecord(value)) return empty;
  const read = (key: string): SitemapEntry[] =>
    list(value[key]).flatMap((item) => {
      if (!isRecord(item)) return [];
      const slug = logic(item.slug);
      if (!slug) return [];
      const image = logic(item.image);
      return [
        {
          slug,
          updatedAt: logic(item._updatedAt),
          image: image.startsWith("https://") ? image : null,
          groupSlug: logic(item.groupSlug) || null,
        },
      ];
    });
  const pages = list(value.pages).flatMap((item) => {
    if (!isRecord(item)) return [];
    const path = logic(item.path);
    if (!path.startsWith("/")) return [];
    return [{ path, updatedAt: logic(item._updatedAt) }];
  });
  return {
    pages,
    grinders: read("grinders"),
    ranges: read("ranges"),
    collections: read("collections"),
    posts: read("posts"),
    topics: read("topics"),
    legal: read("legal"),
    redirected: mapStrings(value.redirected),
  };
}

export function groupsFromCards(cards: GrinderCard[]): Group[] {
  const groups = new Map<string, Group>();
  for (const card of cards) {
    if (!card.groupSlug || groups.has(card.groupSlug)) continue;
    groups.set(card.groupSlug, {
      id: card.groupSlug,
      name: card.groupName || card.groupSlug,
      slug: card.groupSlug,
      summary: "",
      audience: card.audience,
    });
  }
  return [...groups.values()];
}

export type LlmsGrinder = Pick<
  Grinder,
  "name" | "slug" | "groupSlug" | "answerFirst" | "shortDescription" | "audience" | "status" | "specs"
>;

export type LlmsPost = Pick<Post, "title" | "slug" | "excerpt" | "answerFirst">;

/** The answer-engine file. Specifications and the opening lines, nothing else. */
export function mapLlmsFull(value: unknown): { grinders: LlmsGrinder[]; posts: LlmsPost[] } | null {
  if (!isRecord(value)) return null;
  const grinders = list(value.grinders).flatMap((item) => {
    if (!isRecord(item)) return [];
    const slug = logic(item.slug);
    const name = display(item.name).trim();
    if (!slug || !name) return [];
    return [
      {
        name,
        slug,
        groupSlug: logic(item.groupSlug) || null,
        answerFirst: display(item.answerFirst),
        shortDescription: display(item.shortDescription),
        audience: audience(item.audience),
        status: status(item.status),
        specs: mapSpecs(item.specs, item.extraSpecs),
      },
    ];
  });
  const posts = list(value.posts).flatMap((item) => {
    if (!isRecord(item)) return [];
    const slug = logic(item.slug);
    const title = display(item.title).trim();
    if (!slug || !title) return [];
    return [
      {
        title,
        slug,
        excerpt: display(item.excerpt),
        answerFirst: display(item.answerFirst),
      },
    ];
  });
  return { grinders, posts };
}
