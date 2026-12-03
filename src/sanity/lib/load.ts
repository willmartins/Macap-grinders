import { dealersCopy } from "@/lib/content/dealers-copy";
import { sampleDealersPage } from "@/lib/content/dealers";
import {
  sampleAbout,
  sampleCollections,
  sampleContact,
  sampleGrinders,
  sampleGrindersIndex,
  sampleGroups,
  sampleHomeJourney,
  sampleHomePage,
  sampleKnowledgeHub,
  sampleLegal,
  samplePosts,
  sampleProfessionalJourney,
  sampleRange,
  sampleRanges,
  sampleShell,
  sampleTopics,
} from "@/lib/content/sample";
import type {
  ArticleCard,
  Collection,
  CompareKnowledge,
  DealersPage,
  Grinder,
  GrinderCard,
  Group,
  Journey,
  LegalPage,
  PageDocument,
  Post,
  Range,
  RangeCard,
  Shell,
  Topic,
} from "@/lib/content/types";
import { sanityFetch } from "@/sanity/lib/live";
import type { Perspective } from "@/sanity/lib/draft";
import {
  groupsFromCards,
  mapArticleCard,
  mapCard,
  mapCollection,
  mapCompareKnowledge,
  mapDealers,
  mapGrinder,
  mapJourney,
  mapLegal,
  mapPage,
  mapPost,
  mapRange,
  mapRangeCards,
  mapShell,
  mapLlmsFull,
  mapSitemap,
  type LlmsGrinder,
  type LlmsPost,
  mapTopic,
  type SitemapEntry,
  type SitemapPage,
} from "@/sanity/lib/map";
import {
  COLLECTION_QUERY,
  COMPARE_KNOWLEDGE_QUERY,
  DEALER_GRINDERS_QUERY,
  DEALERS_QUERY,
  GRINDER_PATH_QUERY,
  GRINDER_QUERY,
  GRINDERS_QUERY,
  HOME_QUERY,
  JOURNEY_QUERY,
  LEGAL_QUERY,
  POST_QUERY,
  POSTS_QUERY,
  RANGE_QUERY,
  RANGES_QUERY,
  SHELL_QUERY,
  SIMPLE_PAGE_QUERY,
  LLMS_FULL_QUERY,
  SITEMAP_QUERY,
  TOPICS_QUERY,
} from "@/sanity/lib/queries";

async function read<const Query extends string>(options: {
  query: Query;
  params?: Record<string, string>;
  perspective: Perspective;
  tags: string[];
}): Promise<unknown> {
  const result = await sanityFetch({
    query: options.query,
    params: options.params,
    perspective: options.perspective,
    stega: options.perspective === "drafts",
    tags: options.tags,
  });
  return result.data;
}

export async function loadShell(perspective: Perspective): Promise<Shell> {
  "use cache";
  try {
    const data = await read({
      query: SHELL_QUERY,
      perspective,
      tags: ["siteSettings", "grinderGroup", "grinderCollection", "legalPage"],
    });
    return mapShell(data, sampleShell) ?? sampleShell;
  } catch (error) {
    console.error("Macap content: site settings", error);
    return sampleShell;
  }
}

export async function loadHome(perspective: Perspective): Promise<PageDocument> {
  "use cache";
  try {
    const data = await read({
      query: HOME_QUERY,
      perspective,
      tags: ["homePage", "grinder", "grinderCollection", "kbPost"],
    });
    return mapPage(data) ?? sampleHomePage;
  } catch (error) {
    console.error("Macap content: home", error);
    return sampleHomePage;
  }
}

export async function loadJourney(slug: string, perspective: Perspective): Promise<Journey> {
  "use cache";
  const sample = slug === "professional" ? sampleProfessionalJourney : sampleHomeJourney;
  try {
    const data = await read({
      query: JOURNEY_QUERY,
      params: { slug },
      perspective,
      tags: ["journeyPage", `journeyPage:${slug}`, "grinder", "grinderCollection", "kbPost"],
    });
    return mapJourney(data) ?? sample;
  } catch (error) {
    console.error("Macap content: journey", error);
    return sample;
  }
}

async function loadSimple(
  id: string,
  perspective: Perspective,
  sample: PageDocument,
): Promise<PageDocument> {
  "use cache";
  try {
    const data = await read({
      query: SIMPLE_PAGE_QUERY,
      params: { id },
      perspective,
      tags: [id, "grinder", "grinderCollection", "kbPost"],
    });
    return mapPage(data) ?? sample;
  } catch (error) {
    console.error(`Macap content: ${id}`, error);
    return sample;
  }
}

