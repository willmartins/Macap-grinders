"use client";

import { usePathname } from "next/navigation";
import { useEffect, ViewTransition } from "react";

/**
 * Page transitions. Each new address fades the old page out and the new one in
 * (classes page-exit and page-enter in src/app/motion.css). A change that keeps the
 * address, such as a filter in the query string or a content refresh, does not animate.
 * Browsers without the View Transitions API change page as before.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}

const revealSelector = "[data-reveal], [data-reveal-group], [data-reveal-media]";
/** A long list should not keep the last card waiting. */
const maxStaggerSteps = 6;

function isOnScreen(element: Element) {
  const box = element.getBoundingClientRect();
  return box.top < window.innerHeight && box.bottom > 0;
}

/**
 * Reveal on scroll. Elements with data-reveal (or the children of data-reveal-group)
 * rise into place, and photographs in data-reveal-media settle, the first time they
 * scroll into view. Then they stay put.
 *
 * Anything already on screen when it arrives is shown at once, so the first screen
 * never flashes and a new page is animated by PageTransition alone. Nothing is hidden
 * until this has run, and nothing at all with reduced motion.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const prepared = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const prepare = (element: Element) => {
      if (prepared.has(element)) return;
      prepared.add(element);
      if (element.hasAttribute("data-reveal-group")) {
        Array.from(element.children).forEach((child, index) => {
          if (child instanceof HTMLElement) {
            child.style.setProperty("--reveal-index", String(Math.min(index, maxStaggerSteps)));
          }
        });
      }
      if (isOnScreen(element)) {
        element.setAttribute("data-revealed", "");
        return;
      }
      observer.observe(element);
    };

    const scan = (node: ParentNode) => node.querySelectorAll(revealSelector).forEach(prepare);

    scan(document);
    root.setAttribute("data-motion", "");

    // New pages and streamed sections arrive after the first scan.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(revealSelector)) prepare(node);
          scan(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      root.removeAttribute("data-motion");
    };
  }, []);

  return null;
}
