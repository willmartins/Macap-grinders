import { blockTypes } from "@/sanity/schemaTypes/blocks";
import { documentTypes } from "@/sanity/schemaTypes/documents";
import { blockContent, comparisonProfile, faq, grinderSpecs, link, seo } from "@/sanity/schemaTypes/objects";

export const schemaTypes = [
  seo,
  link,
  faq,
  blockContent,
  grinderSpecs,
  comparisonProfile,
  ...blockTypes,
  ...documentTypes,
];

export const singletonTypes = [
  "siteSettings",
  "homePage",
  "aboutPage",
  "contactPage",
  "dealersPage",
  "knowledgeHubPage",
  "grindersIndexPage",
] as const;
