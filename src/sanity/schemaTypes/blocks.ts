import {
  BlockContentIcon,
  BlockquoteIcon,
  BoltIcon,
  ComposeIcon,
  HelpCircleIcon,
  ImageIcon,
  InlineIcon,
  PinIcon,
  PlayIcon,
  StackCompactIcon,
  ThListIcon,
  TransferIcon,
  UlistIcon,
} from "@/sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

const previewText = (subtitle: string) => ({
  select: { title: "heading" },
  prepare({ title }: { title?: string }) {
    return {
      title: title || "Untitled",
      subtitle,
    };
  },
});

export const heroBanner = defineType({
  name: "heroBanner",
  title: "Hero banner",
  type: "object",
  icon: BoltIcon,
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      initialValue: "stage",
      description:
        "Beside the photograph, or over it. Over the photograph gives the page a full-height opening.",
      options: {
        list: [
          { title: "Words beside the photograph", value: "stage" },
          { title: "Words over the photograph", value: "full" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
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
      name: "links",
      title: "Links",
      type: "array",
      description: "Up to two buttons. Optional. On the front page, use choice cards under the hero instead.",
      of: [defineArrayMember({ type: "link" })],
      validation: (rule) => rule.max(2),
    }),
  ],
  preview: previewText("Hero banner"),
});

/**
 * Two cards side by side, each a photograph, a title, one line and a button. On the front page
 * they sit under the hero and send visitors to the home or the professional grinders.
 */
export const choiceCards = defineType({
  name: "choiceCards",
  title: "Choice cards",
  type: "object",
  icon: TransferIcon,
  description: "Two cards side by side, such as Home grinders and Professional grinders under the front page hero.",
  fields: [
    defineField({
      name: "cards",
      title: "Cards",
      type: "array",
      description: "Exactly two. The first card's button is the main one, the second card's is quieter.",
      validation: (rule) => rule.required().length(2),
      of: [
        defineArrayMember({
          type: "object",
          name: "choiceCard",
          title: "Card",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "text", title: "Text", type: "string", description: "One short line. Optional." }),
            defineField({
              name: "label",
              title: "Button label",
              type: "string",
              description: "Such as Home grinders.",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              title: "Link",
              type: "string",
              description: "A page on the site, such as /grinders/home. The whole card links there.",
              validation: (rule) =>
                rule.required().custom((value) =>
                  typeof value === "string" && !value.startsWith("/") ? "Use a page on the site, starting with /." : true,
                ),
            }),
            defineField({
              name: "image",
              title: "Photograph",
              type: "image",
              options: { hotspot: true },
              description: "Shown in a wide frame. Set the hotspot on the grinder so it stays in view.",
              fields: [
                defineField({
                  name: "alt",
                  title: "Alt text",
                  type: "string",
                  validation: (rule) => rule.required(),
                }),
              ],
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "label", media: "image" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { first: "cards.0.title", second: "cards.1.title" },
    prepare({ first, second }: { first?: string; second?: string }) {
      return { title: [first, second].filter(Boolean).join(" / ") || "Choice cards", subtitle: "Choice cards" };
    },
  },
});

export const richText = defineType({
  name: "richText",
  title: "Rich text",
  type: "object",
  icon: BlockContentIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({
      name: "body",
      title: "Text",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare({ title }: { title?: string }) {
      return { title: title || "Rich text", subtitle: "Rich text" };
    },
  },
});

export const imageText = defineType({
  name: "imageText",
  title: "Image and text",
  type: "object",
  icon: ImageIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      title: "Text",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "imagePosition",
      title: "Image position",
      type: "string",
      initialValue: "right",
      options: {
        list: [
          { title: "Image on the left", value: "left" },
          { title: "Image on the right", value: "right" },
        ],
        layout: "radio",
      },
    }),
    defineField({ name: "link", title: "Link", type: "link" }),
  ],
  preview: previewText("Image and text"),
});

export const grinderGrid = defineType({
  name: "grinderGrid",
  title: "Grinder grid",
  type: "object",
  icon: ThListIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 3 }),
    defineField({
      name: "grinders",
      title: "Grinders",
      type: "array",
      description: "Choose the grinders to show, in the order they should appear.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "grinder" }] })],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: previewText("Grinder grid"),
});

export const collectionCarousel = defineType({
  name: "collectionCarousel",
  title: "Collection carousel",
  type: "object",
  icon: StackCompactIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 2 }),
    defineField({
      name: "collections",
      title: "Collections",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "grinderCollection" }] })],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: previewText("Collection carousel"),
});