export function loadAbout(perspective: Perspective) {
  return loadSimple("aboutPage", perspective, sampleAbout);
}

export function loadContact(perspective: Perspective) {
  return loadSimple("contactPage", perspective, sampleContact);
}

const dealerHeroSlugs = dealersCopy.heroProductGroups.map((group) => ({
  key: group._key,
  slugs: group.slugs,
}));

async function attachLiveDealerGrinders(perspective: Perspective, page: DealersPage): Promise<DealersPage> {
  try {
    const data = await read({
      query: DEALER_GRINDERS_QUERY,
      perspective,
      tags: ["grinder", "grinderGroup"],
    });
    const live = new Map<string, GrinderCard>();
    for (const item of Array.isArray(data) ? data : []) {
      const card = mapCard(item);
      if (card) live.set(card.slug, card);
    }
    if (!live.size) return page;
    return {
      ...page,
      heroProductGroups: page.heroProductGroups.map((group) => {
        const spec = dealerHeroSlugs.find((item) => item.key === group._key);
        if (!spec) return group;
        const sample = new Map(group.grinders.map((card) => [card.slug, card]));
        return {
          ...group,
          grinders: spec.slugs.flatMap((slug) => {
            const card = live.get(slug) || sample.get(slug);
            return card ? [card] : [];
          }),
        };
      }),
    };
  } catch (error) {
    console.error("Macap content: dealer grinders", error);
    return page;
  }
}

export async function loadDealers(perspective: Perspective): Promise<DealersPage> {
  "use cache";
  const sample = sampleDealersPage();
  try {
    const data = await read({
      query: DEALERS_QUERY,
      perspective,
      tags: ["dealersPage", "grinder", "grinderGroup"],
    });
    const page = mapDealers(data);
    if (page) return page;
    return attachLiveDealerGrinders(perspective, sample);
  } catch (error) {
    console.error("Macap content: dealers", error);
    return sample;
  }
}

export function loadKnowledgeHub(perspective: Perspective) {
  return loadSimple("knowledgeHubPage", perspective, sampleKnowledgeHub);
}

export function loadGrindersIndex(perspective: Perspective) {
  return loadSimple("grindersIndexPage", perspective, sampleGrindersIndex);
}

export async function loadGrinderCards(
  perspective: Perspective,
): Promise<{ sample: boolean; grinders: GrinderCard[]; groups: Group[] }> {
  "use cache";
  try {
    const data = await read({ query: GRINDERS_QUERY, perspective, tags: ["grinder", "grinderGroup"] });
    const grinders = Array.isArray(data)
      ? data.flatMap((item) => {
          const card = mapCard(item);
          return card ? [card] : [];
        })
      : [];
    if (!grinders.length) {
      return { sample: true, grinders: sampleGrinders, groups: sampleGroups };
    }
    return { sample: false, grinders, groups: groupsFromCards(grinders) };
  } catch (error) {
    console.error("Macap content: grinders", error);
    return { sample: true, grinders: sampleGrinders, groups: sampleGroups };
  }
}

export async function loadGrinder(
  slug: string,
  perspective: Perspective,
): Promise<{ sample: boolean; grinder: Grinder } | null> {
  "use cache";
  try {
    const data = await read({
      query: GRINDER_QUERY,
      params: { slug },
      perspective,
      tags: ["grinder", `grinder:${slug}`],
    });
    const grinder = mapGrinder(data);
    if (grinder) return { sample: false, grinder };
  } catch (error) {
    console.error("Macap content: grinder", error);
  }
  const sample = sampleGrinders.find((item) => item.slug === slug);
  return sample ? { sample: true, grinder: sample } : null;
}

/** Curated compare notes. Missing documents return an empty set, and the pages fall back to the specifications. */
export async function loadCompareKnowledge(perspective: Perspective): Promise<CompareKnowledge> {
  "use cache";
  const empty: CompareKnowledge = { concepts: [], modelComparisons: [] };
  try {
    const data = await read({
      query: COMPARE_KNOWLEDGE_QUERY,
      perspective,
      tags: ["comparisonConcept", "modelComparison", "grinder"],
    });
    return mapCompareKnowledge(data);
  } catch (error) {
    console.error("Macap content: compare knowledge", error);
    return empty;
  }
}

