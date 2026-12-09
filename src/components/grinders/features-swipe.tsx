"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { FeatureTile, type FeatureTileItem } from "@/components/site/feature-tile";
import { LoopVideoGroup } from "@/components/site/loop-video";
import { SectionHeader } from "@/components/site/section-header";
import type { Grinder } from "@/lib/content/types";

/** A column of the mosaic: one tile two rows deep, or two tiles stacked. */
type Column = { key: string; tiles: FeatureTileItem[]; tall: boolean };

/**
 * Lay the curated cards out in columns two rows deep.
 *
 * An image card is tall and takes a column of its own, wider on a desktop. Icon and
 * text cards are short and stack in pairs. Where there is no image card the first
 * card is tall instead. Tall and paired columns alternate, which gives the row its
 * rhythm.
 */
function buildColumns(items: FeatureTileItem[]): Column[] {
  const tall: FeatureTileItem[] = [];
  const short: FeatureTileItem[] = [];
  const hasImage = items.some((item) => Boolean(item.imageUrl));

  for (const [index, item] of items.entries()) {
    const tile: FeatureTileItem = { ...item };
    const isTall = tile.imageUrl ? true : index === 0 && !hasImage;
    tile.span = isTall ? "tall" : "short";
    (isTall ? tall : short).push(tile);
  }

  const columns: Column[] = [];
  let t = 0;
  let s = 0;
  while (t < tall.length || s < short.length) {
    if (t < tall.length) {
      columns.push({ key: tall[t]._key, tiles: [tall[t]], tall: true });
      t += 1;
    }
    for (let pair = 0; pair < 2 && s < short.length; pair += 1) {
      const tiles = short.slice(s, s + 2);
      columns.push({ key: tiles[0]._key, tiles, tall: false });
      s += tiles.length;
    }
  }

  return columns;
}

export function FeaturesSwipe({ grinder }: { grinder: Grinder }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  const columns = buildColumns(grinder.features);

  const measure = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure, columns.length]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: (direction === "left" ? -1 : 1) * el.clientWidth * 0.8,
      behavior: still ? "auto" : "smooth",
    });
  };

  if (!columns.length) return null;

  const arrow =
    "flex h-11 w-11 items-center justify-center border border-silver bg-white text-black transition-colors hover:border-black disabled:pointer-events-none disabled:opacity-30";

  return (
    <section className="section border-b border-silver bg-white overflow-hidden" aria-labelledby="features-heading">
      <div className="frame">
        <SectionHeader id="features-heading" eyebrow={grinder.name} title="Features" />
      </div>

      {/*
        The row runs to the edge of the screen so a tile can sit half off it, which is
        what says the row scrolls. The frame inset is added back as padding, so the
        first tile still lines up with the heading.
      */}
      <div
        ref={scrollRef}
        tabIndex={0}
        aria-label="Features"
        className="mt-8 flex gap-4 overflow-x-auto overscroll-x-contain scroll-px-[var(--frame-inset)] px-[var(--frame-inset)] pb-2 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-yellow md:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        <LoopVideoGroup>
        {columns.map((column) => (
          <div
            key={column.key}
            className={`flex h-[26rem] flex-none snap-start flex-col gap-4 sm:h-[30rem] md:h-[36rem] md:gap-5 ${
              column.tall ? "w-[82vw] sm:w-[22rem] md:w-[28rem]" : "w-[82vw] sm:w-[20rem] md:w-[22rem]"
            }`}
          >
            {column.tiles.map((tile) => (
              <div
                key={tile._key}
                className={column.tall || column.tiles.length === 1 ? "h-full" : "min-h-0 flex-1"}
              >
                <FeatureTile item={tile} />
              </div>
            ))}
          </div>
        ))}
        </LoopVideoGroup>
      </div>

      <div className="frame mt-6 flex justify-end gap-2">
        <button type="button" onClick={() => scroll("left")} disabled={atStart} aria-label="Previous features" className={arrow}>
          ←
        </button>
        <button type="button" onClick={() => scroll("right")} disabled={atEnd} aria-label="Next features" className={arrow}>
          →
        </button>
      </div>
    </section>
  );
}
