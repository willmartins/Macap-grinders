/**
 * Approved fallback copy for /dealers, and the starting text for the dealersPage
 * document in Studio. Figures in the group summaries are the published wording
 * for this page. Sample grinder cards, when used, are still marked on the page.
 */
export const dealersCopy = {
  title: "Become a Macap dealer",
  introduction:
    "Commercial coffee grinders engineered and built in Venice since 1930. Request our dealer information pack to explore partnering with Macap in your market.",
  heroCtaLabel: "Request the dealer pack",
  whyPartnerHeading: "Why partner with Macap",
  whyPartnerPoints: [
    {
      _key: "venice",
      title: "Made in Venice since 1930",
      description:
        "Old craft, new thinking. Three generations of family-owned grinder manufacturing in the Venice area, trusted in cafés and roasteries worldwide.",
    },
    {
      _key: "barista",
      title: "Built for the barista",
      description:
        "Practical design and thoughtful features developed to make daily bar work easier, helping baristas stay consistent and in control through heavy queues and high-pressure service.",
    },
    {
      _key: "chapter",
      title: "A brand entering a new chapter",
      description:
        "Macap carries a long-standing reputation in Italian coffee culture and is now bringing out a new generation of modern, purpose-built commercial grinders. It is a timely moment to bring Macap into your portfolio.",
    },
    {
      _key: "range",
      title: "A clear commercial range",
      description:
        "Three focused commercial lines (Supra, Supra G Series and MI Line) that make it straightforward to specify the right grinder for every bar.",
    },
    {
      _key: "support",
      title: "Sales support, training and marketing",
      description:
        "Dedicated backing from the Macap team, including sales support, sales training, marketing materials for dealer partners, product documentation, and lead matching for official partners.",
    },
    {
      _key: "parts",
      title: "Global parts and straightforward servicing",
      description:
        "Grinders designed for fast maintenance on site (including the Fast Opening System for burr access without losing the grind setting), backed by worldwide spare parts distribution through Repa and Parts Town. Operating as Repa in some countries and Parts Town in others, it is one of the largest global parts companies, giving partners dependable stock availability, commercial terms, customer accounts and customer service.",
    },
  ],
  heroProductsHeading: "Hero commercial grinders",
  heroProductsIntro: "",
  heroProductGroups: [
    {
      _key: "supra",
      title: "Supra",
      summary:
        "Flagship commercial on-demand grinders with 68 mm (550 W, 3.8 to 4.5 g/s) or 83 mm (750 W, 5.5 to 6 g/s) flat burrs, a 3.5 inch touchscreen, Coffee Targeting System and Fast Opening System.",
      slugs: ["supra-68", "supra-83"],
      documents: ["grinder-supra-68", "grinder-supra-83"],
    },
    {
      _key: "supra-g",
      title: "Supra G Series",
      summary:
        "The Supra platform with Macap's grind-by-weight system, adding Instant Tare Technology and Smart Dose Recognition for accurate, fast dosing.",
      slugs: ["supra-68-g-series", "supra-83-g-series"],
      documents: ["grinder-supra-68-g-series", "grinder-supra-83-g-series"],
    },
    {
      _key: "mi40",
      title: "MI40 Pro",
      summary:
        "The fastest grinder in the MI Line, combining 65 mm flat burrs and a 600 W motor (3.5 to 4 g/s) with a 3.5 inch touchscreen, hands-free filter support, IP68 activation button and pull-out plate.",
      slugs: ["mi40-pro"],
      documents: ["grinder-mi40-pro"],
    },
  ],
  formHeading: "Request the dealer information pack",
  formIntroduction:
    "Tell us a bit about your business to receive the Macap dealer information pack. Our team will also follow up if there is an opportunity in your market.",
  formSubmitLabel: "Send me the dealer pack",
  dealerPackTitle: "Dealer information pack",
} as const;

type GrinderRef = { _key: string; _type: "reference"; _ref: string };

function grinderRefs(ids: readonly string[]): GrinderRef[] {
  return ids.map((id) => ({
    _key: id.replace(/^grinder-/, ""),
    _type: "reference",
    _ref: id,
  }));
}

/** Studio starting values. Grinders point at the catalogue document ids. */
export const dealersPageInitialValue = {
  title: dealersCopy.title,
  introduction: dealersCopy.introduction,
  heroCtaLabel: dealersCopy.heroCtaLabel,
  whyPartnerHeading: dealersCopy.whyPartnerHeading,
  whyPartnerPoints: dealersCopy.whyPartnerPoints.map((point) => ({ ...point })),
  heroProductsHeading: dealersCopy.heroProductsHeading,
  heroProductGroups: dealersCopy.heroProductGroups.map((group) => ({
    _key: group._key,
    title: group.title,
    summary: group.summary,
    grinders: grinderRefs(group.documents),
  })),
  formHeading: dealersCopy.formHeading,
  formIntroduction: dealersCopy.formIntroduction,
  formSubmitLabel: dealersCopy.formSubmitLabel,
  dealerPackTitle: dealersCopy.dealerPackTitle,
};
