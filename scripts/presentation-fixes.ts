/**
 * Content fixes for the client presentation, December 2026.
 *
 *   npx sanity exec scripts/presentation-fixes.ts --with-user-token
 *   npx sanity exec scripts/presentation-fixes.ts --with-user-token -- --dry
 *
 * Project u5o31ts3, dataset production (from sanity.cli.ts). Never the old project.
 *
 * Idempotent. Each change names the value it expects to find. If the field already holds the
 * new value it is skipped, and if it holds something else (an editor changed it since) it is
 * left alone and reported. The published document and any draft are patched in the same way.
 *
 * 1. Professional grinders: "Pro" is not a range. The ranges are Supra, Supra G Series and MI Line.
 * 2. Home grinders: "Studio" is not a home range. Leo is the home range.
 * 3. Dealers page: the dealersPage document does not exist, so /dealers shows the sample page.
 *    It is created from the approved copy in src/lib/content/dealers-copy.ts, with the front
 *    page's "Meet Supra" photo band copied across.
 * 4. Front page hero heading in sentence case.
 * 5. Grinder tab titles: "<Model> | Macap <description>", with the model in its own case.
 */
import { getCliClient } from "sanity/cli";

import { dealersPageInitialValue } from "../src/lib/content/dealers-copy";

const dry = process.argv.includes("--dry");
const client = getCliClient({ apiVersion: "2026-02-01" });

type Change = {
  label: string;
  /** GROQ filter for the published document. */
  find: string;
  params?: Record<string, string>;
  /** GROQ expression that reads the field, relative to the document. */
  read: string;
  /** Patch path for `set`. */
  path: string;
  before: string;
  after: string;
};

const changes: Change[] = [
  // 1. Professional grinders
  {
    label: "Professional grinders, Ranges line",
    find: `_type == "journeyPage" && slug.current == "professional"`,
    read: `sections[_key == "professional-ranges"][0].intro`,
    path: `sections[_key=="professional-ranges"].intro`,
    before: "Supra, Supra G Series and Pro.",
    after: "Supra, Supra G Series and MI Line.",
  },
  {
    label: "Professional grinders, search description",
    find: `_type == "journeyPage" && slug.current == "professional"`,
    read: `seo.description`,
    path: `seo.description`,
    before: "Macap coffee grinders for the bar: the Supra, Supra G Series and Pro ranges.",
    after: "Macap coffee grinders for the bar: the Supra, Supra G Series and MI Line ranges.",
  },

  // 2. Home grinders
  {
    label: "Home grinders, Ranges line",
    find: `_type == "journeyPage" && slug.current == "home-grinders"`,
    read: `sections[_key == "home-ranges"][0].intro`,
    path: `sections[_key=="home-ranges"].intro`,
    before: "Studio and Leo.",
    after: "The Leo range.",
  },
  {
    label: "Home grinders, search description",
    find: `_type == "journeyPage" && slug.current == "home-grinders"`,
    read: `seo.description`,
    path: `seo.description`,
    before: "Macap coffee grinders for the home: the Studio and Leo ranges.",
    after: "Macap grinders for a home counter: the Leo range of compact espresso grinders, with 55 mm stepless flat burrs.",
  },

  // 4. Front page hero
  {
    label: "Front page, hero heading",
    find: `_id == "homePage"`,
    read: `sections[_key == "home-hero"][0].heading`,
    path: `sections[_key=="home-hero"].heading`,
    before: "Coffee Grinders For Baristas & Home",
    after: "Coffee grinders for baristas and home",
  },

  // 5. Grinder tab titles
  ...(
    [
      ["leo-55", "LEO 55 | Macap home espresso grinder", "Leo 55 | Macap home espresso grinder"],
      ["leo-55-easy", "LEO 55 Easy | Macap simple home espresso grinder", "Leo 55 Easy | Macap simple home espresso grinder"],
      [
        "leo-55-touch",
        "LEO 55 Touch | Macap touchscreen home espresso grinder",
        "Leo 55 Touch | Macap touchscreen home espresso grinder",
      ],
      ["supra-68", "SUPRA 68 | Macap commercial espresso grinder", "Supra 68 | Macap commercial espresso grinder"],
      ["supra-83", "SUPRA 83 | Macap commercial espresso grinder", "Supra 83 | Macap commercial espresso grinder"],
      [
        "supra-68-g-series",
        "SUPRA 68 G Series | Grind-by-weight espresso grinder",
        "Supra 68 G Series | Macap grind-by-weight espresso grinder",
      ],
      [
        "supra-83-g-series",
        "Macap Supra 83 G Series | Grind-by-weight espresso grinder",
        "Supra 83 G Series | Macap grind-by-weight espresso grinder",
      ],
    ] as const
  ).map(
    ([slug, before, after]): Change => ({
      label: `Grinder ${slug}, tab title`,
      find: `_type == "grinder" && slug.current == $slug && language == "en-GB"`,
      params: { slug },
      read: `seo.title`,
      path: `seo.title`,
      before,
      after,
    }),
  ),
];