export const featureList = defineType({
  name: "featureList",
  title: "Feature list",
  type: "object",
  icon: UlistIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 2 }),
    defineField({
      name: "ground",
      title: "Ground",
      type: "string",
      description: "The colour behind this section. White if empty. The same names the icon cards use.",
      options: {
        list: [
          { title: "Light grey", value: "light-grey" },
          { title: "Sand", value: "sand" },
          { title: "Off black", value: "off-black" },
        ],
      },
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "text",
              title: "Text",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: previewText("Feature list"),
});

export const specTable = defineType({
  name: "specTable",
  title: "Spec table",
  type: "object",
  icon: ThListIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({
      name: "grinder",
      title: "Grinder",
      type: "reference",
      to: [{ type: "grinder" }],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "heading", grinder: "grinder.name" },
    prepare({ title, grinder }: { title?: string; grinder?: string }) {
      return { title: title || grinder || "Spec table", subtitle: "Spec table" };
    },
  },
});

export const comparisonTable = defineType({
  name: "comparisonTable",
  title: "Comparison table",
  type: "object",
  icon: TransferIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 3 }),
    defineField({
      name: "grinders",
      title: "Grinders",
      type: "array",
      description: "Choose two or three grinders.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "grinder" }] })],
      validation: (rule) => rule.required().min(2).max(3),
    }),
  ],
  preview: previewText("Comparison table"),
});

export const faqAccordion = defineType({
  name: "faqAccordion",
  title: "FAQ accordion",
  type: "object",
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "faqs",
      title: "Questions",
      type: "array",
      of: [defineArrayMember({ type: "faq" })],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: previewText("FAQ accordion"),
});

export const ctaBanner = defineType({
  name: "ctaBanner",
  title: "Call to action",
  type: "object",
  icon: BoltIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
    defineField({
      name: "link",
      title: "Link",
      type: "link",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "secondaryLink",
      title: "Second link",
      type: "link",
      description: "Optional. A quieter second button beside the first, such as Contact us.",
    }),
    defineField({
      name: "step",
      title: "Journey step name",
      type: "string",
      description: "Optional. Used to name this click in analytics, for example “compare”.",
    }),
  ],
  preview: previewText("Call to action"),
});

export const videoEmbed = defineType({
  name: "videoEmbed",
  title: "Video",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({
      name: "url",
      title: "YouTube or Vimeo URL",
      type: "url",
      validation: (rule) =>
        rule.required().uri({ scheme: ["http", "https"] }).custom((value) => {
          if (!value) return true;
          if (/youtube\.com|youtu\.be|vimeo\.com/.test(value)) return true;
          return "Use a YouTube or Vimeo link.";
        }),
    }),
    defineField({ name: "caption", title: "Caption", type: "string" }),
  ],
  preview: {
    select: { title: "heading", subtitle: "url" },
    prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
      return { title: title || "Video", subtitle: subtitle || "Video" };
    },
  },
});

export const kbPostGrid = defineType({
  name: "kbPostGrid",
  title: "Knowledge base posts",
  type: "object",
  icon: ComposeIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 2 }),
    defineField({
      name: "posts",
      title: "Posts",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "kbPost" }] })],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: previewText("Knowledge base posts"),
});

export const quote = defineType({
  name: "quote",
  title: "Quote",
  type: "object",
  icon: BlockquoteIcon,
  fields: [
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "attribution",
      title: "Attribution",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "role", title: "Role", type: "string" }),
  ],
  preview: {
    select: { title: "quote", subtitle: "attribution" },
    prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
      return { title: title || "Quote", subtitle: subtitle || "Quote" };
    },
  },
});

