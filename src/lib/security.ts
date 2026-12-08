/** Accept a single-slash path, mailto, tel, or an http(s) URL. Reject protocol-relative and script URLs. */
export function safeHref(value: string | null | undefined): string | null {
  if (!value) return null;
  const href = value.trim();
  if (!href || href.startsWith("//") || href.toLowerCase().startsWith("javascript:")) return null;
  if (href.startsWith("/")) return href;
  if (href.startsWith("mailto:") || href.startsWith("tel:")) return href;
  try {
    const url = new URL(href);
    if (url.protocol === "https:" || url.protocol === "http:") return href;
  } catch {
    return null;
  }
  return null;
}

/** A Sanity file on the CDN, such as the dealer information pack PDF. */
export function sanityFileUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.hostname !== "cdn.sanity.io") return null;
    if (!url.pathname.startsWith("/files/")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function telHref(phone: string): string {
  const compact = phone.replace(/[^\d+]/g, "");
  return compact ? `tel:${compact}` : "tel:";
}
