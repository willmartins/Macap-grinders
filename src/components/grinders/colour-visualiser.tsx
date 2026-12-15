"use client";

import Image from "next/image";
import { useState } from "react";

import { SectionHeader } from "@/components/site/section-header";
import type { Grinder, GrinderColour } from "@/lib/content/types";

function label(colour: GrinderColour) {
  return colour.code ? `${colour.code} ${colour.name}` : colour.name;
}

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

  return (
    <section className="section border-b border-silver bg-sand" aria-labelledby="colours-heading">
      <div className="frame">
        {header}

        <div className="mt-10 grid gap-8 border border-silver bg-white p-6 sm:p-8 md:grid-cols-12 md:gap-12 md:p-10">
          {/* Stage. The photography is shot on white, so the stage is plain white and the
              photograph sits in it without a seam. */}
          <div className="relative flex items-center justify-center overflow-hidden border border-silver bg-white p-3 sm:p-8 md:col-span-7 md:p-10 min-h-[24rem] sm:min-h-[28rem]">
            {stageImage ? (
              <div
                key={selected._key}
                className="colour-fade relative z-10 h-72 w-full max-w-sm sm:h-84 md:h-96"
              >
                <Image
                  src={stageImage}
                  alt={stageAlt}
                  fill
                  sizes="(min-width: 768px) 35vw, 90vw"
                  className="select-none object-contain"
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
