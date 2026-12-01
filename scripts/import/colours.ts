/**
 * Brings the finishes across from the previous Macap site into this project.
 *
 * The old site (Sanity project xb4mqxnu) holds each grinder's colours in a ProductColors
 * block: a name, a swatch, and a photograph of the grinder in that finish. This script
 * reads them, uploads both images into this project, and writes them to the matching
 * grinder's `colours` field. Grinders are matched on slug.
 *
 * It is idempotent. Uploaded assets are cached in .colour-assets.json so a second run
 * does not upload again, and Sanity returns the same asset for identical bytes anyway.
 *
 * Two ways to authenticate. Either set SANITY_API_WRITE_TOKEN to a token with Editor
 * permissions, or run it through the Sanity CLI, which uses your own login:
 *
 *   pnpm import:colours --dry                              a dry run, no token needed
 *   pnpm import:colours                                    with SANITY_API_WRITE_TOKEN set
 *   npx sanity exec scripts/import/colours.ts --with-user-token    with your CLI login
 *
 * A read-only token fails with: Insufficient permissions; permission "create" required.
 */
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

import { createClient } from "next-sanity";

const OLD_PROJECT = "xb4mqxnu";
const OLD_DATASET = "production";
const CACHE = ".colour-assets.json";

const dry = process.argv.includes("--dry");
const token = process.env.SANITY_API_WRITE_TOKEN;

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "u5o31ts3";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

/**
 * Under `sanity exec --with-user-token` the CLI hands us a client signed in as you, so no
 * token is needed. Otherwise fall back to SANITY_API_WRITE_TOKEN.
 */
async function connect() {
  if (token) return createClient({ projectId, dataset, apiVersion: "2026-02-01", token, useCdn: false });
  try {
    const { getCliClient } = await import("sanity/cli");
    return getCliClient({ apiVersion: "2026-02-01" });
  } catch {
    return null;
  }
}

const client = (await connect()) ?? createClient({ projectId, dataset, apiVersion: "2026-02-01", useCdn: false });
if (!token && !dry) {
  console.log("No SANITY_API_WRITE_TOKEN. Using the Sanity CLI login, if there is one.");
}

type OldColour = { name: string | null; swatch: string | null; photo: string | null };
type OldProduct = { slug: string | null; colours: OldColour[] | null };

const oldQuery = `*[_type == "product" && count(pageBuilder[_type == "ProductColors"]) > 0]{
  "slug": slug.current,
  "colours": pageBuilder[_type == "ProductColors"][0].colors[]{
    "name": title.en,
    "swatch": color.image.asset._ref,
    "photo": image.image.asset._ref
  }
}`;

const url = new URL(`https://${OLD_PROJECT}.api.sanity.io/v2023-05-03/data/query/${OLD_DATASET}`);
url.searchParams.set("query", oldQuery);
const response = await fetch(url);
if (!response.ok) {
  console.error(`The old site refused the query: ${response.status}`);
  process.exit(1);
}
const products = ((await response.json()) as { result: OldProduct[] }).result;

/** image-<hash>-<width>x<height>-<extension> is the address of the file on the CDN. */
function assetUrl(ref: string): string | null {
  const match = /^image-([0-9a-f]+)-(\d+)x(\d+)-(\w+)$/.exec(ref);
  if (!match) return null;
  const [, hash, width, height, extension] = match;
  return `https://cdn.sanity.io/images/${OLD_PROJECT}/${OLD_DATASET}/${hash}-${width}x${height}.${extension}`;
}

/** The old titles run the code into the name, for example "C04 wrinkled white (optional)". */
function parseTitle(title: string) {
  const tidy = title.split(/\s+/).join(" ").trim();
  const optional = /\(optional\)/i.test(tidy);
  const withoutFlag = tidy.replace(/\s*\(optional\)\s*/i, " ").trim();
  const match = /^(c\d+)\s+(.+)$/i.exec(withoutFlag);
  const code = match ? match[1].toUpperCase() : null;
  const rest = match ? match[2].trim() : withoutFlag;
  return { code, name: rest.charAt(0).toUpperCase() + rest.slice(1).toLowerCase(), optional };
}

const grinders = await client.fetch<Array<{ _id: string; slug: string; name: string }>>(
  `*[_type == "grinder" && language == "en-GB"]{_id, "slug": slug.current, name}`,
);
const bySlug = new Map(grinders.map((item) => [item.slug, item]));

let cache: Record<string, string> = {};
try {
  cache = JSON.parse(await readFile(CACHE, "utf8")) as Record<string, string>;
} catch {
  cache = {};
}

async function upload(source: string): Promise<string> {
  const known = cache[source];
  if (known) return known;
  const file = await fetch(source);
  if (!file.ok) throw new Error(`Could not fetch ${source}: ${file.status}`);
  const buffer = Buffer.from(await file.arrayBuffer());
  const asset = await client.assets.upload("image", buffer, { filename: source.split("/").pop() });
  cache[source] = asset._id;
  await writeFile(CACHE, `${JSON.stringify(cache, null, 1)}\n`);
  return asset._id;
}

const image = (ref: string, alt: string) => ({
  _type: "image" as const,
  asset: { _type: "reference" as const, _ref: ref },
  alt,
});

let written = 0;
const skipped: string[] = [];

for (const product of products) {
  const slug = product.slug;
  if (!slug) continue;
  const grinder = bySlug.get(slug);
  if (!grinder) {
    skipped.push(slug);
    continue;
  }
  const colours = [];
  for (const [index, colour] of (product.colours || []).entries()) {
    if (!colour.name || !colour.swatch || !colour.photo) continue;
    const swatchUrl = assetUrl(colour.swatch);
    const photoUrl = assetUrl(colour.photo);
    if (!swatchUrl || !photoUrl) continue;
    const { code, name, optional } = parseTitle(colour.name);
    const label = code ? `${code} ${name}` : name;
    colours.push({
      _type: "grinderColour",
      _key: createHash("sha1").update(`${slug}-${index}-${name}`).digest("hex").slice(0, 12),
      name,
      ...(code ? { code } : {}),
      optional,
      swatch: dry
        ? swatchUrl
        : image(await upload(swatchUrl), `Swatch of the ${label} finish.`),
      photo: dry
        ? photoUrl
        : image(await upload(photoUrl), `Macap ${grinder.name} grinder in ${label}.`),
    });
  }
  if (!colours.length) continue;
  if (dry) {
    console.log(`${grinder._id}: ${colours.length} colours`);
  } else {
    await client.patch(grinder._id).set({ colours }).commit();
    console.log(`Wrote ${colours.length} colours to ${grinder._id}.`);
  }
  written += 1;
}

if (skipped.length) console.log(`No grinder here for: ${skipped.join(", ")}.`);
console.log(dry ? `Dry run. ${written} grinders would change.` : `Done. ${written} grinders updated.`);
