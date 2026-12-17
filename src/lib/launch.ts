/**
 * The launch switch. Until LAUNCH_AT, macapgrinders.com shows the holding page at /holding.
 * The switch is the clock, read on each request, so nothing has to be done on the day.
 */

/** Midnight in Italy, 1 January 2027. */
export const LAUNCH_AT = Date.parse("2027-01-01T00:00:00+01:00");

export const mainOrigin = "https://macapgrinders.com";

/** Only used outside production, to test the macap.it and macapgrinders.com rules on a preview. */
export const testHostHeader = "x-launch-test-host";

const mainHosts = new Set(["macapgrinders.com", "www.macapgrinders.com"]);
const oldHosts = new Set(["macap.it", "www.macap.it"]);

type LaunchEnv = { [key: string]: string | undefined; VERCEL_ENV?: string; LAUNCH_OVERRIDE?: string };

export type LaunchState = {
  launched: boolean;
  /** A macap.it address, which always redirects to macapgrinders.com. */
  isOldSite: boolean;
  /** Show the holding page in place of the site. */
  isHolding: boolean;
};

export function launchState(
  host: string | null,
  testHost: string | null = null,
  env: LaunchEnv = process.env,
  now = Date.now(),
): LaunchState {
  const isProduction = env.VERCEL_ENV === "production";
  const override = isProduction ? undefined : env.LAUNCH_OVERRIDE;
  const name = ((!isProduction && testHost) || host || "").toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");

  const launched = override === "after" || (override !== "before" && now >= LAUNCH_AT);
  const isOldSite = oldHosts.has(name);
  const isRegional = name.endsWith(".macapgrinders.com") && !mainHosts.has(name);
  // The production *.vercel.app addresses are public, so they are held back as well.
  const isGuarded = isProduction || override === "before" || mainHosts.has(name);

  return { launched, isOldSite, isHolding: !launched && !isOldSite && !isRegional && isGuarded };
}
