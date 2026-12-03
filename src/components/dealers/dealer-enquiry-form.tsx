"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";

import { CountryField } from "@/components/contact/country-field";
import { TextLink } from "@/components/site/text-link";
import { trackEvent } from "@/lib/analytics";
import {
  dealerFieldErrors,
  dealerPackDownload,
  readDealerEnquiry,
  salesChannels,
  type DealerEnquiryResult,
} from "@/lib/dealer-enquiry";

const fieldOrder = ["name", "company", "email", "country", "website", "channels", "notes"] as const;

export function DealerEnquiryForm({
  submitLabel,
  initialSent = false,
  initialNotice = "",
}: {
  submitLabel: string;
  initialSent?: boolean;
  initialNotice?: string;
}) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const base = useId();
  const statusRef = useRef<HTMLHeadingElement>(null);
  const [pending, setPending] = useState(false);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<DealerEnquiryResult | null>(
    initialSent
      ? {
          ok: true,
          message: "Request received. The dealer information pack will be sent once it is ready.",
        }
      : null,
  );
  const [country, setCountry] = useState("");
  const [marketing, setMarketing] = useState(false);
  const errors = Object.keys(clientErrors).length ? clientErrors : result?.fieldErrors || {};
  const packUrl = dealerPackDownload(result?.packUrl);

  useEffect(() => {
    if (!result?.ok) return;
    statusRef.current?.focus();
  }, [result]);

  useEffect(() => {
    if (!result?.ok || initialSent) return;
    trackEvent({
      name: "dealer_pack_request",
      props: { country: country || "unset", marketing: marketing ? "yes" : "no" },
    });
  }, [result, country, marketing, initialSent]);

  if (result?.ok) {
    return (
      <div className="enquiry-sent">
        <h3 ref={statusRef} tabIndex={-1} className="type-h3 text-black outline-none">
          Request received.
        </h3>
        {packUrl ? (
          <>
            <p role="status" className="type-body text-grey">
              Your dealer information pack is ready to download. A copy of this link is also on its way to your inbox.
            </p>
            <p className="mt-2">
              <a href={packUrl} className="btn" download={result.packFilename || undefined}>
                {result.packTitle || "Download the dealer pack"}
              </a>
            </p>
          </>
        ) : (
          <p role="status" className="type-body text-grey">
            We have your details. The dealer information pack will be sent once it is ready. Our team will also follow
            up if there is an opportunity in your market.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      action="/api/dealer-enquiry"
      method="post"
      className="enquiry-form"
      noValidate
      onSubmit={(event) => {
        const form = event.currentTarget;
        const parsed = readDealerEnquiry(new FormData(form));
        if (!parsed.success) {
          event.preventDefault();
          const fields = dealerFieldErrors(parsed.error);
          setClientErrors(fields);
          const first = fieldOrder.find((key) => fields[key]);
          const target =
            first === "country"
              ? form.querySelector<HTMLElement>('[role="combobox"]')
              : first === "channels"
                ? form.querySelector<HTMLElement>('input[name="channels"]')
                : first
                  ? form.querySelector<HTMLElement>(`[name="${first}"]`)
                  : null;
          target?.focus();
          return;
        }
        event.preventDefault();
        setClientErrors({});
        setPending(true);
        const body = new FormData(form);
        fetch("/api/dealer-enquiry", {
          method: "POST",
          body,
          headers: { accept: "application/json" },
        })
          .then(async (response) => {
            const payload = (await response.json()) as DealerEnquiryResult;
            setResult(payload);
          })
          .catch(() => {
            setResult({
              ok: false,
              message: "The request was not sent. Try again, or email info@macap.it.",
            });
          })
          .finally(() => setPending(false));
      }}
    >
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${base}-company-website`}>Company website</label>
        <input id={`${base}-company-website`} name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="source" value="/dealers" />

      <label className="grid gap-2" htmlFor={`${base}-name`}>
        <span className="type-eyebrow text-black">Full name</span>
        <input
          id={`${base}-name`}
          name="name"
          type="text"
          className="field"
          autoComplete="name"
          required
          maxLength={100}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? `${base}-name-error` : undefined}
        />
        {errors.name ? (
          <span id={`${base}-name-error`} className="form-error">
            {errors.name}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2" htmlFor={`${base}-company`}>
        <span className="type-eyebrow text-black">Company name</span>
        <input
          id={`${base}-company`}
          name="company"
          type="text"
          className="field"
          autoComplete="organization"
          required
          maxLength={160}
          aria-invalid={errors.company ? true : undefined}
          aria-describedby={errors.company ? `${base}-company-error` : undefined}
        />
        {errors.company ? (
          <span id={`${base}-company-error`} className="form-error">
            {errors.company}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2" htmlFor={`${base}-email`}>
        <span className="type-eyebrow text-black">Work email</span>
        <input
          id={`${base}-email`}
          name="email"
          type="email"
          className="field"
          autoComplete="email"
          required
          maxLength={120}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${base}-email-error` : undefined}
        />
        {errors.email ? (
          <span id={`${base}-email-error`} className="form-error">
            {errors.email}
          </span>
        ) : null}
      </label>

      <div className="grid gap-2">
        <label className="type-eyebrow text-black" htmlFor={`${base}-country`}>
          Country or region
        </label>
        <CountryField
          id={`${base}-country`}
          error={errors.country}
          errorId={`${base}-country-error`}
          onChange={setCountry}
        />
        {errors.country ? (
          <p id={`${base}-country-error`} className="form-error">
            {errors.country}
          </p>
        ) : null}
      </div>

      <label className="grid gap-2" htmlFor={`${base}-website`}>
        <span className="type-eyebrow text-black">Website</span>
        <input
          id={`${base}-website`}
          name="website"
          type="url"
          inputMode="url"
          className="field"
          autoComplete="url"
          maxLength={200}
          aria-invalid={errors.website ? true : undefined}
          aria-describedby={errors.website ? `${base}-website-hint ${base}-website-error` : `${base}-website-hint`}
        />
        <span id={`${base}-website-hint`} className="type-body text-grey">
          Optional. Include https://.
        </span>
        {errors.website ? (
          <span id={`${base}-website-error`} className="form-error">
            {errors.website}
          </span>
        ) : null}
      </label>

      <fieldset
        aria-describedby={errors.channels ? `${base}-channels-error` : `${base}-channels-hint`}
        aria-invalid={errors.channels ? true : undefined}
      >
        <legend className="type-eyebrow text-black">Sales channels</legend>
        <p id={`${base}-channels-hint`} className="type-body text-grey">
          Optional. Choose every channel you sell through.
        </p>
        <div className="choice-grid sm:grid-cols-2">
          {salesChannels.map((item) => (
            <label key={item.value} className="choice">
              <input type="checkbox" name="channels" value={item.value} />
              {item.label}
            </label>
          ))}
        </div>
        {errors.channels ? (
          <p id={`${base}-channels-error`} className="form-error">
            {errors.channels}
          </p>
        ) : null}
      </fieldset>

      <label className="grid gap-2" htmlFor={`${base}-notes`}>
        <span className="type-eyebrow text-black">Target market or notes</span>
        <textarea
          id={`${base}-notes`}
          name="notes"
          className="field min-h-36"
          maxLength={4000}
          aria-invalid={errors.notes ? true : undefined}
          aria-describedby={errors.notes ? `${base}-notes-hint ${base}-notes-error` : `${base}-notes-hint`}
        />
        <span id={`${base}-notes-hint`} className="type-body text-grey">
          Optional. The market you cover, and anything we should know.
        </span>
        {errors.notes ? (
          <span id={`${base}-notes-error`} className="form-error">
            {errors.notes}
          </span>
        ) : null}
      </label>

      <div className="grid gap-2">
        <label className="choice-check" htmlFor={`${base}-marketing`}>
          <input
            id={`${base}-marketing`}
            type="checkbox"
            name="marketingOptIn"
            value="yes"
            aria-describedby={`${base}-marketing-hint`}
            onChange={(event) => setMarketing(event.target.checked)}
          />
          Add me to the potential dealers email list
        </label>
        <p id={`${base}-marketing-hint`} className="type-body text-grey">
          Optional. Occasional notes for businesses considering a Macap dealership. Nothing from other companies.{" "}
          <TextLink href="/legal/privacy-policy" className="font-semibold text-black link-underline">
            Privacy policy
          </TextLink>
        </p>
      </div>

      {siteKey ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
          <div className="cf-turnstile" data-sitekey={siteKey} />
        </>
      ) : null}

      <div className="sr-only" aria-live="polite">
        {Object.keys(clientErrors).length ? "Check the form and try again." : ""}
      </div>
      <button type="submit" className="btn w-fit" disabled={pending}>
        {pending ? "Sending." : submitLabel}
      </button>
      {initialNotice || (result?.message && !result.ok) ? (
        <p role="alert" className="type-body text-black">
          {result?.message && !result.ok ? result.message : initialNotice}
        </p>
      ) : null}
    </form>
  );
}