export const contactBlock = defineType({
  name: "contactBlock",
  title: "Contact block",
  type: "object",
  icon: InlineIcon,
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
  ],
  preview: previewText("Contact block"),
});

/** The ranges for the page's audience, and the collections that sit with them. Filled from the ranges, so it has no list to pick. */
export const rangeGrid = defineType({
  name: "rangeGrid",
  title: "Range grid",
  type: "object",
  icon: StackCompactIcon,
  description: "Lists every range for this audience, then the collections for it. Required on the Home grinders and Professional grinders pages.",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "Ranges",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 2 }),
  ],
  preview: previewText("Range grid"),
});

/** The grinders chosen on the collection, as cards. */
export const collectionModels = defineType({
  name: "collectionModels",
  title: "Collection models",
  type: "object",
  icon: ThListIcon,
  description: "Shows the grinders listed on this collection, in that order. Required on a collection.",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "The models",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "intro", title: "Introduction", type: "text", rows: 2 }),
  ],
  preview: previewText("Collection models"),
});

/** Checks that a page builder array holds one section of the given type. */
function requiresSection(type: string, message: string) {
  return (sections: unknown) => {
    const items = Array.isArray(sections) ? (sections as Array<{ _type?: string }>) : [];
    const count = items.filter((item) => item._type === type).length;
    if (count === 0) return message;
    if (count > 1) return "Use this section once.";
    return true;
  };
}

/**
 * One grinder, featured. A film and a photograph beside the copy, with the way through
 * to its range. The grinder is a reference, so the name, photograph and figures stay in
 * one place.
 */
export const featuredGrinder = defineType({
  name: "featuredGrinder",
  title: "Featured grinder",
  type: "object",
  icon: BoltIcon,
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "text",
      title: "Text",
      type: "text",
      rows: 4,
      description: "What the grinder is and what it does.",
    }),
    defineField({
      name: "grinder",
      title: "Grinder",
      type: "reference",
      to: [{ type: "grinder" }],
      description: "The photograph and the figures come from this grinder.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "videoUrl",
      title: "Film",
      type: "url",
      description: "Optional. A YouTube address. Without one the photograph stands alone.",
    }),
    defineField({ name: "link", title: "Link", type: "link", validation: (rule) => rule.required() }),
  ],
  preview: previewText("Featured grinder"),
});

/**
 * A full-width photograph that darkens into black, a centred statement, then a swipeable
 * row of photo cards over the black.
 */
export const immersiveBand = defineType({
  name: "immersiveBand",
  title: "Photo band",
  type: "object",
  icon: ImageIcon,
  description: "A wide photograph that fades to black, a short statement, then a row of photo cards.",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "text", title: "Text", type: "text", rows: 3, description: "One or two short sentences." }),
    defineField({
      name: "image",
      title: "Photograph",
      type: "image",
      options: { hotspot: true },
      description: "Wide and landscape. The lower part fades to black, so keep the subject in the top two thirds.",
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              return parent?.asset && !alt ? "Alt text is required." : true;
            }),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "link", title: "Button", type: "link", description: "Optional." }),
    defineField({
      name: "cards",
      title: "Cards",
      type: "array",
      description: "Two to eight cards. Each is a photograph with a title and one line.",
      validation: (rule) => rule.min(2).max(8),
      of: [
        defineArrayMember({
          type: "object",
          name: "bandCard",
          title: "Card",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "text", title: "Text", type: "string", description: "One line. Optional." }),
            defineField({
              name: "image",
              title: "Photograph",
              type: "image",
              options: { hotspot: true },
              description: "Shown on its own, or as the first frame and fallback when there is a video.",
              fields: [
                defineField({
                  name: "alt",
                  title: "Alt text",
                  type: "string",
                  validation: (rule) => rule.required(),
                }),
              ],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "video",
              title: "Video",
              type: "file",
              options: { accept: "video/mp4,video/webm" },
              description:
                "Optional. A short silent loop, MP4 or WebM. It plays muted in the card. The photograph above shows first, and stays for visitors who prefer reduced motion.",
            }),
            defineField({
              name: "href",
              title: "Link",
              type: "string",
              description: "Optional. A page on the site, such as /grinders. Leave empty for a card that does not link.",
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "text", media: "image" },
          },
        }),
      ],
    }),
  ],
  preview: previewText("Photo band"),
});

