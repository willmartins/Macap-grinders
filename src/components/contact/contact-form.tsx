"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";

import { submitContact, type ContactState } from "@/actions/contact";
import { CountryField } from "@/components/contact/country-field";
import { useEnquiryGrinder } from "@/components/contact/enquiry-context";
import { TextLink } from "@/components/site/text-link";
import { Turnstile } from "@/components/site/turnstile";
import { trackEvent } from "@/lib/analytics";
import { enquiryFieldErrors, enquiryRoles, readEnquiry, type EnquiryGrinder } from "@/lib/enquiry";
import { grinderPath } from "@/lib/paths";
import { legalLinks } from "@/lib/site";

const initial: ContactState = { ok: false, message: "" };

type Field = "role" | "country" | "message" | "name" | "email" | "phone";

const steps: { title: string; fields: Field[] }[] = [
  { title: "About you", fields: ["role", "country"] },
  { title: "Your message", fields: ["message"] },
  { title: "Your details", fields: ["name", "email", "phone"] },
];

const fieldOrder: Field[] = steps.flatMap((item) => item.fields);

function stepOf(fields: Record<string, string>): number {
  const index = steps.findIndex((item) => item.fields.some((field) => fields[field]));
  return index === -1 ? steps.length - 1 : index;
}

function focusField(form: HTMLFormElement, field: Field | undefined) {
  const target =
    field === "role"
      ? form.querySelector<HTMLElement>('input[name="role"]')
      : field === "country"
        ? form.querySelector<HTMLElement>('[role="combobox"]')
        : field
          ? form.querySelector<HTMLElement>(`[name="${field}"]`)
          : null;
  target?.focus();
}

export function ContactForm({ grinder: given }: { grinder?: EnquiryGrinder | null }) {
  const fromPage = useEnquiryGrinder();
  const grinder = given === undefined ? fromPage : given;
  const pathname = usePathname() || "/contact";
  const [state, action, pending] = useActionState(submitContact, initial);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [role, setRole] = useState("");
  const [country, setCountry] = useState("");
  const [step, setStep] = useState(0);
  const [seenState, setSeenState] = useState(state);
  const stepLabel = useRef<HTMLParagraphElement>(null);
  const sentNote = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const base = useId();
  const errors = Object.keys(clientErrors).length ? clientErrors : state.fieldErrors || {};
  const last = steps.length - 1;

  // A server error on an earlier step sends the visitor back to it.
  if (state !== seenState) {
    setSeenState(state);
    if (state.fieldErrors && Object.keys(state.fieldErrors).length) setStep(stepOf(state.fieldErrors));
  }

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    stepLabel.current?.focus();
  }, [step]);

  function goTo(next: number) {
    moved.current = true;
    setStep(next);
  }

  function checkStep(form: HTMLFormElement): boolean {
    const parsed = readEnquiry(new FormData(form));
    const fields = parsed.success ? {} : enquiryFieldErrors(parsed.error);
    const here: Record<string, string> = {};
    for (const field of steps[step].fields) if (fields[field]) here[field] = fields[field];
    setClientErrors(here);
    const first = steps[step].fields.find((field) => here[field]);
    if (first) {
      focusField(form, first);
      return false;
    }
    return true;
  }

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

  // The form is much taller than the message that replaces it, so bring the message into view.
  useEffect(() => {
    if (!state.ok) return;
    sentNote.current?.scrollIntoView({ block: "center" });
    sentNote.current?.focus({ preventScroll: true });
  }, [state.ok]);

  if (state.ok) {
    return (
      <div ref={sentNote} role="status" tabIndex={-1} className="enquiry-sent outline-none">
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
        if (step < last) {
          event.preventDefault();
          if (checkStep(form)) goTo(step + 1);
          return;
        }
        const parsed = readEnquiry(new FormData(form));
        if (!parsed.success) {
          event.preventDefault();
          const fields = enquiryFieldErrors(parsed.error);
          setClientErrors(fields);
          const target = stepOf(fields);
          if (target !== step) {
            goTo(target);
            return;
          }
          focusField(form, fieldOrder.find((key) => fields[key]));
          return;
        }
        setClientErrors({});
        // React clears a form after its action runs, even when the message was refused. Sending it here keeps the text.
        event.preventDefault();
        const data = new FormData(form);
        startTransition(() => action(data));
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

      <div className="enquiry-progress">
        <div className="enquiry-progress-bar" aria-hidden="true">
          {steps.map((item, index) => (
            <span key={item.title} data-active={index <= step ? "" : undefined} />
          ))}
        </div>
        <p ref={stepLabel} tabIndex={-1} className="type-eyebrow text-black">
          Step {step + 1} of {steps.length}: {steps[step].title}
        </p>
      </div>

      <div className="enquiry-step" hidden={step !== 0}>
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
      </div>

      <div className="enquiry-step" hidden={step !== 1}>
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
      </div>

      <div className="enquiry-step" hidden={step !== 2}>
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

      <div className="enquiry-pair">
      <label className="grid gap-2 content-start" htmlFor={`${base}-email`}>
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

      <label className="grid gap-2 content-start" htmlFor={`${base}-phone`}>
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
      </div>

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
          <TextLink href={legalLinks.privacy} className="font-semibold text-black link-underline">
            Privacy policy
          </TextLink>
        </p>
      </div>
      </div>

      <Turnstile action="contact" resetOn={state} />

      <div className="sr-only" aria-live="polite">
        {Object.keys(clientErrors).length ? "Check the form and try again." : ""}
      </div>
      <div className="enquiry-actions">
        <button type="submit" className="btn w-fit" disabled={pending}>
          {step < last ? "Next" : pending ? "Sending." : "Send"}
        </button>
        {step > 0 ? (
          <button
            type="button"
            className="enquiry-back"
            onClick={() => {
              setClientErrors({});
              goTo(step - 1);
            }}
          >
            Back
          </button>
        ) : null}
      </div>
      {state.message && !state.ok ? (
        <p role="alert" className="type-body text-black">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
