<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Macap website

Nizatto policy for this repository. Version 1.1, October 2026. British English in the interface, comments, docs and commit messages. Code identifiers stay in the spelling the framework uses.

## Project

- Next.js App Router and React Server Components. TypeScript strict. No `any` unless a comment says why.
- pnpm only.
- Sanity, with typed GROQ via Sanity TypeGen. Run `pnpm typegen` after a schema or query change and commit `src/sanity/types.ts`.
- English (`en-GB`) only in v1. Documents already have `language`. Italian later is document-level internationalisation and routes under `/it`. Do not add Italian content or routes now.
- Primary navigation is Home grinders, Professional grinders, Knowledge, About and the Contact button. The logo links to `/`. The grinders index, ranges, collections and legal stay in the footer and in the pages.
- Site structure is in `MODULES.md` under Site structure. Grinders sit under their range: `/grinders/<range>/<model>`. Build addresses with `src/lib/paths.ts`.
- Leo stays. Labo, Barline and tampers do not.
- Page sections are registered in `MODULES.md`. One name in code and in Studio.
- Sample content is allowed so pages render without Sanity. Label it. Do not present sample specifications as final.
- After a change, run `pnpm typecheck` and `pnpm lint`.

## Sanity Agent Toolkit

Before any Sanity, schema, GROQ, SEO, content-model or experimentation work, read the matching skill in `.agents/skills` and the reference it points to:

- `.agents/skills/sanity-best-practices` for schema, GROQ, TypeGen, Visual Editing, images, Portable Text, Studio and Next.js.
- `.agents/skills/content-modeling-best-practices` for references, embedding, taxonomies and separation of concerns.
- `.agents/skills/seo-aeo-best-practices` for metadata, sitemaps, JSON-LD, hreflang and answer-engine content.
- `.agents/skills/content-experimentation-best-practices` before any test. There is no live experiment. Do not assign visitors to a variant.

The skills are pinned to `sanity-io/agent-toolkit` commit `571a2d077554bd1272f31c345ecb7719889e7957` (`skills-lock.json` field `ref`). Cursor reads them from `.agents/skills`. The Sanity MCP server is `.cursor/mcp.json` (`https://mcp.sanity.io`, OAuth, no token in the repo).

To update the skills:

```bash
npx skills add sanity-io/agent-toolkit --skill sanity-best-practices --skill content-modeling-best-practices --skill seo-aeo-best-practices --skill content-experimentation-best-practices --agent cursor --copy -y
git ls-remote https://github.com/sanity-io/agent-toolkit.git HEAD
```

Write the new commit into `skills-lock.json` `ref` and into this section. Do not float on `main`.

If the Sanity MCP server is connected, use `list_sanity_rules` and `get_sanity_rules` as well as the local files. Do not query or write to the old project `xb4mqxnu`. After a schema change, say that `sanity schema deploy` is still required. Do not delete a schema or existing content without flagging it first.

## Tone of voice

Confident, warm and precise. Write like Macap's own Supra launch copy: say what the grinder does for the person using it, then back it with the figure. Personality is welcome. Every claim must be true. British English.

Lead with the result, then the proof. "Grind a 16 g shot in under three seconds." "Macap has made coffee grinders in the Venice area since 1930."

Give copy rhythm. Vary sentence length and read it aloud. Features listed one after another are a list, not a paragraph.

Write for the page, not the field. Each section has one job, so do not repeat what the section beside it already shows. On a grinder page the Hero already shows burrs, motor, output and hopper, and the specification table holds the rest.

A closing line that lands is good once. Do not end every paragraph or card on a payoff.

Show the benefit, do not label it. "Easy" says nothing. A Macap grinder is one the barista can depend on: it keeps up, it adds no friction to the workflow, and it does what the barista needs exceptionally well. Say which feature does that and how.

Do not lean on one scene, such as the morning rush, across pages.

Answer with what is true. Do not tell the reader what Macap does not publish.

Do not make claims the figures cannot support, such as "unbeatable" or "the future of".

No em dashes in user-facing copy, including buttons, errors, empty states, legal placeholders and sample text.

### Grinder pages

- Hero line: one line under the wordmark. The promise, not the specification.
- Overview heading: the model name and one short line on its character, such as "The Supra 68. Dependable, service after service." Do not reuse the words of the hero line or of the text's first sentence.
- Overview text: makes the case for this grinder. Open with who it is built for and what it is, then two key features, each named and tied to what it does for the user. Plain and direct: no staged scenes, no clever lines, no closing payoff. Do not point to another model. A G Series grinder may say once that it shares the burrs and motor of its Supra.
- Short description: shown on the compare cards beside other models, so it says what sets this one apart.
- Feature cards: order them by what matters most to the buyer. On a Supra, the Coffee Targeting System, the Fast Opening System and the interface come before the fork and the hopper.
- G Series grinders have a built-in weighing scale. Do not say where the scale sits.
- The MI line offers very capable grinders in a smaller footprint and package.
- Questions: three, at most five. What a buyer asks about this model: speed, cleaning, noise, options. Not comparisons, which the compare section handles. The one exception is a direct variant: Supra 68 and Supra 68 G Series, Supra 83 and Supra 83 G Series, MI40 and MI40 Pro, Leo 55 and Leo 55 Touch, Leo 55 Easy and Leo 55 Essential.

Mark unfinished legal and company history as PLACEHOLDER. Mark unpublished specifications as sample figures.

This applies to sample content, microcopy, journey pages, Studio descriptions and anything an editor will copy.

## Links

A link that is not a button ends with an arrow. Use `TextLink` in `src/components/site/text-link.tsx`. The glyph matches `.btn` (`→`), is `aria-hidden`, stays on the same line as the last word, and nudges on hover. The nudge is off when the visitor prefers reduced motion. An `http` or `https` address uses `↗` and opens in a new tab. Email and phone keep `→`.

Do not add that arrow to a button (`.btn` already draws one), the header navigation, the logo, breadcrumbs, the skip link, or a grinder card. A grinder card is one link, and `View model` already carries the arrow.

## Studio

Plain titles and descriptions. Validate required fields. Singletons stay pinned. Do not offer duplicate or delete on a singleton.

## SEO

`generateMetadata` on every route, from Sanity, with a fallback. JSON-LD for the organisation, website, products, articles, FAQs, breadcrumbs and collections. No invented prices. Real HTML specification tables. An answer-first introduction on grinders and articles. Canonical URLs and `en-GB` hreflang. Discontinued grinders are `noindex` and stay out of the sitemap.

## Images

`next/image` and the Sanity image URL builder. Alt text is required when an image is set. No AI-generated images. Use the official logo in `public/brand/`. Inline it with `currentColor`.

Sample photography is real Macap photography from the previous site, listed in `src/lib/imagery.ts`. Swap the URLs there when the files move into the new Sanity project. Do not use a portrait or a frame with Italian words set in the picture. An empty frame ("Photography to follow") is only for a grinder that has no chosen photograph.

## Security

Validate input. Rate-limit the contact form. Security headers on responses. Least privilege: the read token stays on the server, and there is no browser token. Never commit secrets or `.env` files. `.env.example` only.

## Cache

Loaders that call `sanityFetch` are marked `use cache`. Draft mode is read outside that boundary. Revalidate with `revalidateTag(tag, { expire: 0 })`. Published content is checked again after a minute (`src/sanity/lib/cache.ts`). Sanity Live and the webhook only make it quicker.
