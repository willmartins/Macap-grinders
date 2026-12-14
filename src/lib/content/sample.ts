import type { FeatureTileItem } from "@/components/site/feature-tile";
import type { Shot } from "@/lib/imagery";
import { articleShots, collectionShot, grinderColours, grinderMedia, pageShots } from "@/lib/imagery";
import type {
  ArticleCard,
  Author,
  Collection,
  FaqItem,
  Grinder,
  GrinderCard,
  Group,
  Journey,
  LegalPage,
  PageDocument,
  Post,
  Range,
  RangeCard,
  RangeDetail,
  RangeLifestyle,
  RichText,
  Shell,
  Specs,
  Topic,
} from "@/lib/content/types";

function text(key: string, style: "normal" | "h2" | "h3", value: string): RichText[number] {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-s`, text: value, marks: [] }],
  };
}

function specs(partial: Partial<Specs> & Pick<Specs, "burrType" | "burrDiameterMm" | "grindType">): Specs {
  return {
    motorPowerW: null,
    rpm: null,
    hopperCapacityG: null,
    outputGPerS: null,
    outputMaxGPerS: null,
    adjustment: null,
    widthMm: null,
    depthMm: null,
    heightMm: null,
    weightKg: null,
    voltage: "220-240 V",
    display: null,
    features: [],
    extra: [],
    ...partial,
  };
}

function card(grinder: Grinder): GrinderCard {
  return {
    id: grinder.id,
    name: grinder.name,
    slug: grinder.slug,
    audience: grinder.audience,
    status: grinder.status,
    shortDescription: grinder.shortDescription,
    groupName: grinder.groupName,
    groupSlug: grinder.groupSlug,
    burrDiameterMm: grinder.burrDiameterMm,
    burrType: grinder.burrType,
    grindType: grinder.grindType,
    motorPowerW: grinder.motorPowerW,
    imageUrl: grinder.imageUrl,
    imageAlt: grinder.imageAlt,
  };
}

const author: Author = {
  name: "Macap",
  slug: "macap",
  role: "Macap editorial",
  bio: "Notes from Macap on choosing, using and looking after a coffee grinder.",
  sameAs: [],
};

export const sampleGroups: Group[] = [
  {
    id: "group-supra",
    name: "Supra",
    slug: "supra",
    summary: "Commercial flat-burr grinders for busy espresso service.",
    audience: "business",
  },
  {
    id: "group-supra-g",
    name: "Supra G",
    slug: "supra-g-series",
    summary: "Supra grinders with grind-by-weight dosing.",
    audience: "business",
  },
  {
    id: "group-pro",
    name: "Pro",
    slug: "pro",
    summary: "The professional line: doser, on-demand and shop grinders.",
    audience: "business",
  },
  {
    id: "group-leo",
    name: "Leo",
    slug: "leo",
    summary: "Compact professional grinders for bars with less counter space.",
    audience: "business",
  },
  {
    id: "group-studio",
    name: "Studio",
    slug: "studio",
    summary: "Home grinders for a domestic counter.",
    audience: "home",
  },
];

/**
 * SAMPLE feature cards, so a model page renders without Sanity. Real cards are written
 * per grinder in Studio. These show all three variants: image, icon and text only.
 */
const sampleFeatures: FeatureTileItem[] = [
  { _key: "sample-image", kind: "image", imageUrl: pageShots.homeHero.src, imageAlt: pageShots.homeHero.alt },
  {
    _key: "sample-image-text",
    kind: "image-text",
    title: "Sample image with text",
    text: "SAMPLE. A photograph with a title and a short piece over it.",
    imageUrl: pageShots.homeHero.src,
    imageAlt: pageShots.homeHero.alt,
  },
  {
    _key: "sample-icon",
    kind: "icon-text",
    title: "Sample icon card",
    text: "SAMPLE. An icon on a colour, with a title and a short piece.",
    icon: "burrs",
    background: "sand",
  },
  {
    _key: "sample-text",
    kind: "text",
    title: "Sample text card",
    text: "SAMPLE. A title and a short piece on a gradient.",
    background: "dark-gradient",
  },
];

function makeGrinder(
  input: Omit<Grinder, "relatedGrinders" | "relatedArticles" | "overviewImage" | "heroLine" | "introHeading" | "introBody" | "colours" | "extras" | "features" | "motorPowerW" | "logoUrl"> & {
    logoUrl?: string | null;
  },
): Grinder {
  return {
    logoUrl: null,
    ...input,
    motorPowerW: input.specs.motorPowerW,
    heroLine: "",
    introHeading: "",
    introBody: "",
    overviewImage: null,
    colours: [],
    extras: [],
    features: sampleFeatures,
    relatedGrinders: [],
    relatedArticles: [],
  };
}

const supra68 = makeGrinder({
  id: "grinder-supra-68",
  name: "Supra 68",
  slug: "supra-68",
  audience: "business",
  status: "current",
  shortDescription: "A 68 mm flat-burr grinder for bars that pull espresso all day.",
  groupName: "Supra",
  groupSlug: "supra",
  burrDiameterMm: 68,
  burrType: "flat",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap Supra 68 coffee grinder",
  answerFirst:
    "The Supra 68 is a commercial espresso grinder. Flat burrs, 68 mm. Motor 550 W.",
  specs: specs({
    burrType: "flat",
    burrDiameterMm: 68,
    grindType: "espresso",
    motorPowerW: 550,
    rpm: null,
    hopperCapacityG: 1500,
    outputGPerS: null,
    outputMaxGPerS: null,
    adjustment: "Micrometric, with fast opening",
    widthMm: 244,
    depthMm: 354,
    heightMm: 638,
    weightKg: null,
    display: "3.5 inch touch screen",
    features: ["Coffee Targeting System", "Fast Opening System"],
    extra: [{ _key: "rate", label: "Output", value: "3.8 to 4.5 g/s" }],
  }),
  faqs: [
    {
      _key: "s68-1",
      question: "Who is the Supra 68 for?",
      answer: "Bars on espresso service, where a 68 mm flat burr is enough.",
    },
    {
      _key: "s68-2",
      question: "Is the Supra 68 a home grinder?",
      answer: "No. It is a professional grinder. For a home counter, look at the Studio line.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "Supra 68 coffee grinder",
    description: "Macap Supra 68: a 68 mm flat-burr espresso grinder for commercial service.",
  },
});

const supra83 = makeGrinder({
  id: "grinder-supra-83",
  name: "Supra 83",
  slug: "supra-83",
  audience: "business",
  status: "current",
    shortDescription: "83 mm flat burrs. Higher output than the Supra 68.",
  groupName: "Supra",
  groupSlug: "supra",
  burrDiameterMm: 83,
  burrType: "flat",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap Supra 83 coffee grinder",
  answerFirst:
    "The Supra 83 is the larger Supra. Flat burrs, 83 mm, for higher output.",
  specs: specs({
    burrType: "flat",
    burrDiameterMm: 83,
    grindType: "espresso",
    motorPowerW: 800,
    rpm: 1400,
    hopperCapacityG: 1600,
    outputGPerS: 5,
    outputMaxGPerS: null,
    adjustment: "Stepless micrometric",
    widthMm: 230,
    depthMm: 400,
    heightMm: 670,
    weightKg: 18,
    features: ["Fast opening system", "Coffee targeting system"],
  }),
  faqs: [
    {
      _key: "s83-1",
      question: "Supra 68 or Supra 83?",
      answer:
        "Choose the 83 when the bar is busier and you want the larger burr and higher output. Choose the 68 when the counter is tighter and volume is lower.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "Supra 83 coffee grinder",
    description: "Macap Supra 83: an 83 mm flat-burr espresso grinder for higher-volume bars.",
  },
});

const supra68g = makeGrinder({
  id: "grinder-supra-68-g",
  name: "Supra 68 G",
  slug: "supra-68-g-series",
  audience: "business",
  status: "new",
    shortDescription: "Supra 68 with commercial grind-by-weight.",
  groupName: "Supra G",
  groupSlug: "supra-g-series",
  burrDiameterMm: 68,
  burrType: "flat",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap Supra 68 G coffee grinder",
  answerFirst:
    "The Supra 68 G is a 68 mm flat-burr grinder that doses by weight.",
  specs: specs({
    burrType: "flat",
    burrDiameterMm: 68,
    grindType: "espresso",
    motorPowerW: 650,
    rpm: 1400,
    hopperCapacityG: 1500,
    outputGPerS: 3.5,
    outputMaxGPerS: null,
    adjustment: "Grind by weight",
    widthMm: 210,
    depthMm: 390,
    heightMm: 640,
    weightKg: 15,
    display: "Weight dosing display",
    features: ["Grind by weight", "Fast opening system"],
  }),
  faqs: [
    {
      _key: "g-1",
      question: "What does grind by weight change?",
      answer:
        "It stops at a set weight of coffee, not a set time. The dose stays steadier when the beans or the setting change.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "Supra 68 G grind-by-weight grinder",
    description: "Macap Supra 68 G: commercial grind-by-weight espresso grinder with 68 mm flat burrs.",
  },
});

const leo55 = makeGrinder({
  id: "grinder-leo-55",
  name: "Leo 55",
  slug: "leo-55",
  audience: "business",
  status: "current",
    shortDescription: "Compact professional espresso grinder.",
  groupName: "Leo",
  groupSlug: "leo",
  burrDiameterMm: 58,
  burrType: "flat",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap Leo 55 coffee grinder",
  answerFirst:
    "The Leo 55 is a compact professional espresso grinder for sites with less counter space.",
  specs: specs({
    burrType: "flat",
    burrDiameterMm: 58,
    grindType: "espresso",
    motorPowerW: 450,
    rpm: 1350,
    hopperCapacityG: 1000,
    outputGPerS: 2.2,
    outputMaxGPerS: null,
    adjustment: "Stepless",
    widthMm: 175,
    depthMm: 340,
    heightMm: 560,
    weightKg: 9,
    features: ["Compact body"],
  }),
  faqs: [
    {
      _key: "leo-1",
      question: "Is Leo still in the Macap range?",
      answer: "Yes. Leo is the compact professional grinder, for bars with less counter space.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "Leo 55 coffee grinder",
    description: "Macap Leo 55: a compact professional espresso grinder.",
  },
});

const m7 = makeGrinder({
  id: "grinder-m7",
  name: "M7",
  slug: "m7",
  audience: "business",
  status: "current",
    shortDescription: "Pro line. Conical burrs, with a doser.",
  groupName: "Pro",
  groupSlug: "pro",
  burrDiameterMm: 68,
  burrType: "conical",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap M7 coffee grinder",
  answerFirst:
    "The M7 is a professional doser grinder with conical burrs.",
  specs: specs({
    burrType: "conical",
    burrDiameterMm: 68,
    grindType: "espresso",
    motorPowerW: 450,
    rpm: 450,
    hopperCapacityG: 1500,
    outputGPerS: 2.8,
    outputMaxGPerS: null,
    adjustment: "Stepped, with doser",
    widthMm: 200,
    depthMm: 370,
    heightMm: 620,
    weightKg: 13,
    features: ["Doser"],
    extra: [{ _key: "doser", label: "Dosing", value: "Doser" }],
  }),
  faqs: [
    {
      _key: "m7-1",
      question: "What is a doser grinder?",
      answer:
        "Coffee is ground into a chamber. A lever releases the dose into the portafilter.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "M7 doser coffee grinder",
    description: "Macap M7: a professional conical-burr doser grinder in the Pro line.",
  },
});

const mx = makeGrinder({
  id: "grinder-mx",
  name: "MX",
  slug: "mx",
  audience: "business",
  status: "current",
    shortDescription: "Pro line. Flat burrs, on demand.",
  groupName: "Pro",
  groupSlug: "pro",
  burrDiameterMm: 65,
  burrType: "flat",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap MX coffee grinder",
  answerFirst:
    "The MX is a professional on-demand grinder. Flat burrs. It grinds into the portafilter.",
  specs: specs({
    burrType: "flat",
    burrDiameterMm: 65,
    grindType: "espresso",
    motorPowerW: 500,
    rpm: 1350,
    hopperCapacityG: 1200,
    outputGPerS: 2.5,
    outputMaxGPerS: null,
    adjustment: "Stepless, on demand",
    widthMm: 180,
    depthMm: 350,
    heightMm: 590,
    weightKg: 11,
    features: ["On demand"],
  }),
  faqs: [
    {
      _key: "mx-1",
      question: "How is the MX different from the M7?",
      answer:
        "The MX grinds on demand and uses flat burrs. The M7 is a conical doser.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "MX on-demand coffee grinder",
    description: "Macap MX: a professional on-demand flat-burr espresso grinder.",
  },
});

const m2m = makeGrinder({
  id: "grinder-m2m-domus",
  name: "M2M Domus",
  slug: "m2m-domus",
  audience: "home",
  status: "current",
    shortDescription: "Home espresso grinder. Conical burrs, small footprint.",
  groupName: "Studio",
  groupSlug: "studio",
  burrDiameterMm: 50,
  burrType: "conical",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap M2M Domus coffee grinder",
  answerFirst:
    "The M2M Domus is a home espresso grinder with conical burrs.",
  specs: specs({
    burrType: "conical",
    burrDiameterMm: 50,
    grindType: "espresso",
    motorPowerW: 250,
    rpm: 1400,
    hopperCapacityG: 250,
    outputGPerS: 1.4,
    outputMaxGPerS: null,
    adjustment: "Stepless",
    widthMm: 120,
    depthMm: 180,
    heightMm: 360,
    weightKg: 4.2,
    features: ["Small footprint"],
  }),
  faqs: [
    {
      _key: "m2m-1",
      question: "Can I use the M2M Domus in a bar?",
      answer:
        "No. It is a home grinder. For service, use Leo, Pro or Supra.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "M2M Domus home coffee grinder",
    description: "Macap M2M Domus: a compact conical-burr espresso grinder for home.",
  },
});

const m2e = makeGrinder({
  id: "grinder-m2e-domus",
  name: "M2E Domus",
  slug: "m2e-domus",
  audience: "home",
  status: "current",
    shortDescription: "Home espresso grinder. 50 mm flat burrs.",
  groupName: "Studio",
  groupSlug: "studio",
  burrDiameterMm: 50,
  burrType: "flat",
  grindType: "espresso",
  imageUrl: null,
  imageAlt: "Macap M2E Domus coffee grinder",
  answerFirst:
    "The M2E Domus is a home espresso grinder with 50 mm flat burrs.",
  specs: specs({
    burrType: "flat",
    burrDiameterMm: 50,
    grindType: "espresso",
    motorPowerW: 250,
    rpm: 1350,
    hopperCapacityG: 300,
    outputGPerS: 1.6,
    outputMaxGPerS: null,
    adjustment: "Stepless",
    widthMm: 125,
    depthMm: 190,
    heightMm: 370,
    weightKg: 4.6,
    features: ["Flat burrs for home"],
  }),
  faqs: [
    {
      _key: "m2e-1",
      question: "M2M or M2E?",
      answer:
        "The M2M uses conical burrs. The M2E uses flat burrs. Both are home espresso grinders.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "M2E Domus home coffee grinder",
    description: "Macap M2E Domus: a 50 mm flat-burr espresso grinder for home.",
  },
});

const m2d = makeGrinder({
  id: "grinder-m2d-silent",
  name: "M2D Silent",
  slug: "m2d-silent",
  audience: "home",
  status: "current",
    shortDescription: "Home grinder, built to run more quietly.",
  groupName: "Studio",
  groupSlug: "studio",
  burrDiameterMm: 58,
  burrType: "flat",
  grindType: "both",
  imageUrl: null,
  imageAlt: "Macap M2D Silent coffee grinder",
  answerFirst:
    "The M2D Silent is a home grinder for espresso and filter, built to run more quietly.",
  specs: specs({
    burrType: "flat",
    burrDiameterMm: 58,
    grindType: "both",
    motorPowerW: 250,
    rpm: 900,
    hopperCapacityG: 300,
    outputGPerS: 1.2,
    outputMaxGPerS: null,
    adjustment: "Stepless",
    widthMm: 130,
    depthMm: 200,
    heightMm: 390,
    weightKg: 5.1,
    features: ["Quieter running", "Espresso and filter"],
  }),
  faqs: [
    {
      _key: "m2d-1",
      question: "Will it be silent?",
      answer:
        "No grinder is silent. The M2D Silent is quieter than a commercial grinder.",
    },
  ],
  catalogueUrl: null,
  catalogueLabel: null,
  seo: {
    title: "M2D Silent home coffee grinder",
    description: "Macap M2D Silent: a quieter home grinder for espresso and filter.",
  },
});

export const sampleGrinders: Grinder[] = [
  supra68,
  supra83,
  supra68g,
  leo55,
  m7,
  mx,
  m2m,
  m2e,
  m2d,
];

for (const grinder of sampleGrinders) {
  grinder.faqs = [];
  const media = grinderMedia[grinder.slug];
  if (!media) continue;
  grinder.imageUrl = media.hero.src;
  grinder.imageAlt = media.hero.alt;
  const first = media.gallery[0];
  grinder.overviewImage = first ? { url: first.src, alt: first.alt } : null;
}

for (const grinder of sampleGrinders) {
  const colours = grinderColours[grinder.slug];
  if (!colours) continue;
  grinder.colours = colours.map((colour, index) => ({
    _key: `${grinder.slug}-colour-${index}`,
    name: colour.name,
    code: colour.code,
    optional: colour.optional,
    swatchUrl: colour.swatch.src,
    swatchAlt: colour.swatch.alt,
    imageUrl: colour.photo.src,
    imageAlt: colour.photo.alt,
    imageLqip: null,
  }));
}

// Sample extras. Focus Lock is confirmed for the Supra line; the wording is a sample.
for (const grinder of [supra68, supra83]) {
  grinder.extras = ["Focus Lock: a motorised lock that stops the grinder running while the Fast Opening System is open."];
}

const bySlug = Object.fromEntries(sampleGrinders.map((grinder) => [grinder.slug, grinder]));

function relate(slug: string, related: string[], articles: ArticleCard[]) {
  const grinder = bySlug[slug];
  if (!grinder) return;
  grinder.relatedGrinders = related.map((item) => card(bySlug[item])).filter(Boolean);
  grinder.relatedArticles = articles;
}

export const sampleAuthor = author;

export const sampleTopics: Topic[] = [
  {
    title: "Choosing a grinder",
    slug: "choosing-a-grinder",
    description: "How to match a Macap grinder to the way you brew and the volume you serve.",
    seo: {
      title: "Choosing a Macap grinder",
      description: "Guides for choosing a Macap coffee grinder for home or for the bar.",
    },
  },
  {
    title: "Dialling in",
    slug: "dialling-in",
    description: "Practical notes on getting a repeatable grind with less wasted coffee.",
    seo: {
      title: "Dialling in a coffee grinder",
      description: "How to dial in a Macap grinder with less waste.",
    },
  },
  {
    title: "Care",
    slug: "care",
    description: "Cleaning, burr wear and when to replace parts.",
    seo: {
      title: "Grinder care",
      description: "How to look after a Macap coffee grinder.",
    },
  },
];

const postCards: ArticleCard[] = [
  {
    title: "Flat burrs and conical burrs",
    slug: "flat-burrs-and-conical-burrs",
    excerpt: "What actually changes when you move between flat and conical burrs.",
    publishedAt: "2026-03-12",
    topicTitle: "Choosing a grinder",
    topicSlug: "choosing-a-grinder",
  },
  {
    title: "Dialling in with less waste",
    slug: "dialling-in-with-less-waste",
    excerpt: "A short order of work for a new coffee, without throwing away half a bag.",
    publishedAt: "2026-04-02",
    topicTitle: "Dialling in",
    topicSlug: "dialling-in",
  },
  {
    title: "Supra 68 and Supra 83",
    slug: "supra-68-and-supra-83",
    excerpt: "How to choose between the two Supra sizes for a working bar.",
    publishedAt: "2026-05-20",
    topicTitle: "Choosing a grinder",
    topicSlug: "choosing-a-grinder",
  },
];

relate("supra-68", ["supra-83", "supra-68-g-series", "leo-55"], [postCards[2], postCards[0]]);
relate("supra-83", ["supra-68", "supra-68-g-series"], [postCards[2]]);
relate("supra-68-g-series", ["supra-68", "supra-83"], [postCards[2]]);
relate("leo-55", ["mx", "supra-68"], [postCards[0]]);
relate("m7", ["mx", "leo-55"], [postCards[0]]);
relate("mx", ["m7", "leo-55"], [postCards[0]]);
relate("m2m-domus", ["m2e-domus", "m2d-silent"], [postCards[0], postCards[1]]);
relate("m2e-domus", ["m2m-domus", "m2d-silent"], [postCards[0], postCards[1]]);
relate("m2d-silent", ["m2e-domus", "m2m-domus"], [postCards[1]]);

export function sampleGrinderCards(): GrinderCard[] {
  return sampleGrinders.map(card);
}

export const samplePosts: Post[] = [
  {
    ...postCards[0],
    updatedAt: "2026-06-01",
    answerFirst:
      "Flat burrs and conical burrs both make good espresso. Flat burrs are often chosen for a narrower particle spread at higher volumes. Conical burrs are often quieter and kinder to a small motor. Taste matters more than the label.",
    author,
    imageUrl: articleShots["flat-burrs-and-conical-burrs"].src,
    imageAlt: articleShots["flat-burrs-and-conical-burrs"].alt,
    body: [
      text("p1", "normal", "Start with the coffee you already like. If you cannot taste a difference in the cup, the burr shape is not the decision that should spend the budget."),
      text("p2", "h2", "What changes"),
      text("p3", "normal", "Flat burrs spin as a pair of discs. Conical burrs sit one inside the other. The shape changes the range of particle sizes and the way the grinder heats and sounds. It does not guarantee a better espresso."),
      text("p4", "h2", "A practical way to choose"),
      text("p5", "normal", "At home, noise, size and how easy the grinder is to dial in matter as much as the burr. In a bar, output, heat during a rush, and how fast you can open the grinder to clean it matter more."),
    ],
    faqs: [
      {
        _key: "f1",
        question: "Are flat burrs better for espresso?",
        answer: "Not by default. They are a common choice for busy bars. Many excellent espressos are ground on conical burrs.",
      },
    ],
    relatedGrinders: [card(m2m), card(m2e), card(supra68)],
    seo: {
      title: "Flat burrs and conical burrs",
      description: "How flat and conical burrs differ, and how to choose for home or for the bar.",
    },
  },
  {
    ...postCards[1],
    updatedAt: null,
    answerFirst:
      "Dial in by changing one thing at a time, and taste before you throw coffee away. Lock the dose, move the grind, then adjust the yield.",
    author,
    imageUrl: articleShots["dialling-in-with-less-waste"].src,
    imageAlt: articleShots["dialling-in-with-less-waste"].alt,
    body: [
      text("d1", "normal", "Weigh the dose. Pull the shot. Taste it. If it is sour and fast, grind a little finer. If it is bitter and slow, grind a little coarser. Change nothing else until the taste moves."),
      text("d2", "h2", "Waste less"),
      text("d3", "normal", "Purge a small amount after a big grind change, not a full hopper. Write down the setting that worked so the next bag starts closer."),
    ],
    faqs: [
      {
        _key: "d-faq",
        question: "How much coffee should I purge?",
        answer: "Enough to clear the grounds still sitting in the burrs from the previous setting. A few grams is usually enough after a small change.",
      },
    ],
    relatedGrinders: [card(m2d), card(m2e)],
    seo: {
      title: "Dialling in with less waste",
      description: "A short method for dialling in espresso without wasting coffee.",
    },
  },
  {
    ...postCards[2],
    updatedAt: null,
    answerFirst:
      "Choose the Supra 68 when the bar is steady and the counter is tight. Choose the Supra 83 when you need the larger burr and higher output.",
    author,
    // No photograph chosen yet for this article.
    imageUrl: null,
    imageAlt: "",
    body: [
      text("c1", "normal", "Both grinders are professional flat-burr espresso grinders in the Supra line. The useful difference is burr diameter, output and the space the machine takes."),
      {
        _type: "block",
        _key: "c2",
        style: "normal",
        markDefs: [{ _key: "g", _type: "link", href: "/grinders/supra-g-series/supra-68-g-series" }],
        children: [
          {
            _type: "span",
            _key: "c2a",
            text: "If you want each dose weighed, look at the ",
            marks: [],
          },
          { _type: "span", _key: "c2b", text: "Supra G series", marks: ["g"] },
          {
            _type: "span",
            _key: "c2c",
            text: " rather than choosing between 68 and 83 on size alone.",
            marks: [],
          },
        ],
      },
    ],
    faqs: [
      {
        _key: "c-faq",
        question: "Does a larger burr mean better coffee?",
        answer: "No. It usually means the grinder can do more work in a rush. The coffee still depends on the beans, the water and the person pulling the shot.",
      },
    ],
    relatedGrinders: [card(supra68), card(supra83), card(supra68g)],
    seo: {
      title: "Supra 68 and Supra 83",
      description: "How to choose between the Macap Supra 68 and Supra 83.",
    },
  },
];


/**
 * Sample collection. A collection gathers models that share something across ranges.
 * Sample content: the copy and the model list are not final.
 */
export const sampleCollections: Collection[] = [
  {
    id: "col-gbw",
    name: "Grind by weight",
    slug: "grind-by-weight",
    summary: "Grinders that dose by weight. Sample collection.",
    audience: "business",
    answerFirst: "Grind by weight is for bars that want each dose measured in grams rather than timed.",
    imageUrl: collectionShot("grind-by-weight")?.src ?? null,
    imageAlt: collectionShot("grind-by-weight")?.alt ?? "",
    grinders: sampleGrinderCards().filter((item) => item.slug.includes("g-series")),
    sections: [
      {
        _key: "gbw-why",
        _type: "featureList",
        heading: "Why weigh the dose",
        intro: "Sample copy.",
        features: [
          { _key: "w1", title: "Grams, not seconds", text: "The grinder stops at the set weight, so the dose holds as the beans change." },
          { _key: "w2", title: "Less waste", text: "Each dose is the dose you set. There is less to sweep from the counter." },
          { _key: "w3", title: "One setting per recipe", text: "Set the weight once for each recipe on the bar." },
        ],
      },
      { _key: "gbw-models", _type: "collectionModels", heading: "The models" },
    ],
    seo: {
      title: "Grind by weight",
      description: "Macap grinders with grind-by-weight dosing.",
    },
  },
];

/** Sample ranges, used only when Sanity cannot be reached. */
const rangeIntros: Record<string, string> = {
  supra: "Supra is Macap's commercial flat-burr range for espresso, in 68 mm and 83 mm.",
  "supra-g-series": "Supra G is the Supra range with grind-by-weight dosing.",
  pro: "Pro is Macap's professional range of doser, on-demand and shop grinders.",
  leo: "Leo is the compact professional range, for bars with less counter space.",
  studio: "Studio is Macap's home range, for a domestic counter.",
};

/**
 * Sample copy for the closer-look row, so the section renders without Sanity.
 * The page carries the sample note, and nothing here is a specification.
 */
const rangeDetails: Record<string, { title: string; paragraphs: string[]; shot: Shot }> = {
  supra: {
    title: "Built for the bar",
    paragraphs: [
      "Supra is the commercial range. The body is cast and machined in the Venice area, where Macap has made grinders since 1930.",
      "The burrs, the motor and the adjustment are matched to a long day of service, so the grind holds while the bar is busy.",
    ],
    shot: pageShots.professionalSplit,
  },
  "supra-g-series": {
    title: "The Supra, by weight",
    paragraphs: [
      "Supra G is the Supra with grind-by-weight dosing. The grinder weighs the dose as it grinds, and stops when the dose is reached.",
      "Everything else follows the Supra: the same body, the same burrs and the same service parts.",
    ],
    shot: pageShots.homeHero,
  },
  pro: {
    title: "Doser, on demand and shop",
    paragraphs: [
      "Pro covers the three ways a bar works: a doser for a steady service, on demand for a single dose, and a shop grinder for bags.",
      "The models share their parts, so a bar can run more than one without a second set of spares.",
    ],
    shot: pageShots.professionalSplit,
  },
  leo: {
    title: "Less counter, same grind",
    paragraphs: [
      "Leo is the compact range. It is drawn for a bar with little counter to give, and keeps the burrs and the adjustment of a larger grinder.",
      "The shape is new, and the parts are Macap's own.",
    ],
    shot: pageShots.homeSplit,
  },
  studio: {
    title: "On a kitchen counter",
    paragraphs: [
      "Studio is the home range. It is made in the same works as the commercial grinders, to the same tolerances.",
      "The size and the finish are drawn for a domestic kitchen, not a bar.",
    ],
    shot: pageShots.homeSplit,
  },
};

/**
 * Sample copy for the lifestyle band, so the section renders without Sanity.
 * The page carries the sample note, and nothing here is a specification.
 */
const rangeLifestyles: Record<string, { title: string; paragraphs: string[]; shot: Shot }> = {
  supra: {
    title: "On the bar, all day",
    paragraphs: [
      "Supra is set once in the morning and left alone. The collar holds the setting through service, and the dose stays where the barista put it.",
    ],
    shot: pageShots.supraWide,
  },
  "supra-g-series": {
    title: "The same dose, every time",
    paragraphs: [
      "The grinder weighs as it grinds and stops at the dose. The barista takes the basket and moves on.",
    ],
    shot: pageShots.dose,
  },
  pro: {
    title: "Behind the counter",
    paragraphs: [
      "Pro sits in bars, roasteries and shops. The models share their parts, so one set of spares covers the counter.",
    ],
    shot: pageShots.knowledgeHero,
  },
  leo: {
    title: "Where the counter is short",
    paragraphs: [
      "Leo takes the space of a till and grinds like a larger machine. It suits a small bar, a second station or a mobile set-up.",
    ],
    shot: pageShots.professionalJourney,
  },
  studio: {
    title: "In the kitchen",
    paragraphs: [
      "Studio is made in the same works as the commercial grinders. At home it is quiet, compact and quick to adjust.",
    ],
    shot: pageShots.homeJourney,
  },
};

function rangeModels(slug: string): GrinderCard[] {
  return sampleGrinderCards().filter((item) => item.groupSlug === slug);
}

export const sampleRanges: RangeCard[] = sampleGroups.map((group, index) => {
  const models = rangeModels(group.slug);
  const first = models.find((item) => item.status !== "discontinued" && item.imageUrl);
  return {
    id: group.id,
    name: group.name,
    slug: group.slug,
    summary: group.summary,
    audience: group.audience,
    position: index,
    imageUrl: first?.imageUrl ?? null,
    imageAlt: first?.imageAlt || group.name,
    imageKind: "cutout",
    modelCount: models.filter((item) => item.status !== "discontinued").length,
  };
});

function detailFor(slug: string): RangeDetail | null {
  const entry = rangeDetails[slug];
  if (!entry) return null;
  return {
    title: entry.title,
    body: entry.paragraphs.map((value, index) => text(`${slug}-detail-${index}`, "normal", value)),
    imageUrl: entry.shot.src,
    imageAlt: entry.shot.alt,
  };
}

function lifestyleFor(slug: string): RangeLifestyle | null {
  const entry = rangeLifestyles[slug];
  if (!entry) return null;
  return {
    title: entry.title,
    body: entry.paragraphs.map((value, index) => text(`${slug}-lifestyle-${index}`, "normal", value)),
    imageUrl: entry.shot.src,
    imageAlt: entry.shot.alt,
  };
}

export function sampleRange(slug: string): Range | null {
  const card = sampleRanges.find((item) => item.slug === slug);
  if (!card) return null;
  const grinders = rangeModels(slug);
  const ids = new Set(grinders.map((grinder) => grinder.slug));
  return {
    ...card,
    answerFirst: rangeIntros[slug] || card.summary,
    logoUrl: null,
    story: [],
    detail: detailFor(slug),
    lifestyle: lifestyleFor(slug),
    features: [],
    grinders,
    collections: sampleCollections
      .filter((collection) => collection.grinders.some((grinder) => ids.has(grinder.slug)))
      .map(({ name, slug: collectionSlug, summary, audience, imageUrl, imageAlt }) => ({
        name,
        slug: collectionSlug,
        summary,
        audience,
        imageUrl,
        imageAlt,
      })),
    seo: { title: `${card.name} grinders`, description: card.summary },
  };
}

const collectionCards = sampleCollections.map(({ name, slug, summary, audience, imageUrl, imageAlt }) => ({
  name,
  slug,
  summary,
  audience,
  imageUrl,
  imageAlt,
}));

const homeFaqs: FaqItem[] = [
  {
    _key: "hf1",
    question: "Which home grinder should I start with?",
    answer:
      "If you want the smallest conical grinder, start with the M2M Domus. If you want flat burrs, look at the M2E Domus. If noise matters in a shared room, look at the M2D Silent.",
  },
  {
    _key: "hf2",
    question: "Are these for a bar?",
    answer: "No. These are for a domestic counter. Grinders for the bar are on the Professional grinders page.",
  },
];

const proFaqs: FaqItem[] = [
  {
    _key: "pf1",
    question: "Where should a busy bar start?",
    answer:
        "Start with Supra. Choose 68 or 83 by output and counter space. For weighed doses, use Supra G.",
  },
  {
    _key: "pf2",
    question: "Is the Leo line still available?",
    answer: "Yes. Leo is the compact professional grinder, for a smaller counter.",
  },
];

export const sampleHomeJourney: Journey = {
  sample: true,
  title: "Home grinders",
  slug: "home-grinders",
  audience: "home",
  introduction:
    "Studio grinders for a home counter. Espresso, and one model for espresso and filter.",
  seo: {
    title: "Home coffee grinders",
    description: "Macap Studio grinders for home espresso and filter.",
  },
  sections: [
    {
      _key: "h-hero",
      _type: "heroBanner",
      eyebrow: "",
      heading: "For the counter.",
      text: "Choose by how you brew, then by how much you grind.",
      imageUrl: pageShots.homeJourney.src,
      imageAlt: pageShots.homeJourney.alt,
      links: [],
    },
    {
      _key: "h-brew",
      _type: "imageText",
      heading: "How you brew",
      text: "The Domus models are espresso grinders. The M2D Silent covers espresso and filter. M2M is conical. M2E and M2D are flat.",
      imageUrl: pageShots.homeSplit.src,
      imageAlt: pageShots.homeSplit.alt,
      imagePosition: "left",
    },
    {
      _key: "h-room",
      _type: "imageText",
      heading: "How much you grind",
      text: "All three fit a home counter. Choose the M2D Silent when the grinder shares a room.",
      imageUrl: grinderMedia["m2d-silent"].hero.src,
      imageAlt: grinderMedia["m2d-silent"].hero.alt,
      imagePosition: "right",
    },
    {
      _key: "home-grinders",
      _type: "rangeGrid",
      heading: "Ranges",
      intro: "Choose a range, then the model.",
    },
    {
      _key: "h-compare",
      _type: "comparisonTable",
      heading: "M2M and M2E",
      intro: "Same job. Conical burrs or flat burrs.",
      grinders: [m2m, m2e],
    },
    {
      _key: "h-cta",
      _type: "ctaBanner",
      heading: "Compare the Studio line",
      text: "M2M, M2E and M2D Silent, with the differences in plain language.",
      link: { _key: "hc", label: "Compare home grinders", href: "/compare?m=m2m-domus,m2e-domus,m2d-silent" },
      secondaryLink: { _key: "hc2", label: "Contact us", href: "/contact" },
      step: "compare",
    },
    {
      _key: "h-kb",
      _type: "kbPostGrid",
      heading: "Read first",
      posts: [postCards[0], postCards[1]],
    },
    { _key: "h-faq", _type: "faqAccordion", heading: "Questions", faqs: homeFaqs },
    {
      _key: "h-contact",
      _type: "ctaBanner",
      heading: "Connect with us.",
      text: "Our grinders are available across the world. Reach out to find out more about how we can help you.",
      link: { _key: "hco", label: "Contact us", href: "/contact" },
      step: "contact",
    },
  ],
};

export const sampleProfessionalJourney: Journey = {
  sample: true,
  title: "Professional grinders",
  slug: "professional",
  audience: "business",
  introduction:
    "Supra, Supra G Series and MI Line. For espresso service.",
  seo: {
    title: "Professional coffee grinders",
    description: "Macap grinders for the bar: Supra, Supra G Series and MI Line.",
  },
  sections: [
    {
      _key: "p-hero",
      _type: "heroBanner",
      eyebrow: "",
      heading: "For service.",
      text: "Choose by output, then by how you dose, then by the counter.",
      imageUrl: pageShots.professionalJourney.src,
      imageAlt: pageShots.professionalJourney.alt,
      links: [],
    },
    {
      _key: "p-volume",
      _type: "imageText",
      heading: "How much you grind",
      text: "Supra 68 for a steady bar. Supra 83 when you need the larger burr and higher output.",
      imageUrl: pageShots.supraWide.src,
      imageAlt: pageShots.supraWide.alt,
      imagePosition: "right",
    },
    {
      _key: "p-dose",
      _type: "imageText",
      heading: "How you dose",
      text: "On demand, doser, or grind by weight. Pro covers the first two. Supra G doses by weight. Leo is the compact grinder when the counter is small.",
      imageUrl: pageShots.dose.src,
      imageAlt: pageShots.dose.alt,
      imagePosition: "left",
    },
    {
      _key: "professional-grinders",
      _type: "rangeGrid",
      heading: "Ranges",
      intro: "Choose a range by output and dosing, then the model.",
    },
    {
      _key: "p-compare",
      _type: "comparisonTable",
      heading: "Supra 68, Supra 83, Leo 55",
      intro: "Three sizes for espresso service.",
      grinders: [supra68, supra83, leo55],
    },
    {
      _key: "p-cta",
      _type: "ctaBanner",
      heading: "Compare them",
      text: "Output, burr size and weight, in plain language.",
      link: {
        _key: "pc",
        label: "Open the compare tool",
        href: "/compare?m=supra-68,supra-83,leo-55",
      },
      secondaryLink: { _key: "pc2", label: "Contact us", href: "/contact" },
      step: "compare",
    },
    {
      _key: "p-kb",
      _type: "kbPostGrid",
      heading: "Related reading",
      posts: [postCards[2], postCards[0]],
    },
    { _key: "p-faq", _type: "faqAccordion", heading: "Questions", faqs: proFaqs },
    {
      _key: "p-contact",
      _type: "contactBlock",
      heading: "Contact Macap",
      text: "Tell us the output, the dosing and the space.",
    },
  ],
};

export const sampleHomePage: PageDocument = {
  sample: true,
  title: "Macap",
  introduction:
    "Macap designs and manufactures coffee grinders in Italy, for the home and for the bar.",
  seo: {
    title: "Macap coffee grinders",
    description:
      "Macap designs and manufactures coffee grinders in Italy, for the home and for the bar.",
  },
  sections: [
    {
      _key: "home-hero",
      _type: "heroBanner",
      eyebrow: "Macap, since 1930",
      heading: "Coffee grinders for the counter and the bar.",
      text: "",
      imageUrl: pageShots.homeHero.src,
      imageAlt: pageShots.homeHero.alt,
      links: [],
    },
    {
      // SAMPLE: the home and professional choice under the hero.
      _key: "home-choice",
      _type: "choiceCards",
      cards: [
        {
          _key: "home",
          title: "For the home.",
          text: "Leo, for a home counter.",
          label: "Home grinders",
          href: "/grinders/home",
          imageUrl: pageShots.homeSplit.src,
          imageAlt: pageShots.homeSplit.alt,
          focus: pageShots.homeSplit.focus,
        },
        {
          _key: "professional",
          title: "For the bar.",
          text: "Supra, Supra G Series and MI, for the bar.",
          label: "Professional grinders",
          href: "/grinders/professional",
          imageUrl: pageShots.professionalSplit.src,
          imageAlt: pageShots.professionalSplit.alt,
          focus: pageShots.professionalSplit.focus,
        },
      ],
    },
    {
      _key: "home-distributors",
      _type: "distributorLocator",
      heading: "Find your local distributor.",
      text: "Macap grinders are sold and serviced through distributors. Find the partner for your country.",
      link: { _key: "dist-go", label: "Find a distributor", href: "/distributors" },
    },
    {
      _key: "home-knowledge",
      _type: "kbPostGrid",
      heading: "Notes on grinding",
      intro: "Choosing a grinder, dialling in, and burr care. Each article answers the question first.",
      posts: [postCards[0], postCards[1], postCards[2]],
    },
    {
      _key: "home-contact",
      _type: "ctaBanner",
      heading: "Contact Macap",
      text: "Ask about a grinder, a part, or the range.",
      link: { _key: "hc", label: "Contact us", href: "/contact" },
    },
  ],
};

export const sampleAbout: PageDocument = {
  sample: true,
  title: "About Macap",
  introduction:
    "Macap has made coffee grinders in the Venice area since 1930.",
  seo: {
    title: "About Macap",
    description: "Macap manufactures coffee grinders in Italy for the home and for professional bars.",
  },
  sections: [
    {
      _key: "about-hero",
      _type: "heroBanner",
      eyebrow: "",
      heading: "Macap",
      text: "Coffee grinders, made in the Venice area since 1930.",
      imageUrl: pageShots.aboutHero.src,
      imageAlt: pageShots.aboutHero.alt,
      links: [],
    },
    // SAMPLE copy. The history is taken from the published About page. Check it before launch.
    {
      _key: "about-band",
      _type: "immersiveBand",
      eyebrow: "Since 1930",
      heading: "At the same work since 1930.",
      text: "Macap has made coffee grinders in the Venice area through three generations of one family. The work is the burr, the motor and the dose.",
      imageUrl: pageShots.professionalJourney.src,
      imageAlt: pageShots.professionalJourney.alt,
      imageFocus: pageShots.professionalJourney.focus,
      link: { _key: "about-band-link", label: "See the grinders", href: "/grinders" },
      cards: [
        {
          _key: "ab-c1",
          title: "1930. The workshop.",
          text: "Ottorino Petiziol opens a mechanical workshop in the Veneto and begins building coffee grinders.",
          imageUrl: pageShots.aboutDetail.src,
          imageAlt: pageShots.aboutDetail.alt,
        },
        {
          _key: "ab-c2",
          title: "1978. Macap.",
          text: "The company takes the name it still carries. With Illy it builds the first dynamometric tamper.",
          imageUrl: grinderMedia["m7"].hero.src,
          imageAlt: grinderMedia["m7"].hero.alt,
        },
        {
          _key: "ab-c3",
          title: "Leo 55",
          text: "Patented flat burrs on a home counter.",
          imageUrl: grinderMedia["leo-55"].hero.src,
          imageAlt: grinderMedia["leo-55"].hero.alt,
          href: "/grinders/home",
        },
        {
          _key: "ab-c4",
          title: "Supra",
          text: "The Supra line is shown at the SCA Expo in 2025.",
          imageUrl: pageShots.dose.src,
          imageAlt: pageShots.dose.alt,
          href: "/grinders/professional",
        },
      ],
    },
    {
      _key: "about-image",
      _type: "imageText",
      heading: "On the bench",
      text: "Grinders are built and set on the bench in the Venice area.",
      imageUrl: pageShots.homeHero.src,
      imageAlt: pageShots.homeHero.alt,
      imagePosition: "right",
    },
  ],
};

export const sampleContact: PageDocument = {
  sample: true,
  title: "Contact us",
  introduction: "Ask about a grinder, a part, or the range. The form sends one message to Macap.",
  seo: {
    title: "Contact Macap",
    description: "Contact Macap about coffee grinders and parts.",
  },
  sections: [
    {
      _key: "contact-form",
      _type: "contactBlock",
      heading: "Send a message",
      text: "If the form is not switched on yet, use the email on this page.",
    },
  ],
};

export const sampleKnowledgeHub: PageDocument = {
  sample: true,
  title: "Knowledge",
  introduction:
    "Notes on choosing a grinder, dialling in, and burr care. Each article answers the question first.",
  seo: {
    title: "Macap knowledge base",
    description: "Guides from Macap on choosing a coffee grinder, dialling in, and care.",
  },
  sections: [
    {
      _key: "kb-hero",
      _type: "heroBanner",
      eyebrow: "",
      heading: "Knowledge",
      text: "Sample articles, so the hub can be reviewed before Macap publishes the final pieces.",
      links: [],
      imageUrl: pageShots.knowledgeHero.src,
      imageAlt: pageShots.knowledgeHero.alt,
    },
  ],
};

export const sampleGrindersIndex: PageDocument = {
  sample: true,
  title: "Grinders",
  introduction:
    "Macap coffee grinders for the home and for the bar. Choose where it will work, then the range and the model.",
  seo: {
    title: "Macap coffee grinders",
    description: "Browse Macap coffee grinders and filter by audience, line, burr size and grind type.",
  },
  sections: [],
};

export const sampleLegal: LegalPage[] = [
  {
    title: "Privacy policy",
    slug: "privacy-policy",
    effectiveDate: "2026-10-01",
    seo: {
      title: "Privacy policy",
      description: "Draft privacy policy for the Macap website.",
    },
    body: [
      text("pv0", "h2", "PLACEHOLDER"),
      text(
        "pv1",
        "normal",
        "PLACEHOLDER. This is not Macap's privacy policy. Replace it with text approved by Macap's advisers before the site launches.",
      ),
      text(
        "pv2",
        "normal",
        "The form on the contact page collects the name, email, optional phone number, topic and message you type, so Macap can reply. It is sent by email to the inbox configured for the site. Do not send card numbers or passwords.",
      ),
    ],
  },
  {
    title: "Terms and conditions",
    slug: "terms",
    effectiveDate: "2026-10-01",
    seo: {
      title: "Terms and conditions",
      description: "Draft terms for the Macap website.",
    },
    body: [
      text("tm0", "h2", "PLACEHOLDER"),
      text(
        "tm1",
        "normal",
        "PLACEHOLDER. These are not the terms of sale or use. Specifications shown while the catalogue is marked as sample content are not an offer.",
      ),
    ],
  },
  {
    title: "Cookie policy",
    slug: "cookie-policy",
    effectiveDate: "2026-10-26",
    seo: {
      title: "Cookie policy",
      description: "How the Macap website uses cookies and similar storage.",
    },
    body: [
      text("ck0", "h2", "PLACEHOLDER FOR LEGAL REVIEW"),
      text(
        "ck1",
        "normal",
        "PLACEHOLDER. This draft describes how the site is built. Have it checked before launch. It is not a finished cookie policy.",
      ),
      text("ck2", "h2", "What the site uses today"),
      text(
        "ck3",
        "normal",
        "Your choice is remembered in local storage under the name macap-cookie-consent. That is not an advertising cookie. You can change it at any time from Cookie settings in the footer.",
      ),
      text(
        "ck4",
        "normal",
        "Google Analytics 4 loads only when a measurement ID is configured. Analytics storage is denied until you accept. If you accept, Analytics may set its own cookies. Advertising storage stays off: this site does not run ads. If you reject, Analytics storage stays denied.",
      ),
      text(
        "ck5",
        "normal",
        "Vercel Web Analytics and Speed Insights are cookieless and run without a consent banner. An optional Cloudflare Turnstile check on the contact form, if switched on, may set a cookie to tell people and bots apart.",
      ),
    ],
  },
];

export const sampleShell: Shell = {
  sample: true,
  settings: {
    siteName: "Macap",
    navigation: [
      { _key: "nav-home", label: "Home grinders", href: "/grinders/home" },
      { _key: "nav-pro", label: "Professional grinders", href: "/grinders/professional" },
      { _key: "nav-knowledge", label: "Knowledge", href: "/knowledge" },
      { _key: "nav-about", label: "About", href: "/about" },
      { _key: "nav-contact", label: "Contact", href: "/contact" },
    ],
    footerNavigation: [
      { _key: "f-grinders", label: "All grinders", href: "/grinders" },
      { _key: "f-knowledge", label: "Knowledge", href: "/knowledge" },
      { _key: "f-about", label: "About", href: "/about" },
      { _key: "f-dealers", label: "Become a dealer", href: "/dealers" },
      { _key: "f-compare", label: "Compare", href: "/compare" },
      { _key: "f-contact", label: "Contact us", href: "/contact" },
    ],
    socials: [],
    email: "info@macap.it",
    phone: "+39 041 5030466",
    address: "Via Toniolo 18, 30030 Maerne di Martellago, Venice, Italy",
    organisation: {
      name: "Macap",
      legalName: "Macap SRL",
      url: "https://macap.it",
      email: "info@macap.it",
      telephone: "+39 041 5030466",
      address: "Via Toniolo 18, 30030 Maerne di Martellago, Venice, Italy",
      sameAs: [],
    },
    seo: {
      title: "Macap coffee grinders",
      description:
        "Macap designs and manufactures coffee grinders in Italy, for the home and for the bar.",
    },
  },
  collections: collectionCards,
  ranges: sampleGroups.map(({ name, slug }) => ({ name, slug })),
  legal: sampleLegal.map((page) => ({ title: page.title, slug: page.slug })),
};

export function findGrinder(slug: string): Grinder | undefined {
  return sampleGrinders.find((grinder) => grinder.slug === slug);
}
