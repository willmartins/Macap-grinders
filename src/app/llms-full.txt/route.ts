import { buildLlmsFull } from "@/lib/llms";
import { loadLlmsFull } from "@/sanity/lib/load";

export async function GET() {
  const notes = await loadLlmsFull("published");
  return new Response(buildLlmsFull(notes.grinders, notes.posts), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
