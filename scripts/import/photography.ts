/**
 * Moves the sample photography out of the previous Macap site and into this project.
 *
 * src/lib/imagery.ts lists every photograph the site shows when Sanity has no image of
 * its own. Until now those URLs pointed at the old project's CDN, so the pages depended
 * on a project this site does not own. This uploads each file here and rewrites the URLs,
 * which is the swap AGENTS.md asks for under Images.
 *
 * It is idempotent: once imagery.ts points at this project there is nothing to do, and
 * Sanity returns the same asset for bytes it already holds.
 *
 *   npx sanity exec scripts/import/photography.ts --with-user-token
 *   npx sanity exec scripts/import/photography.ts --with-user-token -- --dry
 */
import { readFile, writeFile } from "node:fs/promises";

import { getCliClient } from "sanity/cli";

const FILE = "src/lib/imagery.ts";
const dry = process.argv.includes("--dry");
const client = getCliClient({ apiVersion: "2026-02-01" });
const { projectId, dataset } = client.config();

const source = await readFile(FILE, "utf8");

const cdnLine = /const cdn = "https:\/\/cdn\.sanity\.io\/images\/([^/]+)\/([^"]+)";/.exec(source);
if (!cdnLine) throw new Error(`Could not find the cdn constant in ${FILE}.`);
const [, fromProject, fromDataset] = cdnLine;

if (fromProject === projectId) {
  console.log(`${FILE} already points at ${projectId}. Nothing to do.`);
} else {
  const names = [...new Set([...source.matchAll(/"([0-9a-f]{40}-\d+x\d+\.[a-z0-9]+)"/g)].map((m) => m[1]))];
  console.log(`${names.length} photographs to bring over from ${fromProject}.`);

  const renamed = new Map<string, string>();
  let done = 0;
  for (const name of names) {
    done += 1;
    const from = `https://cdn.sanity.io/images/${fromProject}/${fromDataset}/${name}`;
    if (dry) {
      console.log(`[${done}/${names.length}] would upload ${name}`);
      continue;
    }
    const response = await fetch(from);
    if (!response.ok) throw new Error(`Could not fetch ${name}: ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    const asset = await client.assets.upload("image", buffer, { filename: name });
    // The stored name is the content hash, so it changes when Sanity re-encodes the file.
    const to = asset.url.split("/").pop();
    if (!to) throw new Error(`No filename came back for ${name}.`);
    renamed.set(name, to);
    console.log(`[${done}/${names.length}] ${name} -> ${to}`);
  }

  if (dry) {
    console.log("Dry run. Nothing uploaded and nothing rewritten.");
  } else {
    let rewritten = source.replace(
      cdnLine[0],
      `const cdn = "https://cdn.sanity.io/images/${projectId}/${dataset}";`,
    );
    for (const [from, to] of renamed) rewritten = rewritten.split(`"${from}"`).join(`"${to}"`);
    await writeFile(FILE, rewritten);
    console.log(`Rewrote ${FILE}. Run pnpm typecheck and pnpm lint.`);
  }
}
