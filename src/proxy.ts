import { NextResponse, type NextRequest } from "next/server";

import { holdingPage } from "@/app/holding/html";
import { isIndexingAllowed } from "@/lib/indexing";
import { launchState, mainOrigin, testHostHeader } from "@/lib/launch";
import { legacyRedirects, oldSiteTarget } from "@/lib/redirects/legacy";
import { safeHref } from "@/lib/security";
import { client } from "@/sanity/lib/client";
import { legalLinks } from "@/lib/site";

type SanityRedirect = { source?: string; destination?: string; permanent?: boolean };
type GrinderRange = { slug?: string; range?: string };

/**
 * Proves to Google Search Console that macap.it is ours. Google checks it again from time to
 * time, so the file in /public and this exemption have to stay. macap.it must answer with the
 * file itself, not a redirect.
 */
const googleVerificationPath = "/googlecb3ccded9f8a8e70.html";

const TTL_MS = 15_000;
let cached: { at: number; rows: SanityRedirect[] } | null = null;
let rangesCached: { at: number; map: Map<string, string> } | null = null;

/**
 * Addresses from before the /grinders restructure (November 2026). The audience pages and
 * collections moved under /grinders. A grinder moved under its range, which needs Sanity.
 */
function movedPath(path: string): string | null {
  if (path === "/home-grinders") return "/grinders/home";
  if (path === "/professional") return "/grinders/professional";
  const collection = path.match(/^\/collections\/([a-z0-9-]+)$/);
  if (collection) return `/grinders/${collection[1]}`;
  return null;
}

/** Grinder slug to range slug, for old /grinders/<model> addresses. */
async function grinderRanges(): Promise<Map<string, string>> {
  const now = Date.now();
  if (rangesCached && now - rangesCached.at < TTL_MS) return rangesCached.map;
  try {
    const rows = await client.withConfig({ useCdn: false }).fetch<GrinderRange[]>(
      `*[_type == "grinder" && defined(group)]{ "slug": slug.current, "range": group->slug.current }`,
    );
    const map = new Map<string, string>();
    for (const row of Array.isArray(rows) ? rows : []) {
      if (row.slug && row.range) map.set(row.slug, row.range);
    }
    rangesCached = { at: now, map };
    return map;
  } catch (error) {
    console.error("Macap grinder ranges", error);
    return rangesCached?.map || new Map();
  }
}

function normalise(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

async function sanityRedirects(): Promise<SanityRedirect[]> {
  const now = Date.now();
  if (cached && now - cached.at < TTL_MS) return cached.rows;
  try {
    const rows = await client.withConfig({ useCdn: false }).fetch<SanityRedirect[]>(
      `*[_type == "redirect" && isEnabled != false]{ source, destination, permanent }`,
    );
    cached = { at: now, rows: Array.isArray(rows) ? rows : [] };
    return cached.rows;
  } catch (error) {
    console.error("Macap redirects", error);
    return cached?.rows || [];
  }
}

function withRobots(response: NextResponse, request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!isIndexingAllowed(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

/** Every macap.it address goes to macapgrinders.com: the front page before launch, its own page after. */
function oldSiteRedirect(request: NextRequest, path: string, launched: boolean) {
  if (!launched) {
    return NextResponse.redirect(`${mainOrigin}/`, { status: 302, headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.redirect(`${mainOrigin}${oldSiteTarget(path)}${request.nextUrl.search}`, 301);
}

/** Before launch. Only Studio and the API are served. All other addresses show the holding page. */
function holdingResponse(path: string) {
  const headers = { "X-Robots-Tag": "noindex" };
  if (path === "/sitemap.xml") {
    return new NextResponse("Not found", { status: 404, headers });
  }
  if (path === "/robots.txt") {
    // Crawling is allowed so that search engines can read the noindex header. No sitemap is listed.
    return new NextResponse("User-agent: *\nAllow: /\nDisallow: /studio\nDisallow: /api\n", {
      headers: { ...headers, "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  // Named one by one, because an unknown address here would show the new site's own 404 page.
  if (/^\/(_next|studio|api\/(revalidate|draft-mode|dealer-enquiry))(\/|$)/.test(path)) {
    return NextResponse.next({ headers });
  }
  // Returned here, not rewritten to /holding. Vercel can treat a rewrite as a call to another site and fail.
  return holdingPage();
}

export async function proxy(request: NextRequest) {
  const path = normalise(request.nextUrl.pathname);

  const launch = launchState(request.headers.get("host"), request.headers.get(testHostHeader));
  if (launch.isOldSite && request.nextUrl.pathname === googleVerificationPath) return NextResponse.next();
  if (launch.isOldSite) return oldSiteRedirect(request, path, launch.launched);
  if (launch.isHolding) return holdingResponse(path);

  if (path !== request.nextUrl.pathname) {
    const url = new URL(request.url);
    url.pathname = path;
    return withRobots(NextResponse.redirect(url, 308), request);
  }

  if (path.startsWith("/api") || path.startsWith("/studio") || path === "/robots.txt" || path === "/sitemap.xml") {
    return withRobots(NextResponse.next(), request);
  }
  // Files, such as /brand/macap-logo.svg and /llms.txt.
  if (path.includes(".")) return NextResponse.next();

  const moved = movedPath(path);
  if (moved) {
    return withRobots(NextResponse.redirect(new URL(moved + request.nextUrl.search, request.url), 301), request);
  }

  const shortGrinder = path.match(/^\/grinders\/([a-z0-9-]+)$/);
  if (shortGrinder && shortGrinder[1] !== "home" && shortGrinder[1] !== "professional") {
    const ranges = await grinderRanges();
    const range = ranges.get(shortGrinder[1]);
    // A range's own address is never redirected, even if a model shares its slug.
    const isRange = [...ranges.values()].includes(shortGrinder[1]);
    if (range && !isRange) {
      return withRobots(
        NextResponse.redirect(new URL(`/grinders/${range}/${shortGrinder[1]}${request.nextUrl.search}`, request.url), 301),
        request,
      );
    }
  }

  // Temporary, so Macap can publish its own policy page here later. Remove the line for that page then.
  const legal =
    path === "/legal/privacy-policy" ? legalLinks.privacy : path === "/legal/cookie-policy" ? legalLinks.cookies : null;
  if (legal) return withRobots(NextResponse.redirect(legal, 302), request);

  const legacy = legacyRedirects[path];
  const legacyTarget = safeHref(legacy);
  if (legacyTarget && legacyTarget !== path) {
    return withRobots(NextResponse.redirect(new URL(legacyTarget, request.url), 301), request);
  }

  const rows = await sanityRedirects();
  const match = rows.find((row) => normalise(row.source || "") === path);
  const destination = safeHref(match?.destination);
  if (destination && destination !== path) {
    return withRobots(
      NextResponse.redirect(new URL(destination, request.url), match?.permanent === false ? 302 : 301),
      request,
    );
  }

  return withRobots(NextResponse.next(), request);
}

export const config = {
  // Files are included, because an old macap.it PDF has to redirect and a missing file must not show the site early.
  matcher: ["/((?!_next/static|_next/image|holding/).*)"],
};