let warnings = 0;

async function applyChange(change: Change) {
  const ids = await client.fetch<string[]>(`*[${change.find} && !(_id in path("drafts.**"))]._id`, change.params ?? {});
  if (ids.length !== 1) {
    console.warn(`! ${change.label}: expected one published document, found ${ids.length}. Skipped.`);
    warnings += 1;
    return;
  }
  const id = ids[0];
  for (const target of [id, `drafts.${id}`]) {
    const doc = await client.fetch<{ value: unknown } | null>(`*[_id == $id][0]{ "value": ${change.read} }`, { id: target });
    if (!doc) continue; // No draft, which is the usual case.
    if (doc.value === change.after) {
      console.log(`  ${change.label} (${target}): already done.`);
      continue;
    }
    if (doc.value !== change.before) {
      console.warn(`! ${change.label} (${target}): found ${JSON.stringify(doc.value)}, not the expected value. Left alone.`);
      warnings += 1;
      continue;
    }
    console.log(`  ${change.label} (${target}): ${JSON.stringify(change.before)} -> ${JSON.stringify(change.after)}`);
    if (!dry) await client.patch(target).set({ [change.path]: change.after }).commit();
  }
}

/** 3. Creates the dealers page if it is missing, and gives it the front page's photo band. */
async function dealersPage() {
  const existing = await client.fetch<string[]>(`*[_id in ["dealersPage", "drafts.dealersPage"]]._id`);
  const band = await client.fetch<Record<string, unknown> | null>(
    `*[_id == "homePage"][0].sections[_type == "immersiveBand" && _key == "home-band"][0]`,
  );
  if (!band) {
    console.warn("! Dealers page: the front page photo band was not found. Nothing done.");
    warnings += 1;
    return;
  }
  // A field value, not an array member, so it carries no _key.
  const photoBand = Object.fromEntries(Object.entries(band).filter(([name]) => name !== "_key"));

  const featured = dealersPageInitialValue.featuredGrinders.map((item) => item._ref);
  const found = await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: featured });
  const absent = featured.filter((id) => !found.includes(id));
  if (absent.length) {
    console.warn(`! Dealers page: featured grinders missing: ${absent.join(", ")}. Nothing done.`);
    warnings += 1;
    return;
  }

  if (!existing.includes("dealersPage")) {
    console.log("  Dealers page: creating and publishing dealersPage from the approved copy, with the Meet Supra band.");
    if (!dry) {
      await client.createIfNotExists({
        _id: "dealersPage",
        _type: "dealersPage",
        ...dealersPageInitialValue,
        whyPartnerPoints: dealersPageInitialValue.whyPartnerPoints.map((point) => ({
          ...point,
          _type: "whyPartnerPoint",
        })),
        photoBand,
      });
    }
  } else {
    console.log("  Dealers page: dealersPage already exists.");
  }

  // Only adds the band where it is empty. An editor's band is never replaced.
  for (const target of ["dealersPage", "drafts.dealersPage"]) {
    if (target === "drafts.dealersPage" && !existing.includes(target)) continue;
    if (target === "dealersPage" && !existing.includes(target) && dry) continue;
    console.log(`  Dealers page (${target}): photo band set if empty.`);
    if (!dry) await client.patch(target).setIfMissing({ photoBand }).commit();
  }
}

async function main() {
  const { projectId, dataset } = client.config();
  if (projectId !== "u5o31ts3") throw new Error(`Wrong project: ${projectId}. This script is for u5o31ts3 only.`);
  console.log(`${dry ? "Dry run on" : "Patching"} ${projectId}/${dataset}.`);

  for (const change of changes) await applyChange(change);
  await dealersPage();

  console.log(warnings ? `Finished with ${warnings} warning(s). Read them above.` : "Finished.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
