"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { FeatureGround } from "@/components/site/feature-card";
import { FeatureTile, type FeatureTileItem } from "@/components/site/feature-tile";
import { SectionHeader } from "@/components/site/section-header";
import type { Grinder } from "@/lib/content/types";
import { formatNumber } from "@/lib/format";

/** Kept for callers that used the old name. */
export type ProductFeatureItem = FeatureTileItem;

const burrName = { flat: "Flat", conical: "Conical" } as const;
const grindName = { espresso: "Espresso", filter: "Filter", both: "Espresso and filter" } as const;

/** The grounds an icon tile runs through, so no two neighbours share a colour. */
const grounds: FeatureGround[] = ["sand", "white", "dark-sand", "light-grey", "silver"];

/**
 * Tiles from this grinder's own fields. A missing figure is left out.
 * Nothing is added that the document does not say.
 */
export function buildGrinderFeatures(grinder: Grinder): ProductFeatureItem[] {
  const specs = grinder.specs;
  const items: ProductFeatureItem[] = [];

  if (specs.burrType || specs.burrDiameterMm != null) {
    const parts = [
      specs.burrType ? `${burrName[specs.burrType]} burrs` : null,
      specs.burrDiameterMm != null ? `${formatNumber(specs.burrDiameterMm)} mm` : null,
      specs.grindType ? grindName[specs.grindType] : null,
    ].filter((part): part is string => Boolean(part));
    items.push({ _key: "burrs", title: "Burrs", text: `${parts.join(". ")}.`, icon: "burrs" });
  }

  if (specs.motorPowerW != null || specs.rpm != null) {
    const parts = [
      specs.motorPowerW != null ? `${formatNumber(specs.motorPowerW)} W` : null,
      specs.rpm != null ? `${formatNumber(specs.rpm)} rpm` : null,
    ].filter((part): part is string => Boolean(part));
    items.push({ _key: "motor", title: "Motor", text: `${parts.join(". ")}.`, icon: "motor" });
  }

  if (specs.adjustment) {
    items.push({ _key: "adjustment", title: "Adjustment", text: specs.adjustment, icon: "dial" });
  }

  if (specs.hopperCapacityG != null) {
    items.push({
      _key: "hopper",
      title: "Hopper",
      text: `${formatNumber(specs.hopperCapacityG)} g.`,
      icon: "scale",
    });
  }

  if (specs.outputGPerS != null) {
    items.push({
      _key: "output",
      title: "Output",
      text: `${formatNumber(specs.outputGPerS)} g/s.`,
      icon: "scale",
    });
  }

  if (specs.display) {
    items.push({ _key: "display", title: "Display", text: specs.display, icon: "screen" });
  }

  for (const extra of specs.extra) {
    items.push({ _key: extra._key || extra.label, title: extra.label, text: extra.value, icon: "dial" });
  }

  for (const [index, feature] of specs.features.entries()) {
    items.push({ _key: `feature-${index}`, title: feature, text: "" });
  }

  return items;
}

/** A column of the mosaic: one tile two rows deep, or two tiles stacked. */
type Column = { key: string; tiles: FeatureTileItem[]; tall: boolean };

/**
 * Lay the tiles out in columns two rows deep.
 *
 * A tall tile takes a column of its own, wider on a desktop. The row opens on a
 * photograph where the grinder has one, since a picture carries the model better
 * than an icon does; the first spec is tall instead where it has none. Everything
 * else is short and stacks in pairs. Tall and paired columns then alternate, which
 * is what gives the row its rhythm.
 */
function buildColumns(items: FeatureTileItem[], grinder: Grinder): Column[] {
  const photos = (grinder.gallery || []).filter((image) => Boolean(image.url)).slice(0, 2);

  // The first photograph carries the model name. The second is the picture alone.
  const pictures: FeatureTileItem[] = photos.map((image, index) => ({
    _key: `photo-${image._key}`,
    title: index === 0 ? grinder.name : "",
    text: "",
    imageUrl: image.url,
    imageAlt: image.alt,
    span: "tall",
  }));

  const tall: FeatureTileItem[] = [];
  const short: FeatureTileItem[] = [];
  let groundIndex = 0;

  for (const [index, item] of items.entries()) {
    const tile: FeatureTileItem = { ...item };
    if (tile.icon) {
      tile.containerBg = grounds[groundIndex % grounds.length];
      groundIndex += 1;
    }
    // The opening tall tile is the photograph's where there is one, so the first
    // spec only takes it when the grinder has no picture to lead on.
    tile.span = index === 0 && !pictures.length ? "tall" : "short";
    (tile.span === "tall" ? tall : short).push(tile);
  }

  if (pictures.length) {
    // Picture, then the headline spec, then the second picture, so the tall tiles
    // alternate between a photograph and a colour block down the row.
    tall.push(pictures[0]);
    const headline = short.shift();
    if (headline) tall.push({ ...headline, span: "tall" });
    if (pictures[1]) tall.push(pictures[1]);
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

  const columns = buildColumns(buildGrinderFeatures(grinder), grinder);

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
