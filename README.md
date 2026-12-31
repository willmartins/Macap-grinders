# Macap

English website for Macap coffee grinders. Next.js App Router, Sanity Studio at `/studio`, and sample content so the pages render before the catalogue is published.

The voice for all copy is in [AGENTS.md](AGENTS.md), under Tone of voice. British English. Short sentences. Specifications first. No hype.

## What is in v1

- Logo links to `/`. Primary navigation is Home (`/home-grinders`), Professional (`/professional`) and Contact us (`/contact`).
- Home grinders use a light page with a yellow accent. Professional uses black and white. A professional grinder page uses the same black page.
- Catalogue, collections, knowledge, about, compare and legal stay out of the main navigation. They are linked from the footer and from the journeys.
- English only (`en-GB`). Every document has a language field so Italian can be added later. There is no `/it` route in this version.
- Leo stays in the range. Labo, Barline and tampers are out of scope and old URLs for them redirect to `/grinders`.

## Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Studio is at [http://localhost:3000/studio](http://localhost:3000/studio).

`pnpm typecheck`, `pnpm lint` and `pnpm build` should pass. The build runs `pnpm typegen` first. Generated query types live in `src/sanity/types.ts`. `schema.json` is local and is not committed.

## Environment

See `.env.example`.

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for links, the sitemap and Open Graph. Defaults to `https://macapgrinders.com`. Do not set a `*.vercel.app` host. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Set to `true` to allow indexing on any host. Otherwise indexing stays off. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project. Defaults to `u5o31ts3` when unset. |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset. Defaults to `production`. |
| `SANITY_API_READ_TOKEN` | Server-only read token. Required for drafts and for a private dataset. Not sent to the browser. |
| `SANITY_API_WRITE_TOKEN` | Server-only. Used by `pnpm import:content` only. |
| `SANITY_REVALIDATE_SECRET` | Shared secret for the Sanity webhook. |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Enquiry form. If any is missing, the visitor is told to email info@macap.it. The missing name is not shown. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 measurement id. Do not hard-code it. |
| `NEXT_PUBLIC_GTM_ID` | Optional GTM container. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional shared rate limit. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional bot check. Set both or neither. |

## Vercel

Create a Vercel project for this repository. Set the environment variables above for Production and Preview. `NEXT_PUBLIC_SITE_URL` is the public origin (`https://macapgrinders.com`). Preview deployments and `macap-grinders.vercel.app` must leave `NEXT_PUBLIC_ALLOW_INDEXING` unset.

Functions run in London (`lhr1`), set by `regions` in `vercel.json`. Static files stay on the CDN. The team plan includes London. If a plan excludes `lhr1`, use Frankfurt (`fra1`) instead.

## Launch

The site launches at midnight in Italy on 1 January 2027. `src/lib/launch.ts` holds the time and `src/proxy.ts` applies it on each request.

- Before launch, production shows the holding page (`/holding`) at every address, including `macap-grinders.vercel.app`. Studio and the API still work. `/sitemap.xml` is a 404. Every `macap.it` address redirects to the front page with a 302.
- After launch, production shows the site. Each `macap.it` address redirects with a 301, using `src/lib/redirects/redirects.json`. The reasons are in `docs/redirects-review.csv`.
- Preview deployments and regional subdomains of `macapgrinders.com` show the site throughout.

To test on a preview, set `LAUNCH_OVERRIDE` to `before` or `after` for that branch and redeploy. Send an `x-launch-test-host: macap.it` header to test the old-site redirects. Production ignores both. `pnpm check:launch` tests the rules.

After launch, delete `src/app/holding`, `public/holding` and the holding code in `src/proxy.ts`. Keep the `macap.it` redirects.

## Indexing

Indexing is off until the site launches on macapgrinders.com. `www.macapgrinders.com` redirects to the apex. `NEXT_PUBLIC_SITE_URL` defaults to `https://macapgrinders.com`.

A deployment may be indexed only when either:

