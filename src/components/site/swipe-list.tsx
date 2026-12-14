"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A list that is a swipe row on a phone and the given grid from 640px up. The dots under
 * the row only show on a phone. They say how many cards there are and which one is in view.
 */
export function SwipeList({ className, children, label }: { className: string; children: ReactNode; label: string }) {
  const row = useRef<HTMLUListElement>(null);
  const count = Children.count(children);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const inset = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    const items = Array.from(el.children) as HTMLElement[];
    let nearest = 0;
    let best = Infinity;
    items.forEach((item, index) => {
      const distance = Math.abs(item.offsetLeft - el.offsetLeft - inset - el.scrollLeft);
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    // At the end of the row the last card cannot reach the left edge, so it counts as the one in view.
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) nearest = items.length - 1;
    setActive(nearest);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (index: number) => {
    const el = row.current;
    const item = el?.children[index] as HTMLElement | undefined;
    if (!el || !item) return;
    const inset = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    el.scrollTo({ left: item.offsetLeft - el.offsetLeft - inset, behavior: "smooth" });
  };

  return (
    <>
      <ul ref={row} className={className} onScroll={measure} aria-label={label} data-reveal-group>
        {children}
      </ul>
      {count > 1 ? (
        <div className="swipe-dots" role="group" aria-label={`${label}, choose a card`}>
          {Array.from({ length: count }, (_, index) => (
            <button
              key={index}
              type="button"
              className="swipe-dot"
              data-active={index === active ? "true" : undefined}
              aria-label={`Card ${index + 1} of ${count}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => go(index)}
            />
          ))}
        </div>
      ) : null}
    </>
  );
}
