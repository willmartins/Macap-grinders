import oldSite from "./redirects.json";

/**
 * Addresses that have moved. `redirects.json` maps every old macap.it path to its page here.
 * The choices behind it are in docs/redirects-review.csv.
 */
export const legacyRedirects: Record<string, string> = {
  ...oldSite,
  // Knowledge posts renamed in November 2026.
  "/knowledge/when-and-how-to-replace-grinder-blades": "/knowledge/when-to-replace-grinder-burrs",
  "/knowledge/how-often-should-you-change-your-grinder-burrs": "/knowledge/how-often-to-clean-an-espresso-grinder",
  "/knowledge/dialing-in-guide": "/knowledge/dialling-in-guide",
};

const byLowerCase = new Map(Object.entries(oldSite).map(([from, to]) => [from.toLowerCase(), to]));

/** Where an old macap.it path goes. A path that is not in the map goes to its nearest section. */
export function oldSiteTarget(path: string): string {
  const key = path.toLowerCase();
  const exact = byLowerCase.get(key);
  if (exact) return exact;
  const section = key.replace(/^\/(it|en)(?=\/|$)/, "");
  if (section.startsWith("/knowledgehub")) return "/knowledge";
  if (/^\/(prodotti|products|collections)(\/|$)/.test(section)) {
    if (section.includes("/supra-g-series")) return "/grinders/supra-g-series";
    if (section.includes("/supra")) return "/grinders/supra";
    if (section.includes("leo")) return "/grinders/leo-line";
    if (/\/(pro-line|linea-pro)/.test(section)) return "/grinders/professional";
    if (/\/(studio-line|linea-studio)/.test(section)) return "/grinders/leo-line";
    return "/grinders";
  }
  return "/";
}
