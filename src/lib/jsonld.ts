import type { ArticleCard, FaqItem, Grinder, Shell } from "@/lib/content/types";
import { specEntries } from "@/lib/specs";
import { getSiteUrl, siteName } from "@/lib/site";
import { grinderPath } from "@/lib/paths";

function organisationLogo(): JsonLdNode {
  return {
    "@type": "ImageObject",
    url: new URL("/brand/macap-logo.svg", getSiteUrl()).toString(),
    width: 670.53,
    height: 114.32,
  };
}

export type JsonLdNode = Record<string, unknown>;

function defined(value: Record<string, unknown>): JsonLdNode {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined && entry !== ""),
  );
}

export function organisationJsonLd(shell: Shell): JsonLdNode {
  const org = shell.settings.organisation;
  return defined({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: org.name || siteName,
    legalName: org.legalName || undefined,
    url: org.url || getSiteUrl(),
    email: org.email || shell.settings.email || undefined,
    telephone: org.telephone || shell.settings.phone || undefined,
    address: org.address
      ? { "@type": "PostalAddress", streetAddress: org.address }
      : undefined,
    sameAs: org.sameAs.length ? org.sameAs : undefined,
    logo: organisationLogo(),
  });
}

export function websiteJsonLd(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: getSiteUrl(),
    inLanguage: "en-GB",
    publisher: { "@type": "Organization", name: siteName, logo: organisationLogo() },
  };
}

export function webPageJsonLd(input: { name: string; description: string; path: string }): JsonLdNode {
  return defined({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: input.name,
    description: input.description || undefined,
    url: new URL(input.path, getSiteUrl()).toString(),
    inLanguage: "en-GB",
    isPartOf: { "@type": "WebSite", name: siteName, url: getSiteUrl() },
  });
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, getSiteUrl()).toString(),
    })),
  };
}

export function faqJsonLd(faqs: FaqItem[]): JsonLdNode | null {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function productJsonLd(grinder: Grinder): JsonLdNode {
  return defined({
    "@context": "https://schema.org",
    "@type": "Product",
    name: grinder.name,
    description: grinder.answerFirst || grinder.shortDescription,
    brand: { "@type": "Brand", name: siteName },
    category: grinder.groupName || "Coffee grinder",
    image: grinder.imageUrl || undefined,
    url: new URL(grinderPath(grinder), getSiteUrl()).toString(),
    model: grinder.name,
    additionalProperty: specEntries(grinder).map((row) => ({
      "@type": "PropertyValue",
      name: row.label,
      value: row.value,
    })),
  });
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt: string | null;
  authorName: string;
  authorRole?: string;
  authorBio?: string;
  authorSameAs?: string[];
  imageUrl?: string | null;
}): JsonLdNode {
  const author = input.authorName
    ? defined({
        "@type": "Person",
        name: input.authorName,
        jobTitle: input.authorRole || undefined,
        description: input.authorBio || undefined,
        sameAs: input.authorSameAs?.length ? input.authorSameAs : undefined,
      })
    : { "@type": "Organization", name: siteName };
  return defined({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt || input.publishedAt,
    inLanguage: "en-GB",
    author,
    publisher: { "@type": "Organization", name: siteName, logo: organisationLogo() },
    image: input.imageUrl || undefined,
    mainEntityOfPage: new URL(`/knowledge/${input.slug}`, getSiteUrl()).toString(),
  });
}

export function collectionJsonLd(input: {
  name: string;
  description: string;
  slug: string;
  grinders: Array<{ name: string; slug: string; groupSlug?: string | null }>;
}): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: new URL(`/grinders/${input.slug}`, getSiteUrl()).toString(),
    inLanguage: "en-GB",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.grinders.map((grinder, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: grinder.name,
        url: new URL(grinderPath(grinder), getSiteUrl()).toString(),
      })),
    },
  };
}

export function jsonLdGraph(nodes: Array<JsonLdNode | null | undefined>): JsonLdNode | null {
  const graph = nodes.flatMap((node) => {
    if (!node) return [];
    const rest = { ...node };
    delete rest["@context"];
    return [rest];
  });
  if (!graph.length) return null;
  return { "@context": "https://schema.org", "@graph": graph };
}

export function articleCardsJsonLd(posts: ArticleCard[], path: string): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Knowledge",
    url: new URL(path, getSiteUrl()).toString(),
    inLanguage: "en-GB",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: post.title,
        url: new URL(`/knowledge/${post.slug}`, getSiteUrl()).toString(),
      })),
    },
  };
}
