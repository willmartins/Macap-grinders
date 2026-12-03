import { dealersCopy } from "@/lib/content/dealers-copy";
import { sampleGrinderCards } from "@/lib/content/sample";
import type { DealersPage, GrinderCard } from "@/lib/content/types";

function cards(slugs: readonly string[]): GrinderCard[] {
  const bySlug = new Map(sampleGrinderCards().map((card) => [card.slug, card]));
  return slugs.flatMap((slug) => {
    const card = bySlug.get(slug);
    return card ? [{ ...card }] : [];
  });
}

/** Shown when the dealersPage document is not published yet. */
export function sampleDealersPage(): DealersPage {
  return {
    sample: true,
    title: dealersCopy.title,
    introduction: dealersCopy.introduction,
    heroCtaLabel: dealersCopy.heroCtaLabel,
    whyPartnerHeading: dealersCopy.whyPartnerHeading,
    whyPartnerPoints: dealersCopy.whyPartnerPoints.map((point) => ({ ...point })),
    heroProductsHeading: dealersCopy.heroProductsHeading,
    heroProductsIntro: dealersCopy.heroProductsIntro,
    heroProductGroups: dealersCopy.heroProductGroups.map((group) => ({
      _key: group._key,
      title: group.title,
      summary: group.summary,
      grinders: cards(group.slugs),
    })),
    formHeading: dealersCopy.formHeading,
    formIntroduction: dealersCopy.formIntroduction,
    formSubmitLabel: dealersCopy.formSubmitLabel,
    dealerPack: {
      url: null,
      filename: null,
      title: dealersCopy.dealerPackTitle,
    },
    seo: {
      title: dealersCopy.title,
      description: dealersCopy.introduction,
      noIndex: false,
      canonical: null,
      imageUrl: null,
    },
  };
}
