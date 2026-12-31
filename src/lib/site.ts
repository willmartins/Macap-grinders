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

/** Company documents on the site of Macap's parent group, Ryoma, as linked from macap.it. */
export const companyLinks = [
  { label: "Code of ethics", href: "https://www.ryoma.it/en/code-of-ethics/" },
  { label: "Company policy", href: "https://www.ryoma.it/en/company-policy/" },
  {
    label: "Sustainability report (PDF)",
    href: "https://www.ryoma.it/wp-content/uploads/2025/11/bilancio-sostenibilita%CC%80-2025_interactive.pdf",
  },
] as const;

/** Open Graph locale uses an underscore. */
export const openGraphLocale = "en_GB";
