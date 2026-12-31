type RecipientEnv = {
  [key: string]: string | undefined;
  CONTACT_TO_EMAIL?: string;
  CONTACT_COPY_EMAIL?: string;
  CONTACT_COPY_UNTIL?: string;
};

function addresses(value: string | undefined): string[] {
  return (value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Who receives a website enquiry. CONTACT_TO_EMAIL can hold several addresses, separated by commas.
 * CONTACT_COPY_EMAIL also gets them until the date in CONTACT_COPY_UNTIL, such as 2027-01-15.
 * Without a valid date, no copy is sent.
 */
export function enquiryRecipients(env: RecipientEnv = process.env, now = Date.now()): string[] {
  const to = addresses(env.CONTACT_TO_EMAIL);
  if (!to.length) return [];
  const until = Date.parse(env.CONTACT_COPY_UNTIL || "");
  const copy = now < until ? addresses(env.CONTACT_COPY_EMAIL) : [];
  return [...new Set([...to, ...copy])];
}
