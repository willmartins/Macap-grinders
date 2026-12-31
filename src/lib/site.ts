import { defaultLocale } from "@/i18n/locales";
import { canonicalOrigin } from "@/lib/indexing";

export const siteName = "Macap";

export const defaultDescription =
  "Macap designs and manufactures coffee grinders in Italy, for the home and for the bar.";

/** Canonical origin for links, sitemap and Open Graph. Never a Vercel preview host. */
export function getSiteUrl(): string {
  return canonicalOrigin();
}

export const htmlLang = defaultLocale;

/** Published company details from macap.it. Editors can override the address, phone and email in Studio. */
export const publicOffice = {
  fax: "+39 041 5030477",
  legal:
    "Macap SRL. P.IVA, CF and Reg. Imprese VE 03336810274. REA VE 299890. Share capital €50,000 fully paid.",
} as const;

/**
 * Macap's legal documents, the same ones macap.it linked to. The privacy and cookie policies are
 * kept in Macap's iubenda account, so a change there shows here without a deployment.
 */
export const legalLinks = {
  privacy: "https://www.iubenda.com/privacy-policy/86747024",
  cookies: "https://www.iubenda.com/privacy-policy/86747024/cookie-policy",
  notice: "/downloads/pdf/Informativa_clienti_mktg_Landing_EN.pdf",
} as const;

/** Technical documents and marketing material for dealers, behind a login. macap.it called it "Reserved area". */
export const dealerCentreUrl = "https://drive.macap.it/index.php?lang=en";

/** Company documents on the site of Macap's parent group, Ryoma. The addresses macap.it used no longer work. */
export const companyLinks = [
  { label: "Code of ethics", href: "https://ryoma.it/en/codice-etico" },
  { label: "Company policy", href: "https://ryoma.it/en/politica-aziendale" },
  {
    label: "Sustainability report 2025 (PDF)",
    href: "https://cdn.sanity.io/files/nf6piiej/production/2e5d1933b7f21998a695a03fad891ff2d0d6c93e.pdf",
  },
] as const;

/** Open Graph locale uses an underscore. */
export const openGraphLocale = "en_GB";
