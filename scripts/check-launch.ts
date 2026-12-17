/** Runs the real proxy against both sides of the launch time. `pnpm check:launch` */
import assert from "node:assert/strict";

import { NextRequest } from "next/server";

import { LAUNCH_AT } from "@/lib/launch";
import { proxy } from "@/proxy";

const before = LAUNCH_AT - 1000;
const after = LAUNCH_AT;
const env = process.env as Record<string, string | undefined>;
delete env.NEXT_PUBLIC_ALLOW_INDEXING;
env.NEXT_PUBLIC_SITE_URL = "https://macapgrinders.com";

// Sanity is not needed here, so its redirects and ranges are empty.
globalThis.fetch = async () => Response.json({ result: [] });

type Options = { vercel?: string; override?: string; testHost?: string };

async function run(now: number, url: string, { vercel = "production", override, testHost }: Options = {}) {
  Date.now = () => now;
  env.VERCEL_ENV = vercel;
  env.LAUNCH_OVERRIDE = override;
  const headers = new Headers({ host: new URL(url).host });
  if (testHost) headers.set("x-launch-test-host", testHost);
  const response = await proxy(new NextRequest(url, { headers }));
  const rewrite = response.headers.get("x-middleware-rewrite");
  return {
    status: response.status,
    location: response.headers.get("location"),
    holding: rewrite ? new URL(rewrite).pathname === "/holding" : false,
    robots: response.headers.get("x-robots-tag"),
    body: response.body ? await response.text() : "",
  };
}

async function main() {
  const main = "https://macapgrinders.com";

  // Before launch, no address on a public production host reaches the site.
  for (const host of [main, "https://www.macapgrinders.com", "https://macap-grinders.vercel.app", "https://macap-grinders-git-main-nizatto.vercel.app"]) {
    for (const path of ["/", "/grinders/supra/supra-68", "/grinders/", "/become-a-dealer", "/llms.txt", "/llms-full.txt", "/manifest.webmanifest", "/missing.php", "/opengraph-image", "/studio-tour", "/api/unknown", "/brand/macap-logo.svg"]) {
      const result = await run(before, host + path);
      assert.ok(result.holding, `${host}${path} should show the holding page`);
      assert.match(result.robots ?? "", /noindex/);
    }
  }
  // Production ignores the test switches.
  assert.ok((await run(before, main, { override: "after" })).holding);
  assert.ok((await run(before, main, { testHost: "it.macapgrinders.com" })).holding);
  // The main domain is held back even if VERCEL_ENV is missing.
  assert.ok((await run(before, main, { vercel: "" })).holding);

  assert.equal((await run(before, `${main}/sitemap.xml`)).status, 404);
  assert.doesNotMatch((await run(before, `${main}/robots.txt`)).body, /sitemap/i);
  for (const path of ["/studio", "/studio/structure", "/api/revalidate", "/api/draft-mode/enable"]) {
    assert.equal((await run(before, main + path)).holding, false, `${path} should be served`);
  }
  assert.equal((await run(before, "https://it.macapgrinders.com/about")).holding, false);
  assert.equal((await run(before, "https://preview.vercel.app/about", { vercel: "preview" })).holding, false);
  assert.ok((await run(before, "https://preview.vercel.app/about", { vercel: "preview", override: "before" })).holding);

  for (const url of ["https://macap.it/", "https://www.macap.it/en/about/", "https://macap.it/sitemap.xml", "https://macap.it/downloads/a.pdf", "https://macap.it/become-a-dealer", "https://macap.it/studio"]) {
    const result = await run(before, url);
    assert.deepEqual([result.status, result.location], [302, `${main}/`], url);
  }

  // After launch.
  const home = await run(after, main);
  assert.equal(home.holding, false);
  assert.equal(home.robots, null);
  assert.equal((await run(after, `${main}/sitemap.xml`)).status, 200);
  assert.match((await run(after, "https://macap-grinders.vercel.app/")).robots ?? "", /noindex/);
  assert.deepEqual(
    [(await run(after, `${main}/about/?a=1`)).status, (await run(after, `${main}/about/?a=1`)).location],
    [308, `${main}/about?a=1`],
  );
  assert.equal(new URL((await run(after, `${main}//evil.example/`)).location ?? main).host, "macapgrinders.com");

  const moved: Array<[string, string]> = [
    ["/", "/"],
    ["/it", "/"],
    ["/en/about/", "/about"],
    ["/prodotti/supra/supra-68/supra-68", "/grinders/supra/supra-68"],
    ["/en/products/pro-line/pro-instant/mi40-pro?utm=x", "/grinders/mi-line/mi40-pro?utm=x"],
    ["/en/knowledgehub/dialing-in-guide", "/knowledge/dialling-in-guide"],
    ["/en/products/barline/multiple-3-functions/p514", "/grinders"],
    ["/it/prodotti/linea-leo/not-in-the-map", "/grinders/leo-line"],
    ["/en/knowledgehub/not-in-the-map", "/knowledge"],
    ["/not-in-the-map.pdf", "/"],
  ];
  for (const [from, to] of moved) {
    const result = await run(after, `https://www.macap.it${from}`);
    assert.deepEqual([result.status, result.location], [301, main + to], from);
  }
  console.log("Launch rules pass.");
}

void main();