export async function loadCollection(
  slug: string,
  perspective: Perspective,
): Promise<{ sample: boolean; collection: Collection } | null> {
  "use cache";
  try {
    const data = await read({
      query: COLLECTION_QUERY,
      params: { slug },
      perspective,
      tags: ["grinderCollection", `grinderCollection:${slug}`, "grinder"],
    });
    const collection = mapCollection(data);
    if (collection) return { sample: false, collection };
  } catch (error) {
    console.error("Macap content: collection", error);
  }
  const sample = sampleCollections.find((item) => item.slug === slug);
  return sample ? { sample: true, collection: sample } : null;
}

export async function loadRanges(perspective: Perspective): Promise<{ sample: boolean; ranges: RangeCard[] }> {
  "use cache";
  try {
    const data = await read({ query: RANGES_QUERY, perspective, tags: ["grinderGroup", "grinder"] });
    const ranges = mapRangeCards(data);
    if (ranges.length) return { sample: false, ranges };
  } catch (error) {
    console.error("Macap content: ranges", error);
  }
  return { sample: true, ranges: sampleRanges };
}

export async function loadRange(
  slug: string,
  perspective: Perspective,
): Promise<{ sample: boolean; range: Range } | null> {
  "use cache";
  try {
    const data = await read({
      query: RANGE_QUERY,
      params: { slug },
      perspective,
      tags: ["grinderGroup", `grinderGroup:${slug}`, "grinder", "grinderCollection"],
    });
    const range = mapRange(data);
    if (range) return { sample: false, range };
  } catch (error) {
    console.error("Macap content: range", error);
  }
  const sample = sampleRange(slug);
  return sample ? { sample: true, range: sample } : null;
}

export type GrinderPathOwner =
  | { kind: "range" }
  | { kind: "collection" }
  | { kind: "grinder"; groupSlug: string | null }
  | null;

/**
 * Who owns /grinders/<slug>: a range, a collection, or (an old short address) a grinder.
 * A range wins over a collection with the same slug.
 */
export async function loadGrinderPathOwner(slug: string, perspective: Perspective): Promise<GrinderPathOwner> {
  "use cache";
  try {
    const data = (await read({
      query: GRINDER_PATH_QUERY,
      params: { slug },
      perspective,
      tags: ["grinderGroup", "grinderCollection", "grinder"],
    })) as { range?: string | null; collection?: string | null; grinder?: { groupSlug?: string | null } | null } | null;
    if (data?.range) return { kind: "range" };
    if (data?.collection) return { kind: "collection" };
    if (data?.grinder) return { kind: "grinder", groupSlug: data.grinder.groupSlug || null };
    if (data) return null;
  } catch (error) {
    console.error("Macap content: grinder path", error);
  }
  if (sampleRanges.some((item) => item.slug === slug)) return { kind: "range" };
  if (sampleCollections.some((item) => item.slug === slug)) return { kind: "collection" };
  const grinder = sampleGrinders.find((item) => item.slug === slug);
  return grinder ? { kind: "grinder", groupSlug: grinder.groupSlug } : null;
}

export async function loadPosts(
  perspective: Perspective,
): Promise<{ sample: boolean; posts: ArticleCard[] }> {
  "use cache";
  try {
    const data = await read({ query: POSTS_QUERY, perspective, tags: ["kbPost", "kbTopic"] });
    const posts = Array.isArray(data)
      ? data.flatMap((item) => {
          const card = mapArticleCard(item);
          return card ? [card] : [];
        })
      : [];
    if (posts.length) return { sample: false, posts };
  } catch (error) {
    console.error("Macap content: posts", error);
  }
  return { sample: true, posts: samplePosts };
}

export async function loadLlmsFull(perspective: Perspective): Promise<{
  grinders: LlmsGrinder[];
  posts: LlmsPost[];
}> {
  "use cache";
  try {
    const data = await read({
      query: LLMS_FULL_QUERY,
      perspective,
      tags: ["grinder", "grinderGroup", "kbPost"],
    });
    const mapped = mapLlmsFull(data);
    if (mapped) {
      return {
        grinders: mapped.grinders.length ? mapped.grinders : sampleGrinders,
        posts: mapped.posts.length ? mapped.posts : samplePosts,
      };
    }
  } catch (error) {
    console.error("Macap content: llms", error);
  }
  return { grinders: sampleGrinders, posts: samplePosts };
}

