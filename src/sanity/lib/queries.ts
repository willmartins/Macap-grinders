import { defineQuery } from "next-sanity";

const sanityImage = `{ alt, asset, crop, hotspot, "lqip": asset->metadata.lqip }`;

const card = `{
  _id,
  name,
  "slug": slug.current,
  audience,
  status,
  shortDescription,
  "groupName": group->name,
  "groupSlug": group->slug.current,
  "burrDiameterMm": specs.burrDiameterMm,
  "burrType": specs.burrType,
  "grindType": specs.grindType,
  "motorPowerW": specs.motorPowerW,
  "imageAlt": heroImage.alt,
  "heroImage": heroImage${sanityImage}
}`;

const articleCard = `{
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "topicTitle": topic->title,
  "topicSlug": topic->slug.current,
  "imageAlt": image.alt,
  "image": image${sanityImage}
}`;

const specs = `{
  burrType,
  burrDiameterMm,
  grindType,
  motorPowerW,
  rpm,
  hopperCapacityG,
  outputGPerS,
  adjustment,
  "widthMm": dimensions.widthMm,
  "depthMm": dimensions.depthMm,
  "heightMm": dimensions.heightMm,
  weightKg,
  voltage,
  display,
  features
}`;

const comparisonProfile = `{
  sharedPlatform,
  dosingMethod,
  standoutDifference,
  bestFor,
  practicalTradeoff
}`;

const link = `{ _key, label, href }`;

const seoFields = `
  "seoTitle": seo.title,
  "seoDescription": seo.description,
  "noIndex": seo.noIndex == true,
  "canonical": seo.canonical,
  "seoImage": seo.image${sanityImage}
`;

/** A grinder with its specifications. Used by a comparison, a spec table, or a featured grinder. */
const detailGrinder = `{
  _id,
  name,
  "slug": slug.current,
  audience,
  status,
  shortDescription,
  answerFirst,
  "groupName": group->name,
  "groupSlug": group->slug.current,
  "burrDiameterMm": specs.burrDiameterMm,
  "burrType": specs.burrType,
  "grindType": specs.grindType,
  "imageAlt": heroImage.alt,
  "heroImage": heroImage${sanityImage},
  "logoUrl": logo.asset->url,
  specs${specs},
  extraSpecs[]{ _key, label, value },
  comparisonProfile${comparisonProfile},
  faqs[]{ _key, question, answer }
}`;

/**
 * The full record is only resolved for the section that draws it.
 * A hero, a grid or a text block does not pay for specifications and questions.
 */
const heavyGrinders = `
  "detailGrinders": select(_type == "comparisonTable" => grinders[]->${detailGrinder}),
  "specGrinder": select(_type in ["specTable", "featuredGrinder"] => grinder->${detailGrinder}),
`;

