/**
 * Serves Sanity images from cdn.sanity.io.
 * Next's image optimizer is skipped for these URLs so the browser fetches the
 * CDN directly: `auto=format`, a width from `sizes`, and no upscale past the file.
 * Crop, hotspot rect and an existing fit are left as the URL builder set them.
 */

const sanityHost = "cdn.sanity.io";

function intrinsicWidth(pathname: string): number | null {
  const file = pathname.split("/").pop() || "";
  const match = file.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i);
  if (!match) return null;
  const width = Number(match[1]);
  return width > 0 ? width : null;
}

export function responsiveSanityUrl(src: string, width: number, quality = 75): string {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }
  if (url.hostname !== sanityHost) return src;

  const limit = intrinsicWidth(url.pathname);
  const target = Math.max(1, limit ? Math.min(width, limit) : width);
  const bakedWidth = Number(url.searchParams.get("w"));
  const bakedHeight = Number(url.searchParams.get("h"));
  if (bakedWidth > 0 && bakedHeight > 0) {
    url.searchParams.set("h", String(Math.max(1, Math.round((bakedHeight / bakedWidth) * target))));
  }
  url.searchParams.set("w", String(target));
  url.searchParams.set("q", String(quality));
  url.searchParams.set("auto", "format");
  if (!url.searchParams.has("fit")) url.searchParams.set("fit", "max");
  return url.toString();
}

export default function sanityImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  return responsiveSanityUrl(src, width, quality ?? 75);
}
