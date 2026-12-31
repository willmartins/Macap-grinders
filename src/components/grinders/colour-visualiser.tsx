"use client";

import Image from "next/image";
import { useState } from "react";

import { SectionHeader } from "@/components/site/section-header";
import type { Grinder, GrinderColour } from "@/lib/content/types";

function label(colour: GrinderColour) {
  return colour.code ? `${colour.code} ${colour.name}` : colour.name;
}

type StageFit = "inside" | "wide" | "tall";

/**
 * A square JPG shows the whole grinder on white, so it sits inside the stage. Any other photograph is a
 * close-up that runs off its own edges, so it fills the stage. Inside it, those cut edges would show.
 * A square or upright close-up gets a taller stage, and sits low in it, so the model badge stays in view.
 * The shape and type come from the Sanity file name, which ends in its size: -2048x1152.png.
 */
function stageFit(src: string): StageFit {
  const match = src.match(/-(\d+)x(\d+)\.([a-z0-9]+)(?:\?|$)/i);
  if (!match) return "inside";
  const width = Number(match[1]);
  const height = Number(match[2]);
  if (width === height && /^jpe?g$/i.test(match[3])) return "inside";
  return width > height * 1.3 ? "wide" : "tall";
}

const stageClass: Record<StageFit, string> = {
  inside: "min-h-[24rem] p-3 sm:min-h-[28rem] sm:p-8 md:p-10",
  wide: "aspect-[4/3] self-start md:aspect-[16/10]",
  tall: "aspect-[5/4] self-start",
};

const stagePhotoClass: Record<StageFit, string> = {
  inside: "object-contain",
  wide: "object-cover",
  tall: "object-cover object-[50%_75%]",
};

function ExtrasList({ extras }: { extras: string[] }) {
  if (!extras.length) return null;
  return (
    <div>
      <h3 className="type-eyebrow text-grey">Extras and configurations</h3>
      <ul className="mt-4 list-disc space-y-2 pl-5 type-body text-black marker:text-yellow">
        {extras.map((extra, index) => (
          <li key={`${index}-${extra}`}>{extra}</li>
        ))}
      </ul>
    </div>
  );
}

export function ColourVisualiser({
  grinder,
  showFinishes = true,
}: {
  grinder: Grinder;
  /** False when the hero already carries the finish picker (home grinders), so only the extras show. */
  showFinishes?: boolean;
}) {
  const colours = showFinishes ? grinder.colours : [];
  const extras = grinder.extras;
  const [selectedKey, setSelectedKey] = useState(colours[0]?._key ?? "");
  const selected = colours.find((colour) => colour._key === selectedKey) ?? colours[0];

  if (!selected && !extras.length) return null;

  const header = (
    <SectionHeader
      id="colours-heading"
      title="Grinder options"
      description={selected ? "Choose a finish to see the grinder in that colour." : undefined}
    />
  );

  if (!selected) {
    return (
      <section className="section border-b border-silver bg-sand" aria-labelledby="colours-heading">
        <div className="frame">
          {header}
          <div className="mt-10 border border-silver bg-white p-6 sm:p-8 md:p-10">
            <ExtrasList extras={extras} />
          </div>
        </div>
      </section>
    );
  }

  const stageImage = selected.imageUrl ?? grinder.imageUrl;
  const stageAlt = selected.imageUrl
    ? selected.imageAlt || `${grinder.name} in ${label(selected)}.`
    : grinder.imageAlt;
  // The grinder's main photograph is a whole cut-out, so only a finish's own photograph can fill the stage.
  const fit = selected.imageUrl ? stageFit(selected.imageUrl) : "inside";
  const fills = fit !== "inside";

  return (
    <section className="section border-b border-silver bg-sand" aria-labelledby="colours-heading">
      <div className="frame">
        {header}

        <div className="mt-10 grid gap-8 border border-silver bg-white p-6 sm:p-8 md:grid-cols-12 md:gap-12 md:p-10">
          {/* Stage. Whole grinders are shot on white, so the stage is plain white and the
              photograph sits in it without a seam. A close-up fills it to the border. */}
          <div
            className={`relative flex items-center justify-center overflow-hidden border border-silver bg-white md:col-span-7 ${stageClass[fit]}`}
          >
            {stageImage ? (
              <div
                key={selected._key}
                className={
                  fills
                    ? "colour-fade absolute inset-0"
                    : "colour-fade relative z-10 h-72 w-full max-w-sm sm:h-84 md:h-96"
                }
              >
                <Image
                  src={stageImage}
                  alt={stageAlt}
                  fill
                  sizes={fills ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 35vw, 90vw"}
                  className={`select-none ${stagePhotoClass[fit]}`}
                />
              </div>
            ) : (
              <div className="relative z-10 text-center type-body text-grey">
                Photography to follow
              </div>
            )}
          </div>

          {/* Selector */}
          <div className="md:col-span-5">
            <p className="type-eyebrow text-grey">Choose a finish</p>

            <div className="mt-4 flex flex-wrap gap-3" role="radiogroup" aria-label="Available finishes">
              {colours.map((colour) => {
                const isSelected = colour._key === selected._key;
                return (
                  <button
                    key={colour._key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedKey(colour._key)}
                    title={label(colour)}
                    className={`group relative h-12 w-12 overflow-hidden rounded-full border border-silver transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow ${
                      isSelected
                        ? "scale-105 ring-2 ring-yellow ring-offset-2 ring-offset-white"
                        : "opacity-80 hover:scale-105 hover:opacity-100"
                    }`}
                  >
                    {colour.swatchUrl ? (
                      <Image
                        src={colour.swatchUrl}
                        alt=""
                        width={96}
                        height={96}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="block h-full w-full bg-light-grey" />
                    )}
                    <span className="sr-only">{label(colour)}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 border border-silver bg-light-grey p-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="type-h3 text-black">{selected.name}</h3>
                {selected.code ? <span className="type-mono text-grey">{selected.code}</span> : null}
              </div>
              <p className="mt-1 type-body text-grey">
                {selected.optional ? "Optional finish, to order." : "Standard finish."}
              </p>
            </div>

            {extras.length ? (
              <div className="mt-8">
                <ExtrasList extras={extras} />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