/**
 * Two columns: a drawn map of where Macap sells, and the way to a distributor.
 * The map is a graphic, not a plotted list, so it shows no coverage Macap cannot back up.
 */
export const distributorLocator = defineType({
  name: "distributorLocator",
  title: "Distributor locator",
  type: "object",
  icon: PinIcon,
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
    defineField({ name: "heading", title: "Heading", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
    defineField({ name: "link", title: "Link", type: "link", validation: (rule) => rule.required() }),
  ],
  preview: previewText("Distributor locator"),
});

export const pageBuilderMembers = [
  defineArrayMember({ type: "heroBanner" }),
  defineArrayMember({ type: "choiceCards" }),
  defineArrayMember({ type: "richText" }),
  defineArrayMember({ type: "imageText" }),
  defineArrayMember({ type: "grinderGrid" }),
  defineArrayMember({ type: "collectionCarousel" }),
  defineArrayMember({ type: "featureList" }),
  defineArrayMember({ type: "featuredGrinder" }),
  defineArrayMember({ type: "immersiveBand" }),
  defineArrayMember({ type: "distributorLocator" }),
  defineArrayMember({ type: "specTable" }),
  defineArrayMember({ type: "comparisonTable" }),
  defineArrayMember({ type: "faqAccordion" }),
  defineArrayMember({ type: "ctaBanner" }),
  defineArrayMember({ type: "videoEmbed" }),
  defineArrayMember({ type: "kbPostGrid" }),
  defineArrayMember({ type: "quote" }),
];

export const sectionsField = defineField({
  name: "sections",
  title: "Page sections",
  type: "array",
  of: pageBuilderMembers,
  description: "Add, remove and reorder the sections on this page.",
});

/**
 * Page sections for the contact page. The enquiry form belongs here and nowhere else:
 * another page points at this one with a call to action instead of carrying the form.
 */
export const contactSectionsField = defineField({
  name: "sections",
  title: "Page sections",
  type: "array",
  of: [...pageBuilderMembers, defineArrayMember({ type: "contactBlock" })],
  description: "Add, remove and reorder the sections on this page. The enquiry form is the contact block.",
});

/** Page sections for the Home grinders and Professional grinders pages. A range grid is required. */
export const audienceSectionsField = defineField({
  name: "sections",
  title: "Page sections",
  type: "array",
  of: [...pageBuilderMembers, defineArrayMember({ type: "rangeGrid" })],
  description: "Add, remove and reorder the sections on this page. The range grid is required.",
  validation: (rule) => rule.custom(requiresSection("rangeGrid", "Add a range grid, so the page lists its ranges.")),
});

/** Page sections for a collection. A collection models section is required. */
export const collectionSectionsField = defineField({
  name: "sections",
  title: "Page sections",
  type: "array",
  of: [...pageBuilderMembers, defineArrayMember({ type: "collectionModels" })],
  description: "Build the landing page. The collection models section is required, so the page always shows the grinders.",
  validation: (rule) =>
    rule.custom(requiresSection("collectionModels", "Add a collection models section, so the page shows the grinders.")),
});

export const blockTypes = [
  heroBanner,
  choiceCards,
  richText,
  imageText,
  grinderGrid,
  collectionCarousel,
  featureList,
  featuredGrinder,
  immersiveBand,
  distributorLocator,
  specTable,
  comparisonTable,
  faqAccordion,
  ctaBanner,
  videoEmbed,
  kbPostGrid,
  quote,
  contactBlock,
  rangeGrid,
  collectionModels,
];
