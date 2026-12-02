import { isIndexingAllowed } from "@/lib/indexing";
import { getSiteUrl } from "@/lib/site";

const privatePaths = ["/studio", "/api", "/design-system"];

/**
 * A named agent does not inherit the `*` group, so each one repeats the same rules.
 * These are allowed only once indexing is on. While it is off, every agent is disallowed.
 */
const publicAgents = [
  "*",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

function publicRobots(sitemap: string): string[] {
  const groups = publicAgents.flatMap((agent) => [
    `User-agent: ${agent}`,
    "Allow: /",
    ...privatePaths.map((path) => `Disallow: ${path}`),
    "",
  ]);
  return [...groups, `Sitemap: ${sitemap}`, ""];
}

export async function GET(request: Request) {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  const allow = isIndexingAllowed(host);
  const lines = allow
    ? publicRobots(new URL("/sitemap.xml", getSiteUrl()).toString())
    : ["User-agent: *", "Disallow: /", ""];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
      Vary: "Host",
    },
  });
}
