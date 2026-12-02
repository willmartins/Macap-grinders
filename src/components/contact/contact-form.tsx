"use client";

import Image from "next/image";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useActionState, useEffect, useId, useState } from "react";

import { findPartner, submitContact, type ContactState } from "@/actions/contact";
import { CountryField } from "@/components/contact/country-field";
import { useEnquiryGrinder } from "@/components/contact/enquiry-context";
import { TextLink } from "@/components/site/text-link";
import { trackEvent } from "@/lib/analytics";
import { enquiryFieldErrors, enquiryRoles, readEnquiry, roleSharesWithPartner, type EnquiryGrinder } from "@/lib/enquiry";
import { grinderPath } from "@/lib/paths";

const initial: ContactState = { ok: false, message: "" };

export function ContactForm({ grinder: given }: { grinder?: EnquiryGrinder | null }) {
  const fromPage = useEnquiryGrinder();
  const grinder = given === undefined ? fromPage : given;
  const pathname = usePathname() || "/contact";
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [state, action, pending] = useActionState(submitContact, initial);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [role, setRole] = useState("");
  const [country, setCountry] = useState("");
  const [partner, setPartner] = useState<{ country: string; role: string; name: string | null } | null>(null);
  const base = useId();
  const errors = Object.keys(clientErrors).length ? clientErrors : state.fieldErrors || {};
  const partnerName =
    partner && partner.country === country && partner.role === role && roleSharesWithPartner(role) ? partner.name : null;
  const showPartner = Boolean(partnerName);

  useEffect(() => {
    if (!roleSharesWithPartner(role) || !country) return;
    let live = true;
    const requested = { country, role };
    findPartner(country).then((name) => {
      if (live) setPartner({ ...requested, name });
    });
    return () => {
      live = false;
    };
  }, [role, country]);

  useEffect(() => {
    if (!state.ok || !state.message) return;
    trackEvent({
      name: "generate_lead",
      props: { role, country, grinder: grinder?.slug || "none" },
    });
  }, [state.ok, state.message, role, country, grinder?.slug]);

  useEffect(() => {
    if (state.ok || !state.message) return;
    trackEvent({ name: "contact_form_submit", props: { status: "error" } });
  }, [state.ok, state.message]);

  if (state.ok) {
    return (
      <div role="status" className="enquiry-sent">
        <p className="type-h3 text-black">{state.message}</p>
        <p className="type-body text-grey">
          A confirmation is on its way to your inbox. If it does not arrive, check your spam folder.
        </p>
      </div>
    );
  }

  const roleError = errors.role;
  const countryError = errors.country;
  const messageError = errors.message;
  const nameError = errors.name;
  const emailError = errors.email;
  const phoneError = errors.phone;

  return (
    <form
      action={action}
      className="enquiry-form"
      noValidate
      onSubmit={(event) => {
        const form = event.currentTarget;
        const parsed = readEnquiry(new FormData(form));
        if (!parsed.success) {
          event.preventDefault();
          const fields = enquiryFieldErrors(parsed.error);
          setClientErrors(fields);
          const order = ["role", "country", "message", "name", "email", "phone"] as const;
          const first = order.find((key) => fields[key]);
          const target =
            first === "role"
              ? form.querySelector<HTMLElement>('input[name="role"]')
              : first === "country"
                ? form.querySelector<HTMLElement>('[role="combobox"]')
                : first
                  ? form.querySelector<HTMLElement>(`[name="${first}"]`)
                  : null;
          target?.focus();
          return;
        }
        setClientErrors({});
      }}
    >
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${base}-company`}>Company website</label>
        <input id={`${base}-company`} name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="source" value={grinder ? grinderPath(grinder) : pathname} />
      {grinder ? <input type="hidden" name="grinder" value={grinder.slug} /> : null}

      {grinder ? (
        <div className="enquire-machine">
          {grinder.imageUrl ? (
            <Image
              src={grinder.imageUrl}
              alt={grinder.imageAlt || ""}
              width={96}
              height={96}
              className="enquire-thumb"
            />
          ) : null}
          <p className="type-h3 text-black">{grinder.name}</p>
        </div>
      ) : null}

      <fieldset aria-describedby={roleError ? `${base}-role-error` : undefined} aria-invalid={roleError ? true : undefined}>
        <legend className="type-eyebrow text-black">What do you do?</legend>
        <div className="choice-grid">
          {enquiryRoles.map((item) => (
            <label key={item.value} className="choice">
              <input
                type="radio"
                name="role"
                value={item.value}
                checked={role === item.value}
                onChange={() => setRole(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
        {roleError ? (
          <p id={`${base}-role-error`} className="form-error">
            {roleError}
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-2">
        <label className="type-eyebrow text-black" id={`${base}-country-label`} htmlFor={`${base}-country`}>
          Where are you based?
        </label>
        <CountryField
          id={`${base}-country`}
          error={countryError}
          errorId={`${base}-country-error`}
          onChange={setCountry}
        />
        {countryError ? (
          <p id={`${base}-country-error`} className="form-error">
            {countryError}
          </p>
        ) : null}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {showPartner ? (
          <div className="partner-note">
            <p className="type-body">
              We have a partner in your country: {partnerName}. Your message below will be shared with both of us.
            </p>
            <label className="choice-check" htmlFor={`${base}-macap-only`}>
              <input id={`${base}-macap-only`} type="checkbox" name="macapOnly" value="yes" />
              Only send my message to Macap
            </label>
          </div>
        ) : null}
      </div>

      <label className="grid gap-2" htmlFor={`${base}-message`}>
        <span className="type-eyebrow text-black">Message</span>
        <textarea
          id={`${base}-message`}
          name="message"
          className="field min-h-36"
          required
          aria-invalid={messageError ? true : undefined}
          aria-describedby={messageError ? `${base}-message-error` : undefined}
        />
        {messageError ? (
          <span id={`${base}-message-error`} className="form-error">
            {messageError}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2" htmlFor={`${base}-name`}>
        <span className="type-eyebrow text-black">Your name</span>
        <input
          id={`${base}-name`}
          name="name"
          type="text"
          className="field"
          autoComplete="name"
          required
          aria-invalid={nameError ? true : undefined}
          aria-describedby={nameError ? `${base}-name-error` : undefined}
        />
        {nameError ? (
          <span id={`${base}-name-error`} className="form-error">
            {nameError}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2" htmlFor={`${base}-email`}>
        <span className="type-eyebrow text-black">Email address</span>
        <input
          id={`${base}-email`}
          name="email"
          type="email"
          className="field"
          autoComplete="email"
          required
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? `${base}-email-error` : undefined}
        />
        {emailError ? (
          <span id={`${base}-email-error`} className="form-error">
            {emailError}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2" htmlFor={`${base}-phone`}>
        <span className="type-eyebrow text-black">Phone number</span>
        <input
          id={`${base}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          className="field"
          autoComplete="tel"
          aria-invalid={phoneError ? true : undefined}
          aria-describedby={phoneError ? `${base}-phone-hint ${base}-phone-error` : `${base}-phone-hint`}
        />
        <span id={`${base}-phone-hint`} className="type-body text-grey">
          Optional. Include the country code.
        </span>
        {phoneError ? (
          <span id={`${base}-phone-error`} className="form-error">
            {phoneError}
          </span>
        ) : null}
      </label>

      <div className="grid gap-2">
        <label className="choice-check" htmlFor={`${base}-mailing`}>
          <input
            id={`${base}-mailing`}
            type="checkbox"
            name="mailingList"
            value="yes"
            aria-describedby={`${base}-mailing-hint`}
          />
          Sign up to our mailing list
        </label>
        <p id={`${base}-mailing-hint`} className="type-body text-grey">
          Occasional notes on grinders and how to look after them. Nothing from other companies.{" "}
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
        {pending ? "Sending." : "Send"}
      </button>
      {state.message && !state.ok ? (
        <p role="alert" className="type-body text-black">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
