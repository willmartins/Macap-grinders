"use client";

import Script from "next/script";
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

/**
 * The Cloudflare bot check. It adds a `cf-turnstile-response` field to the form around it, and only
 * shows itself when a visitor has to do something. Nothing is rendered without a site key.
 *
 * It is rendered by hand, because Cloudflare's own script only looks for widgets once, so a form
 * reached from another page would never get one. A token works once, so `resetOn` asks for a new
 * one after each attempt.
 */
export function Turnstile({ action, resetOn }: { action: "contact" | "dealer"; resetOn: unknown }) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const seen = useRef(resetOn);

  function render() {
    if (!siteKey || !container.current || !window.turnstile || widget.current) return;
    widget.current =
      window.turnstile.render(container.current, {
        sitekey: siteKey,
        action,
        appearance: "interaction-only",
        theme: "light",
      }) ?? null;
  }

  useEffect(
    () => () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    },
    [],
  );

  useEffect(() => {
    if (seen.current === resetOn) return;
    seen.current = resetOn;
    if (widget.current) window.turnstile?.reset(widget.current);
  }, [resetOn]);

  if (!siteKey) return null;
  return (
    <>
      <Script
        id="turnstile"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={render}
      />
      <div ref={container} />
    </>
  );
}