export const SHELL_QUERY = defineQuery(`{
  "settings": *[_id == "siteSettings"][0]{
    siteName,
    navigation[]${link},
    footerNavigation[]${link},
    socials[]${link},
    email,
    phone,
    address,
    organisation{ name, legalName, url, email, telephone, address, sameAs },
    "seoTitle": seo.title,
    "seoDescription": seo.description
  },
  "collections": *[_type == "grinderCollection" && language == "en-GB"]|order(name asc){
    name, "slug": slug.current, summary, audience, "imageAlt": image.alt, "image": image${sanityImage}
  },
  "ranges": *[_type == "grinderGroup" && language == "en-GB"]|order(coalesce(position, 999) asc, name asc){
    name, "slug": slug.current
  },
  "legal": *[_type == "legalPage" && language == "en-GB"]|order(title asc){
    title, "slug": slug.current
  }
}`);

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  title,
  introduction,
  sections[]{
    _key,
    _type,
    eyebrow, heading, text, intro, quote, attribution, role, caption, url, step, videoUrl, layout, ground,
    "imageAlt": image.alt,
    "imagePosition": imagePosition,
    "image": image${sanityImage},
    links[]${link},
    link${link},
    secondaryLink${link},
    body,
    cards[]{ _key, title, text, href, "videoUrl": video.asset->url, "imageAlt": image.alt, "image": image${sanityImage} },
    features[]{
      _key, title, text, icon, ground,
      "imageAlt": image.alt, "image": image${sanityImage},
      "linkLabel": link.label, "linkHref": link.href
    },
    faqs[]{ _key, question, answer },
    grinders[]->${card},
    ${heavyGrinders}
    collections[]->{ name, "slug": slug.current, summary, audience },
    posts[]->${articleCard}
  },
  ${seoFields}
}`);

export const JOURNEY_QUERY = defineQuery(`*[_type == "journeyPage" && slug.current == $slug && language == "en-GB"][0]{
  title,
  "slug": slug.current,
  audience,
  introduction,
  sections[]{
    _key,
    _type,
    eyebrow, heading, text, intro, quote, attribution, role, caption, url, step, videoUrl, layout, ground,
    "imageAlt": image.alt,
    imagePosition,
    "image": image${sanityImage},
    links[]${link},
    link${link},
    secondaryLink${link},
    body,
    cards[]{ _key, title, text, href, "videoUrl": video.asset->url, "imageAlt": image.alt, "image": image${sanityImage} },
    features[]{
      _key, title, text, icon, ground,
      "imageAlt": image.alt, "image": image${sanityImage},
      "linkLabel": link.label, "linkHref": link.href
    },
    faqs[]{ _key, question, answer },
    grinders[]->${card},
    ${heavyGrinders}
    collections[]->{ name, "slug": slug.current, summary, audience },
    posts[]->${articleCard}
  },
  ${seoFields}
}`);

export const DEALERS_QUERY = defineQuery(`*[_id == "dealersPage"][0]{
  title,
  introduction,
  heroCtaLabel,
  whyPartnerHeading,
  whyPartnerPoints[]{ _key, title, description },
  heroProductsHeading,
  heroProductsIntro,
  heroProductGroups[]{
    _key,
    title,
    summary,
    grinders[]->{
      _id,
      name,
      "slug": slug.current,
      audience,
      status,
      shortDescription,
      "groupName": group->name,
      "groupSlug": group->slug.current,
      "burrDiameterMm": specs.burrDiameterMm,
      "burrType": specs.burrType,
      "grindType": specs.grindType,
      "motorPowerW": specs.motorPowerW,
      "imageAlt": heroImage.alt,
      "heroImage": heroImage${sanityImage}
    }
  },
  formHeading,
  formIntroduction,
  formSubmitLabel,
  dealerPackTitle,
  "dealerPackUrl": dealerPackPdf.asset->url,
  "dealerPackFilename": dealerPackPdf.asset->originalFilename,
  ${seoFields}
}`);

/** Catalogue records for the fallback dealer groups, when dealersPage is not published. */
export const DEALER_GRINDERS_QUERY = defineQuery(`*[
  _type == "grinder" &&
  language == "en-GB" &&
  slug.current in ["supra-68", "supra-83", "supra-68-g-series", "supra-83-g-series", "mi40-pro"]
]${card}`);

export const SIMPLE_PAGE_QUERY = defineQuery(`*[_id == $id][0]{
  title,
  introduction,
  sections[]{
    _key, _type, eyebrow, heading, text, intro, quote, attribution, role, caption, url, step, videoUrl, layout, ground,
    "imageAlt": image.alt, imagePosition, "image": image${sanityImage},
    links[]${link}, link${link}, secondaryLink${link}, body,
    cards[]{ _key, title, text, href, "videoUrl": video.asset->url, "imageAlt": image.alt, "image": image${sanityImage} },
    features[]{
      _key, title, text, icon, ground,
      "imageAlt": image.alt, "image": image${sanityImage},
      "linkLabel": link.label, "linkHref": link.href
    },
    faqs[]{ _key, question, answer },
    grinders[]->${card},
    ${heavyGrinders}
    collections[]->{ name, "slug": slug.current, summary, audience },
    posts[]->${articleCard}
  },
  ${seoFields}
}`);

export const GRINDERS_QUERY = defineQuery(`*[_type == "grinder" && language == "en-GB"]|order(name asc)${card}`);

export const GRINDER_QUERY = defineQuery(`*[_type == "grinder" && slug.current == $slug && language == "en-GB"][0]{
  _id, name, "slug": slug.current, audience, status, shortDescription, answerFirst,
  "groupName": group->name, "groupSlug": group->slug.current,
  "burrDiameterMm": specs.burrDiameterMm, "burrType": specs.burrType, "grindType": specs.grindType,
  "imageAlt": heroImage.alt, "heroImage": heroImage${sanityImage},
  "logoUrl": logo.asset->url,
  gallery[]{ _key, alt, asset, crop, hotspot, "lqip": asset->metadata.lqip },
  colours[]{ _key, name, code, optional, swatch${sanityImage}, photo${sanityImage} },
  features[]{
    _key, kind, title, text, icon, background,
    "imageAlt": image.alt, "image": image${sanityImage},
    "linkLabel": link.label, "linkHref": link.href
  },
  specs${specs},
  extraSpecs[]{ _key, label, value },
  comparisonProfile${comparisonProfile},
  faqs[]{ _key, question, answer },
  relatedGrinders[]->${card},
  relatedArticles[]->${articleCard},
  "catalogueUrl": catalogue.asset->url,
  "catalogueLabel": catalogue.label,
  ${seoFields}
}`);

export const COLLECTION_QUERY = defineQuery(`*[_type == "grinderCollection" && slug.current == $slug && language == "en-GB"][0]{
  _id, name, "slug": slug.current, summary, answerFirst, audience, "imageAlt": image.alt, "image": image${sanityImage},
  grinders[]->${card},
  sections[]{
    _key, _type, eyebrow, heading, text, intro, quote, attribution, role, caption, url, step, videoUrl, layout, ground,
    "imageAlt": image.alt, imagePosition, "image": image${sanityImage},
    links[]${link}, link${link}, secondaryLink${link}, body,
    cards[]{ _key, title, text, href, "videoUrl": video.asset->url, "imageAlt": image.alt, "image": image${sanityImage} },
    features[]{
      _key, title, text, icon, ground,
      "imageAlt": image.alt, "image": image${sanityImage},
      "linkLabel": link.label, "linkHref": link.href
    },
    faqs[]{ _key, question, answer },
    grinders[]->${card},
    ${heavyGrinders}
    collections[]->{ name, "slug": slug.current, summary, audience },
    posts[]->${articleCard}
  },
  ${seoFields}
}`);

/** A range on a card. The picture falls back to the first current model's photograph. */
const rangeCard = `{
  _id,
  name,
  "slug": slug.current,
  summary,
  audience,
  position,
  "imageAlt": image.alt,
  "image": image${sanityImage},
  "fallback": *[_type == "grinder" && language == "en-GB" && group._ref == ^._id && status != "discontinued" && defined(heroImage.asset)]|order(name asc)[0]{
    "imageAlt": heroImage.alt, "image": heroImage${sanityImage}
  },
  "modelCount": count(*[_type == "grinder" && language == "en-GB" && group._ref == ^._id && status != "discontinued"])
}`;

export const RANGES_QUERY = defineQuery(`*[_type == "grinderGroup" && language == "en-GB"]|order(coalesce(position, 999) asc, name asc)${rangeCard}`);

export const RANGE_QUERY = defineQuery(`*[_type == "grinderGroup" && slug.current == $slug && language == "en-GB"][0]{
  _id,
  name,
  "slug": slug.current,
  summary,
  answerFirst,
  audience,
  position,
  "imageAlt": image.alt,
  "image": image${sanityImage},
  "fallback": *[_type == "grinder" && language == "en-GB" && group._ref == ^._id && status != "discontinued" && defined(heroImage.asset)]|order(name asc)[0]{
    "imageAlt": heroImage.alt, "image": heroImage${sanityImage}
  },
  "logoUrl": logo.asset->url,
  story,
  detail{
    title,
    body,
    "imageAlt": image.alt, "image": image${sanityImage}
  },
  lifestyle{
    title,
    body,
    "imageAlt": image.alt, "image": image${sanityImage}
  },
  features[]{
    _key, title, text, icon, ground,
    "imageAlt": image.alt, "image": image${sanityImage},
    "linkLabel": link.label, "linkHref": link.href
  },
  "grinders": *[_type == "grinder" && language == "en-GB" && group._ref == ^._id]|order(name asc)${card},
  "collections": *[_type == "grinderCollection" && language == "en-GB"]{
    name, "slug": slug.current, summary, audience, "imageAlt": image.alt, "image": image${sanityImage},
    "grinderIds": grinders[]._ref
  },
  ${seoFields}
}`);

/** Which kind of page owns /grinders/<slug>. A range wins over a collection with the same slug. */
export const GRINDER_PATH_QUERY = defineQuery(`{
  "range": *[_type == "grinderGroup" && slug.current == $slug && language == "en-GB"][0]._id,
  "collection": *[_type == "grinderCollection" && slug.current == $slug && language == "en-GB"][0]._id,
  "grinder": *[_type == "grinder" && slug.current == $slug && language == "en-GB"][0]{ "groupSlug": group->slug.current }
}`);

export const POSTS_QUERY = defineQuery(`*[_type == "kbPost" && language == "en-GB"]|order(publishedAt desc)${articleCard}`);

export const POST_QUERY = defineQuery(`*[_type == "kbPost" && slug.current == $slug && language == "en-GB"][0]{
  title, "slug": slug.current, excerpt, publishedAt, updatedAt, answerFirst, body,
  "topicTitle": topic->title, "topicSlug": topic->slug.current,
  "authorName": author->name, "authorSlug": author->slug.current, "authorRole": author->role, "authorBio": author->bio,
  "authorSameAs": author->sameAs,
  "imageAlt": image.alt, "image": image${sanityImage},
  faqs[]{ _key, question, answer },
  relatedGrinders[]->${card},
  ${seoFields}
}`);

export const TOPICS_QUERY = defineQuery(`*[_type == "kbTopic" && language == "en-GB"]|order(title asc){
  title, "slug": slug.current, description,
  ${seoFields}
}`);

export const LEGAL_QUERY = defineQuery(`*[_type == "legalPage" && slug.current == $slug && language == "en-GB"][0]{
  title, "slug": slug.current, effectiveDate, body,
  ${seoFields}
}`);

/** Concepts and curated comparisons for the compare notes. Empty until an editor publishes them. */
export const COMPARE_KNOWLEDGE_QUERY = defineQuery(`{
  "concepts": *[_type == "comparisonConcept" && language == "en-GB"]|order(title asc){
    title,
    "topic": topic.current,
    summary,
    guidance
  },
  "modelComparisons": *[_type == "modelComparison" && language == "en-GB"]|order(title asc){
    title,
    headline,
    summary,
    "grinderSlugs": grinders[]->slug.current,
    verdicts[]{
      _key,
      "grinderSlug": grinder->slug.current,
      "grinderName": grinder->name,
      chooseIf
    }
  }
}`);

export const SITEMAP_QUERY = defineQuery(`{
  "pages": *[
    _id in ["homePage", "aboutPage", "contactPage", "dealersPage", "knowledgeHubPage", "grindersIndexPage"]
    || (_type == "journeyPage" && slug.current in ["home-grinders", "professional"] && language == "en-GB")
  ]{
    "path": select(
      _id == "homePage" => "/",
      _id == "aboutPage" => "/about",
      _id == "contactPage" => "/contact",
      _id == "dealersPage" => "/dealers",
      _id == "knowledgeHubPage" => "/knowledge",
      _id == "grindersIndexPage" => "/grinders",
      _type == "journeyPage" && slug.current == "home-grinders" => "/grinders/home",
      _type == "journeyPage" && slug.current == "professional" => "/grinders/professional"
    ),
    _updatedAt
  },
  "grinders": *[_type == "grinder" && language == "en-GB" && status != "discontinued" && seo.noIndex != true]{
    "slug": slug.current,
    "groupSlug": group->slug.current,
    _updatedAt,
    "image": coalesce(seo.image.asset->url, heroImage.asset->url)
  },
  "ranges": *[_type == "grinderGroup" && language == "en-GB" && seo.noIndex != true]{
    "slug": slug.current, _updatedAt
  },
  "collections": *[_type == "grinderCollection" && language == "en-GB" && seo.noIndex != true]{
    "slug": slug.current, _updatedAt
  },
  "posts": *[_type == "kbPost" && language == "en-GB" && seo.noIndex != true]{
    "slug": slug.current,
    _updatedAt,
    "image": coalesce(seo.image.asset->url, image.asset->url)
  },
  "topics": *[_type == "kbTopic" && language == "en-GB" && seo.noIndex != true]{
    "slug": slug.current, _updatedAt
  },
  "legal": *[_type == "legalPage" && language == "en-GB" && seo.noIndex != true]{
    "slug": slug.current, _updatedAt
  }
}`);

/** Full notes for answer engines. One request, specifications only, no photographs. */
export const LLMS_FULL_QUERY = defineQuery(`{
  "grinders": *[_type == "grinder" && language == "en-GB"]|order(name asc){
    name,
    "slug": slug.current,
    "groupSlug": group->slug.current,
    shortDescription,
    answerFirst,
    audience,
    status,
    specs${specs},
    extraSpecs[]{ _key, label, value }
  },
  "posts": *[_type == "kbPost" && language == "en-GB"]|order(publishedAt desc){
    title,
    "slug": slug.current,
    excerpt,
    answerFirst
  }
}`);
