import { Resend } from "resend";

import { countryName } from "@/lib/countries";
import { dealerFieldErrors, readDealerEnquiry, salesChannelLabel, type DealerEnquiryResult } from "@/lib/dealer-enquiry";
import { allowContact } from "@/lib/rate-limit";
import { loadDealers } from "@/sanity/lib/load";
import { mailingListNote, type MailingConsent } from "@/server/mailing-list";
import { enquiryRecipients } from "@/server/recipients";

const unavailable = "The form is not available yet. Email info@macap.it.";
const received = "Request received. The dealer information pack will be sent once it is ready.";
const ready = "Your dealer information pack is ready.";

async function turnstileOk(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  if (!response.ok) return false;
  const body = (await response.json()) as { success?: boolean };
  return body.success === true;
}

function pageSource(value: string): string {
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("://")) return "/dealers";
  return value;
}

export async function submitDealerEnquiry(formData: FormData, headerList: Headers): Promise<DealerEnquiryResult> {
  const parsed = readDealerEnquiry(formData);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Check the form and try again.",
      fieldErrors: dealerFieldErrors(parsed.error),
    };
  }

  if (parsed.data.companyWebsite) {
    return { ok: true, message: received, packUrl: null };
  }

  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || headerList.get("x-real-ip") || "unknown";

  if (!(await allowContact(`dealer:${ip}`))) {
    return { ok: false, message: "Too many messages. Wait a few minutes, or email info@macap.it." };
  }

  if (!(await turnstileOk(parsed.data.turnstileToken, ip))) {
    return { ok: false, message: "The check failed. Try again." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = enquiryRecipients();
  if (!apiKey || !from || !to.length) {
    return { ok: false, message: unavailable };
  }

  const data = parsed.data;
  const source = pageSource(data.source);
  const consent: MailingConsent | null = data.marketingOptIn
    ? { email: data.email, consentedAt: new Date().toISOString(), source }
    : null;
  const mailing = consent ? await mailingListNote(consent) : "Potential dealers email list: No.";
  const channels = data.channels.length ? data.channels.map(salesChannelLabel).join(", ") : "Not given";
  const macapText = [
    "DEALER INFORMATION PACK REQUEST",
    "",
    `Marketing opt-in (potential dealers email list): ${data.marketingOptIn ? "Yes" : "No"}`,
    mailing,
    "",
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Country: ${countryName(data.country)} (${data.country})`,
    `Website: ${data.website || "Not given"}`,
    `Sales channels: ${channels}`,
    "",
    data.notes || "Notes: Not given",
  ].join("\n");

  const resend = new Resend(apiKey);
  try {
    const macapMail = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: ["Dealer Information Pack request", consent ? "Potential dealers list" : ""].filter(Boolean).join(". "),
      text: macapText,
    });
    if (macapMail.error) {
      console.error("Dealer enquiry email failed.");
      return { ok: false, message: "The request was not sent. Try again, or email info@macap.it." };
    }
  } catch {
    console.error("Dealer enquiry email failed.");
    return { ok: false, message: "The request was not sent. Try again, or email info@macap.it." };
  }

  let packUrl: string | null = null;
  let packTitle: string | null = null;
  let packFilename: string | null = null;
  try {
    const page = await loadDealers("published");
    if (!page.sample && page.dealerPack.url) {
      packUrl = page.dealerPack.url;
      packTitle = page.dealerPack.title;
      packFilename = page.dealerPack.filename;
    }
  } catch {
    console.error("Dealer pack lookup failed.");
  }

  try {
    const confirmation = packUrl
      ? `Macap has your request for the dealer information pack.\n\nDownload it here:\n${packUrl}\n\nMacap SRL\ninfo@macap.it`
      : `Macap has your request for the dealer information pack. We will send the pack once it is ready, and follow up if there is an opportunity in your market.\n\nMacap SRL\ninfo@macap.it`;
    const reply = await resend.emails.send({
      from,
      to: data.email,
      subject: "Macap has your dealer pack request",
      text: confirmation,
    });
    if (reply.error) console.error("Dealer enquiry confirmation failed.");
  } catch {
    console.error("Dealer enquiry confirmation failed.");
  }

  return {
    ok: true,
    message: packUrl ? ready : received,
    packUrl,
    packTitle,
    packFilename,
  };
}
