"use client";

import { usePathname } from "next/navigation";
import { useEffect, ViewTransition } from "react";

import { enterHoldLimit } from "@/components/site/hero-entrance";

/**
 * Page transitions. Each new address fades the old page out and the new one in
 * (classes page-exit and page-enter in src/app/motion.css). A change that keeps the
 * address, such as a filter in the query string or a content refresh, does not animate.
 * Browsers without the View Transitions API change page as before.
 *
 * Vercel finishes the prerendered home page under the address "/index". The key has to be the
 * one it was built with, or React cannot match the two halves and logs an error on every visit.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname === "/index" ? "/" : pathname} enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}

const revealSelector = "[data-reveal], [data-reveal-group], [data-reveal-media]";
/** A photograph that is slow to arrive should not keep its section waiting for long. */
const revealHoldLimit = 1200;

/** Resolves once the image has loaded and decoded, or failed. */
function imageReady(image: HTMLImageElement) {
  return new Promise<void>((resolve) => {
    const decoded = () => {
      image.decode().catch(() => undefined).then(() => resolve());
    };
    if (image.complete) {
      decoded();
      return;
    }
    image.addEventListener("load", decoded, { once: true });
    image.addEventListener("error", () => resolve(), { once: true });
  });
}

function within(limit: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, limit));
}

/**
 * The photograph a revealed element waits for: its own in data-reveal-media, or the one
 * beside a data-reveal-after-media block, found in the nearest parent that has one.
 */
function photographFor(element: Element): HTMLImageElement | null {
  if (element.hasAttribute("data-reveal-media")) return element.querySelector("img");
  if (!element.hasAttribute("data-reveal-after-media")) return null;
  let scope = element.parentElement;
  for (let step = 0; scope && step < 3; step += 1, scope = scope.parentElement) {
    const image = scope.querySelector<HTMLImageElement>("[data-reveal-media] img");
    if (image) return image;
  }
  return null;
}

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
 *
 * A photograph waits until it has loaded before it settles, and the text beside it
 * waits with it, so the picture never arrives after its words.
 *
 * It also holds the hero entrance of each new page until the hero photograph is ready
 * (src/components/site/hero-entrance.ts starts the first one).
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
          observer.unobserve(entry.target);
          const target = entry.target;
          const photograph = photographFor(target);
          if (!photograph) {
            target.setAttribute("data-revealed", "");
            continue;
          }
          Promise.race([imageReady(photograph), within(revealHoldLimit)]).then(() => {
            target.setAttribute("data-revealed", "");
          });
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const prepare = (element: Element) => {
      if (prepared.has(element)) return;
      prepared.add(element);
      if (isOnScreen(element)) {
        element.setAttribute("data-revealed", "");
        return;
      }
      observer.observe(element);
    };

    const scan = (node: ParentNode) => node.querySelectorAll(revealSelector).forEach(prepare);

    // Each hold gets a number, so a photograph from the page before cannot lift a newer hold.
    let hold = 0;
    let holdTimer: number | undefined;
    const holdHeroEntrance = (restart: boolean) => {
      const images = Array.from(document.querySelectorAll<HTMLImageElement>("[data-enter-media] img"));
      if (!images.length || (!restart && root.hasAttribute("data-enter-ready"))) return;
      hold += 1;
      const current = hold;
      const ready = () => {
        if (current !== hold) return;
        window.clearTimeout(holdTimer);
        root.setAttribute("data-enter-ready", "");
      };
      root.removeAttribute("data-enter-ready");
      window.clearTimeout(holdTimer);
      holdTimer = window.setTimeout(ready, enterHoldLimit);
      Promise.all(images.map(imageReady)).then(ready);
    };

    holdHeroEntrance(false);
    scan(document);
    root.setAttribute("data-motion", "");

    // New pages and streamed sections arrive after the first scan.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          // A new page with a hero photograph. This runs before the browser paints it.
          if (node.matches("[data-enter-media]") || node.querySelector("[data-enter-media]")) {
            holdHeroEntrance(true);
          }
          if (node.matches(revealSelector)) prepare(node);
          scan(node);
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      window.clearTimeout(holdTimer);
      root.setAttribute("data-enter-ready", "");
      root.removeAttribute("data-motion");
    };
  }, []);

  return null;
}
