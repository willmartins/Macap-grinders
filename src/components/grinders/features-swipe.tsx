"use client";

import { useEffect, useRef, useState } from "react";

import { FeatureCard, type FeatureCardItem } from "@/components/site/feature-card";
import { SectionHeader } from "@/components/site/section-header";
import type { Grinder } from "@/lib/content/types";
import { formatNumber } from "@/lib/format";

/** Kept for callers that used the old name. */
export type ProductFeatureItem = FeatureCardItem;

const burrName = { flat: "Flat", conical: "Conical" } as const;
const grindName = { espresso: "Espresso", filter: "Filter", both: "Espresso and filter" } as const;

/**
 * Cards from this grinder's own fields. A missing figure is left out.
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
    items.push({
      _key: "burrs",
      title: "Burrs",
      text: `${parts.join(". ")}.`,
      icon: "burrs",
      containerBg: "light-grey",
    });
  }

  if (specs.motorPowerW != null || specs.rpm != null) {
    const parts = [
      specs.motorPowerW != null ? `${formatNumber(specs.motorPowerW)} W` : null,
      specs.rpm != null ? `${formatNumber(specs.rpm)} rpm` : null,
    ].filter((part): part is string => Boolean(part));
    items.push({
      _key: "motor",
      title: "Motor",
      text: `${parts.join(". ")}.`,
      icon: "motor",
      containerBg: "light-grey",
    });
  }

  if (specs.adjustment) {
    items.push({
      _key: "adjustment",
      title: "Adjustment",
      text: specs.adjustment,
      icon: "dial",
      containerBg: "light-grey",
    });
  }

  if (specs.hopperCapacityG != null) {
    items.push({
      _key: "hopper",
      title: "Hopper",
      text: `${formatNumber(specs.hopperCapacityG)} g.`,
      icon: "scale",
      containerBg: "light-grey",
    });
  }

  if (specs.outputGPerS != null) {
    items.push({
      _key: "output",
      title: "Output",
      text: `${formatNumber(specs.outputGPerS)} g/s.`,
      icon: "scale",
      containerBg: "sand",
    });
  }

  if (specs.display) {
    items.push({
      _key: "display",
      title: "Display",
      text: specs.display,
      icon: "screen",
      containerBg: "light-grey",
    });
  }

  for (const extra of specs.extra) {
    items.push({
      _key: extra._key || extra.label,
      title: extra.label,
      text: extra.value,
      icon: "dial",
      containerBg: "silver",
    });
  }

  for (const [index, feature] of specs.features.entries()) {
    items.push({
      _key: `feature-${index}`,
      title: feature,
      text: "",
    });
  }

  return items;
}

export function FeaturesSwipe({ grinder }: { grinder: Grinder }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const features = buildGrinderFeatures(grinder);

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.firstElementChild?.clientWidth || 320;
    const gap = 24;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollRef.current.scrollTo({
      left: index * (cardWidth + gap),
      behavior: still ? "auto" : "smooth",
    });
    setActiveIndex(index);
  };

  const scroll = (direction: "left" | "right") => {
    const next = direction === "left" ? Math.max(0, activeIndex - 1) : Math.min(features.length - 1, activeIndex + 1);
    scrollToIndex(next);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const cardWidth = el.firstElementChild?.clientWidth || 320;
      const gap = 24;
      const idx = Math.round(el.scrollLeft / (cardWidth + gap));
      setActiveIndex(Math.min(features.length - 1, Math.max(0, idx)));
    };
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [features.length]);

  if (!features.length) return null;

  return (
    <section className="section border-b border-silver bg-white" aria-labelledby="features-heading">
      <div className="frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="hidden sm:block">
              <SectionHeader id="features-heading" eyebrow={grinder.name} title="Features" />
            </div>

            <div className="sm:hidden min-h-[4.25rem] flex flex-col justify-end">
              <p className="type-eyebrow text-grey">Features</p>
              <h2 className="mt-2.5 type-h3 text-black">{features[activeIndex]?.title}</h2>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={activeIndex === 0}
              aria-label="Previous feature"
              className="flex h-11 w-11 items-center justify-center border border-silver bg-white text-black hover:border-black transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={activeIndex === features.length - 1}
              aria-label="Next feature"
              className="flex h-11 w-11 items-center justify-center border border-silver bg-white text-black hover:border-black transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="mt-8 flex gap-6 overflow-x-auto pb-2 pt-2 snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          aria-label="Features"
        >
          {features.map((feature) => (
            <FeatureCard
              key={feature._key}
              feature={feature}
              titleFromSm
              className="flex-none w-[85vw] sm:w-[22rem] md:w-[26rem] snap-start"
            />
          ))}
        </div>

        <div className="mt-6 flex justify-center items-center gap-2" role="tablist" aria-label="Feature slides">
          {features.map((feature, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={feature._key}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => scrollToIndex(idx)}
                className={`transition-all duration-300 h-1.5 ${
                  isCurrent ? "w-8 bg-black" : "w-3 bg-silver hover:bg-grey"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
