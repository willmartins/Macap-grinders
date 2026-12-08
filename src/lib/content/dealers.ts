import { dealersCopy } from "@/lib/content/dealers-copy";
import { homeBand } from "@/lib/content/home-band";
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
    photoBand: homeBand,
    photoBandIsSample: true,
    heroProductsHeading: dealersCopy.heroProductsHeading,
    heroProductsIntro: dealersCopy.heroProductsIntro,
    featuredGrinders: cards(dealersCopy.featuredSlugs),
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