- `NEXT_PUBLIC_ALLOW_INDEXING` is `true`, or
- `VERCEL_ENV` is `production` and the request host is the host of `NEXT_PUBLIC_SITE_URL`.

Otherwise:

- `/robots.txt` is `User-agent: *` and `Disallow: /`, with no sitemap line.
- Every response from the proxy sends `X-Robots-Tag: noindex, nofollow`.
- Page metadata sets `noindex, nofollow`.

Canonical URLs, the sitemap and Open Graph use `NEXT_PUBLIC_SITE_URL`. They do not use the Vercel host. When indexing is allowed, `robots.txt` allows `/`, blocks `/studio` and `/api`, and points at the sitemap. A discontinued grinder stays `noindex` even then.

Vercel Web Analytics and Speed Insights are cookieless and load on the public site. Enable them on the Vercel project.

## Sanity

Agent skills for Sanity, content modelling, SEO and experimentation live in `.agents/skills`, pinned in `skills-lock.json`. The audit is `docs/sanity-seo-aio-audit.md`. Schema changes still need `sanity schema deploy` before Studio in the cloud sees them. Do not use the old project `xb4mqxnu`.

CORS origins to add in the Sanity project: `http://localhost:3000`, the production origin, and `https://*.vercel.app` if editors use preview deployments. Studio is embedded, so the site origin must be allowed.

The dataset can stay private. The read token stays on the server. Presentation uses `/api/draft-mode/enable`. A browser token is not configured.

### Webhook

Create a Sanity webhook for the production dataset:

- URL: `https://<your-host>/api/revalidate`
- Trigger on create, update and delete.
- Secret: the same value as `SANITY_REVALIDATE_SECRET`.
- Projection:

```groq
{ _type, "slug": slug.current, "tags": [_type, _type + ":" + coalesce(slug.current, _id)] }
```

The route checks the signature and calls `revalidateTag(tag, { expire: 0 })`. Published pages also listen through Sanity Live. The cache life is one minute (`src/sanity/lib/cache.ts`), so a published change appears within about a minute without either.

### Redirects

Old Macap URLs are mapped in `src/lib/redirects/legacy.ts` and applied in `src/proxy.ts`. Editors can add more as `redirect` documents. Those are read with a short memory cache of about 15 seconds, because the proxy does not use the Next data cache. A Sanity redirect can take that long to appear.

### Import

`data/seed/example.json` is one group, one grinder and one article. It is not the catalogue.

```bash
SANITY_API_WRITE_TOKEN=... pnpm import:content
```

The script replaces documents with the same `_id`. It does not fetch the old site.

## Content fallback

If a document or list is missing, empty, or the API is unreachable, the page renders the sample in `src/lib/content/sample.ts` and shows: "Sample content. This is not the final Macap catalogue."

Supra 68 uses figures published on macap.it. Other models are sample figures. Confirm them before launch. Sample photographs are real Macap pictures from the previous site, listed in `src/lib/imagery.ts`, and served from `cdn.sanity.io` until they are copied into project `u5o31ts3`.

## Routes

