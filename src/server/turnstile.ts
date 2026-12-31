import { requestHostname } from "@/lib/indexing";

type Verification = { success?: boolean; action?: string; hostname?: string };

/**
 * Checks a Cloudflare Turnstile token. The token has to come from this form on this address.
 * The check is off until TURNSTILE_SECRET_KEY is set.
 */
export async function turnstileOk(
  token: string | undefined,
  check: { action: "contact" | "dealer"; host: string | null; ip: string },
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token || token.length > 2048) return false;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: check.ip }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const result = (await response.json()) as Verification;
    const ok =
      result.success === true && result.action === check.action && result.hostname === requestHostname(check.host);
    if (!ok) console.warn("Turnstile rejected a form.", check.action);
    return ok;
  } catch (error) {
    console.error("Turnstile check failed.", error);
    return false;
  }
}