export async function loadPost(
  slug: string,
  perspective: Perspective,
): Promise<{ sample: boolean; post: Post } | null> {
  "use cache";
  try {
    const data = await read({
      query: POST_QUERY,
      params: { slug },
      perspective,
      tags: ["kbPost", `kbPost:${slug}`],
    });
    const post = mapPost(data);
    if (post) return { sample: false, post };
  } catch (error) {
    console.error("Macap content: post", error);
  }
  const sample = samplePosts.find((item) => item.slug === slug);
  return sample ? { sample: true, post: sample } : null;
}

export async function loadTopics(perspective: Perspective): Promise<{ sample: boolean; topics: Topic[] }> {
  "use cache";
  try {
    const data = await read({ query: TOPICS_QUERY, perspective, tags: ["kbTopic"] });
    const topics = Array.isArray(data)
      ? data.flatMap((item) => {
          const topic = mapTopic(item);
          return topic ? [topic] : [];
        })
      : [];
    if (topics.length) return { sample: false, topics };
  } catch (error) {
    console.error("Macap content: topics", error);
  }
  return { sample: true, topics: sampleTopics };
}

export async function loadLegal(
  slug: string,
  perspective: Perspective,
): Promise<{ sample: boolean; page: LegalPage } | null> {
  "use cache";
  try {
    const data = await read({
      query: LEGAL_QUERY,
      params: { slug },
      perspective,
      tags: ["legalPage", `legalPage:${slug}`],
    });
    const page = mapLegal(data);
    if (page) return { sample: false, page };
  } catch (error) {
    console.error("Macap content: legal", error);
  }
  const sample = sampleLegal.find((item) => item.slug === slug);
  return sample ? { sample: true, page: sample } : null;
}

export async function loadSitemap(): Promise<{
  sample: boolean;
  pages: SitemapPage[];
  grinders: SitemapEntry[];
  ranges: SitemapEntry[];
  collections: SitemapEntry[];
  posts: SitemapEntry[];
  topics: SitemapEntry[];
  legal: SitemapEntry[];
}> {
  "use cache";
  const stamped = "2026-10-01";
  const sample = {
    sample: true,
    pages: [
      { path: "/", updatedAt: stamped },
      { path: "/grinders/home", updatedAt: stamped },
      { path: "/grinders/professional", updatedAt: stamped },
      { path: "/grinders", updatedAt: stamped },
      { path: "/knowledge", updatedAt: stamped },
      { path: "/about", updatedAt: stamped },
      { path: "/contact", updatedAt: stamped },
    ],
    grinders: sampleGrinders
      .filter((item) => item.status !== "discontinued")
      .map((item) => ({ slug: item.slug, groupSlug: item.groupSlug, updatedAt: stamped, image: item.imageUrl })),
    ranges: sampleRanges.map((item) => ({ slug: item.slug, updatedAt: stamped })),
    collections: sampleCollections.map((item) => ({ slug: item.slug, updatedAt: stamped })),
    posts: samplePosts.map((item) => ({
      slug: item.slug,
      updatedAt: item.updatedAt || item.publishedAt,
      image: item.imageUrl,
    })),
    topics: sampleTopics.map((item) => ({ slug: item.slug, updatedAt: stamped })),
    legal: sampleLegal.map((item) => ({ slug: item.slug, updatedAt: item.effectiveDate })),
  };
  try {
    const data = await read({
      query: SITEMAP_QUERY,
      perspective: "published",
      tags: ["grinder", "grinderGroup", "grinderCollection", "kbPost", "kbTopic", "legalPage", "journeyPage"],
    });
    const mapped = mapSitemap(data);
    const count =
      mapped.grinders.length +
      mapped.collections.length +
      mapped.posts.length +
      mapped.topics.length +
      mapped.legal.length;
    if (!count) return sample;
    return {
      sample: false,
      pages: mapped.pages.length ? mapped.pages : sample.pages,
      grinders: mapped.grinders,
      ranges: mapped.ranges,
      collections: mapped.collections,
      posts: mapped.posts,
      topics: mapped.topics,
      legal: mapped.legal,
    };
  } catch (error) {
    console.error("Macap content: sitemap", error);
    return sample;
  }
}