| Path | Document |
| --- | --- |
| `/` | `homePage` |
| `/home-grinders` | `journeyPage` slug `home-grinders` |
| `/professional` | `journeyPage` slug `professional` |
| `/contact` | `contactPage` |
| `/about` | `aboutPage` |
| `/grinders` | `grindersIndexPage` plus every `grinder` |
| `/grinders/[slug]` | `grinder` |
| `/collections/[slug]` | `grinderCollection` |
| `/compare?m=a,b` | two or three grinders |
| `/knowledge` | `knowledgeHubPage` |
| `/knowledge/[slug]` | `kbPost` |
| `/knowledge/topic/[slug]` | `kbTopic` |
| `/legal/[slug]` | `legalPage` |
| `/studio` | Sanity Studio |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt` | generated |

Filters on `/grinders` are `audience`, `group`, `burr`, `grind` and `status`. Discontinued grinders are hidden unless a status is chosen. They are `noindex` and they are left out of the sitemap.

## Analytics

Events are sent to Vercel custom events always. They are sent to GA4 only after the visitor accepts analytics. If GTM is configured, the same event is pushed to `dataLayer`.

| Event | When | Properties |
| --- | --- | --- |
| `generate_lead` | Enquiry sent | `role`, `country` (ISO code), `grinder` (slug, or `none`) |
| `contact_form_submit` | Enquiry failed after it reached the server | `status`: `error` |
| `compare_tool_used` | Compare page with at least two models | `models` (comma-separated slugs), `count` |
| `grinder_viewed` | Grinder page | `slug`, `name`, `audience` |
| `journey_step_click` | A link on the Home or Professional journey | `journey`, `step`, `href` |
| `grinder_filter` | Show grinders is used | `audience`, `group`, `burr`, `grind`, `status` |
| `catalogue_download` | A catalogue or PDF link | `slug`, `label` |
| `outbound_click` | A link to another site | `href` |
| `contact_click` | `mailto:` or `tel:` | `kind` (`email` or `phone`), `href` |

### Cookie consent

Google Consent Mode v2 defaults to denied for analytics and ads storage before any tag runs. The choice is stored in `localStorage` under `macap-cookie-consent` (`granted` or `denied`). Accepting turns on `analytics_storage` only. Ads storage stays denied. Rejecting keeps analytics denied. Cookie settings in the footer opens the choice again. The privacy and cookie policies are in Macap's iubenda account, linked from `legalLinks` in `src/lib/site.ts`.

Vercel Analytics and Speed Insights do not use cookies and are not gated on consent.

If both `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_GTM_ID` are set, use only one of them to send page views. Otherwise GA4 is counted twice.

## Design

- Colours: White `#FFFFFF` on Home, Black `#000000` on Professional, Signal `#FFC600` (Pantone 7548 C) as trim only. The named neutrals are Steel `#5C5C5C`, Alloy `#E4E4E4` and Ash `#A3A3A3`. See `docs/design-plan.md`.
- Type: Schibsted Grotesk on `--font-macap` stands in for Aristotelica (display), Graphik (interface) and Neue Haas Grotesk (reading) until those licences arrive. Labels are sentence case in that face. The wordmark is drawn in the logo SVG, not set in type.
- Model pages lead with a full-bleed photograph and the burr, motor, output and hopper figures, then engineering, burrs, motor, control and the specification table.
- Motion is one load moment on the home split: the two lines settle and the yellow seam appears. It is off when the visitor asks for reduced motion. A grinder card still answers the pointer.
- Logos in `public/brand/` are the official V12 artwork. `macap-logo.svg` is the wordmark and mark. `macap-icon.svg` is the mark alone. White files use the same geometry with `fill="#fff"`. Inline the artwork with `currentColor`. Favicons, the Apple touch icon and the manifest icons are the mark on a black tile.

## Security

- Enquiry form: Zod validation, a honeypot field, five messages in ten minutes, optional Turnstile. A filled honeypot returns the success message and sends nothing. The distributor's email address is read on the server and is not sent to the browser.
- Security headers include `nosniff`, a referrer policy, a permissions policy, HSTS and a Content-Security-Policy. The policy allows Studio, Analytics, Turnstile and YouTube. Tighten the host list once production is fixed.
- Redirect targets must be a single-slash path or an `http`/`https` URL.
- Do not commit `.env`, `.env.local` or tokens.

## Still needed

- Vercel project and the environment variables above.
- Sanity read token, write token and revalidate secret. CORS origins.
- Resend domain and the contact inbox. Macap adds distributors in Sanity when the list is ready. There is no mailing-list provider yet. A sign-up is flagged on the Macap enquiry email.
- GA4 measurement id, if Macap still wants Google Analytics.
- Licensed typefaces from V12.
- Real catalogue copy, photography.
