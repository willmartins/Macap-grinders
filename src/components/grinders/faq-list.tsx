"use client";

import { useEffect, useRef } from "react";

import type { FaqItem } from "@/lib/content/types";

/** How many questions show open on a wide screen. */
const OPEN_COUNT = 3;

/**
 * Questions and answers as disclosure elements, divided by hairlines.
 * The first three render open, so the answers are in the page without scripts. Any after
 * that start closed. Below the side-by-side layout (1024px) they all close on load to keep
 * the page short.
 * `collapsed` starts them all closed at every width, as on a knowledge article.
 * The answers stay in the HTML either way, so search and answer engines still read them.
 * `tone` set to dark puts the same list on a dark ground.
 */
export function FaqList({
  faqs,
  collapsed = false,
  tone = "light",
}: {
  faqs: FaqItem[];
  collapsed?: boolean;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (collapsed || window.matchMedia("(min-width: 1024px)").matches) return;
    list.current?.querySelectorAll("details").forEach((item) => {
      item.open = false;
    });
  }, [collapsed]);

  return (
    <div
      ref={list}
      className={
        dark ? "divide-y divide-white/15 border-y border-white/15" : "divide-y divide-silver border-y border-silver"
      }
    >
      {faqs.map((faq, index) => (
        <details key={faq._key} open={!collapsed && index < OPEN_COUNT} className="group">
          <summary className="cursor-pointer justify-between gap-6 py-4">
            <h3 className={`type-body font-semibold ${dark ? "text-white" : "text-black"}`}>{faq.question}</h3>
            <span
              className={`shrink-0 type-lead leading-none ${dark ? "text-white/60" : "text-grey"}`}
              aria-hidden="true"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className={`max-w-prose pb-5 type-body ${dark ? "text-white/70" : "text-grey"}`}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
