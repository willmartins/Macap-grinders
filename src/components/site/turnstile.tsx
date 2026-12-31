"use client";

import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: { sitekey: string; action: string; appearance: "interaction-only"; theme: "light" },
  ) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const scriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<TurnstileApi | null> | null = null;

/** Null until Cloudflare's script has run. An element with the id "turnstile" would also be `window.turnstile`. */
function readApi(): TurnstileApi | null {
  return typeof window.turnstile?.render === "function" ? window.turnstile : null;
}

/** Adds Cloudflare's script once, however many forms are on the page. */
function loadApi(): Promise<TurnstileApi | null> {
  const ready = readApi();
  if (ready) return Promise.resolve(ready);
  loading ??= new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => resolve(readApi());
    script.onerror = () => {
      // A later form can try again.
      loading = null;
      script.remove();
      resolve(null);
    };
    document.head.append(script);
  });
  return loading;
}

/**
 * The Cloudflare bot check. It adds a `cf-turnstile-response` field to the form around it, and only
 * shows itself when a visitor has to do something. Nothing is rendered without a site key.
 *
 * It is rendered by hand, because Cloudflare's own script only looks for widgets once, so a form
 * reached from another page would never get one. A grinder page can hold more than one form, and each
 * gets its own widget. A token works once, so `resetOn` asks for a new one after each attempt.
 *
 * A fault here must never take the page down, so every call to Cloudflare is caught.
 */
export function Turnstile({ action, resetOn }: { action: "contact" | "dealer"; resetOn: unknown }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const seen = useRef(resetOn);

  useEffect(() => {
    if (!siteKey) return;
    let gone = false;
    loadApi().then((api) => {
      if (gone || !api || !container.current || widget.current) return;
      try {
        widget.current =
          api.render(container.current, {
            sitekey: siteKey,
            action,
            appearance: "interaction-only",
            theme: "light",
          }) ?? null;
      } catch (error) {
        console.error("Turnstile did not start.", error);
      }
    });
    return () => {
      gone = true;
      const id = widget.current;
      widget.current = null;
      if (!id) return;
      try {
        readApi()?.remove(id);
      } catch {
        // The widget has already gone.
      }
    };
  }, [siteKey, action]);

  useEffect(() => {
    if (seen.current === resetOn) return;
    seen.current = resetOn;
    if (!widget.current) return;
    try {
      readApi()?.reset(widget.current);
    } catch (error) {
      console.error("Turnstile did not reset.", error);
    }
  }, [resetOn]);

  if (!siteKey) return null;
  return <div ref={container} />;
}
