import { HelpCircleIcon, LinkIcon, SearchIcon, TransferIcon } from "@/sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

import { defaultLocale } from "@/i18n/locales";

export const languageField = defineField({
  name: "language",
  title: "Language",
  type: "string",
  description:
    "English (UK) only for this version. Italian will be a separate document later. Do not translate this one.",
  initialValue: defaultLocale,
  readOnly: true,
  options: {
    list: [{ title: "English (UK)", value: defaultLocale }],
  },
  validation: (rule) => rule.required(),
});

export const seo = defineType({
  name: "seo",
  title: "Search and sharing",
  type: "object",
  icon: SearchIcon,
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Shown in the browser tab and in search results. Leave blank to use the page title.",
      validation: (rule) => rule.max(70).warning("Keep the title under 70 characters."),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "A short summary for search results and social posts. Leave blank to use the introduction.",
      validation: (rule) => rule.max(160).warning("Keep the description under 160 characters."),
    }),
    defineField({
      name: "image",
      title: "Sharing image",
      type: "image",
      description: "Used when the page is shared. 1200 by 630 pixels works well. Alt text is required.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for someone who cannot see it.",
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              if (parent?.asset && !alt) return "Alt text is required.";
              return true;
            }),
        }),
      ],
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      description: "Turn this on for drafts or pages that should not appear in Google.",
      initialValue: false,
    }),
    defineField({
      name: "canonical",
      title: "Canonical URL",
      type: "url",
      description: "Optional. Only set this if the preferred address is different from this page.",
    }),
  ],
});

export const seoField = defineField({
  name: "seo",
  title: "Search and sharing",
  type: "seo",
  description: "Optional. The page heading and introduction are used when these fields are empty.",
});

function isSafeHref(value: string | undefined) {
  if (!value) return "Add a link.";
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  if (value.startsWith("mailto:") || value.startsWith("tel:")) return true;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return true;
  } catch {
    return "Use a site path starting with /, or a full https address.";
  }
  return "Use a site path starting with /, or a full https address.";
}

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
      description: "A site path such as /grinders/supra-68, or a full https address.",
      validation: (rule) => rule.required().custom(isSafeHref),
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
});

export const faq = defineType({
  name: "faq",
  title: "Question",
  type: "object",
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "text",
      rows: 4,
      description: "Write the answer in plain sentences. This text is also used for FAQ search results.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "question", subtitle: "answer" },
  },
});

const altField = defineField({
  name: "alt",
  title: "Alt text",
  type: "string",
  description: "Describe the image for someone who cannot see it.",
  validation: (rule) =>
    rule.custom((alt, context) => {
      const parent = context.parent as { asset?: unknown } | undefined;
      if (parent?.asset && !alt) return "Alt text is required when an image is set.";
      return true;
    }),
});

export const blockContent = defineType({
  name: "blockContent",
  title: "Rich text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [
          {
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "Link",
                type: "string",
                validation: (rule) => rule.required().custom(isSafeHref),
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [altField],
    }),
  ],
});

export const grinderSpecs = defineType({
  name: "grinderSpecs",
  title: "Specifications",
  type: "object",
  fields: [
    defineField({
      name: "burrType",
      title: "Burr type",
      type: "string",
      options: {
        list: [
          { title: "Flat", value: "flat" },
          { title: "Conical", value: "conical" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "burrDiameterMm",
      title: "Burr diameter (mm)",
      type: "number",
      validation: (rule) => rule.min(1).max(200),
    }),
    defineField({
      name: "grindType",
      title: "Grind type",
      type: "string",
      description: "What this grinder is set up to brew.",
      options: {
        list: [
          { title: "Espresso", value: "espresso" },
          { title: "Filter", value: "filter" },
          { title: "Espresso and filter", value: "both" },
        ],
      },
    }),
    defineField({
      name: "motorPowerW",
      title: "Motor power (W)",
      type: "number",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "rpm",
      title: "Speed (rpm)",
      type: "number",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "hopperCapacityG",
      title: "Hopper capacity (g)",
      type: "number",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "outputGPerS",
      title: "Output, lowest (g per second)",
      type: "number",
      description:
        "Grinding speed. If Macap publishes a range, enter the lowest figure here and the highest below. If it publishes one figure, enter it here and leave the next field empty.",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "outputMaxGPerS",
      title: "Output, highest (g per second)",
      type: "number",
      description: "Optional. The top of the range, for example 6 for a range of 5.5 to 6.",
      validation: (rule) =>
        rule.min(0).custom((max, context) => {
          const low = (context.parent as { outputGPerS?: number } | undefined)?.outputGPerS;
          if (max == null) return true;
          if (low == null) return "Enter the lowest output first.";
          return max > low ? true : "The highest output must be more than the lowest.";
        }),
    }),
    defineField({
      name: "adjustment",
      title: "Adjustment",
      type: "string",
      description: "For example: stepless, stepped, or grind-by-weight.",
    }),
    defineField({
      name: "dimensions",
      title: "Dimensions (mm)",
      type: "object",
      fields: [
        defineField({ name: "widthMm", title: "Width", type: "number" }),
        defineField({ name: "depthMm", title: "Depth", type: "number" }),
        defineField({ name: "heightMm", title: "Height", type: "number" }),
      ],
    }),
    defineField({
      name: "weightKg",
      title: "Weight (kg)",
      type: "number",
      validation: (rule) => rule.min(0),
    }),
    defineField({ name: "voltage", title: "Voltage", type: "string" }),
    defineField({
      name: "display",
      title: "Display",
      type: "string",
      description: "Leave blank if the grinder has no display.",
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [{ type: "string" }],
      description: "Short feature names, one per row.",
    }),
  ],
});

const platformKey = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Advice for the compare tool. All fields are optional, and empty means the site stays with the specifications. */
export const comparisonProfile = defineType({
  name: "comparisonProfile",
  title: "Comparison profile",
  type: "object",
  icon: TransferIcon,
  fields: [
    defineField({
      name: "sharedPlatform",
      title: "Shared platform",
      type: "string",
      description:
        "A short key for the base grinder, such as supra-83, supra-68 or leo-55. Two grinders with the same key are the same base grinder. Use lower case letters, numbers and hyphens. Leave empty when this model does not share a base with another.",
      validation: (rule) =>
        rule.custom((value) => {
          if (!value) return true;
          return platformKey.test(value) || "Use lower case letters, numbers and hyphens.";
        }),
    }),
    defineField({
      name: "dosingMethod",
      title: "Dosing method",
      type: "string",
      description: "How this model doses. Leave empty until it is confirmed.",
      options: {
        list: [
          { title: "Timed", value: "timed" },
          { title: "Grind by weight", value: "grind-by-weight" },
          { title: "Doser", value: "doser" },
          { title: "Manual", value: "manual" },
          { title: "Single dose", value: "single-dose" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "standoutDifference",
      title: "Standout difference",
      type: "string",
      description: "What separates this model from the others on the same platform. One short line.",
      validation: (rule) => rule.max(140),
    }),
    defineField({
      name: "bestFor",
      title: "Best for",
      type: "string",
      description: "Who this exact model suits. One short line, such as a busy espresso bar that doses by time.",
      validation: (rule) => rule.max(140),
    }),
    defineField({
      name: "practicalTradeoff",
      title: "Practical trade-off",
      type: "string",
      description: "Optional. An honest limit of this model against a sibling or an alternative. One short line.",
      validation: (rule) => rule.max(180),
    }),
  ],
});
