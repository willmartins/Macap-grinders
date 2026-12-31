"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

import type { GrinderColour } from "@/lib/content/types";
import type { Figure } from "@/lib/specs";

function colourLabel(colour: GrinderColour) {
  return colour.code ? `${colour.code} ${colour.name}` : colour.name;
}

/**
 * The hero on a home grinder page. It reads like a product page in a shop: the photograph
 * on a light stage, and beside it the name, the promise, the finishes and the next step.
 * Professional grinders keep ProductHero.
 *
 * The finish picker lives here, so the page's Grinder options section shows only the
 * extras (ColourVisualiser with showFinishes={false}).
 */
export function HomeHero({
  imageUrl,
  alt,
  title,
  logoUrl = null,
  eyebrow,
  status,
  text,
  figures,
  colours,
  children,
}: {
  imageUrl: string;
  alt: string;
  title: string;
  /** The model's own wordmark. It stands in for the typeset title, and the name stays in the heading. */
  logoUrl?: string | null;
  /** The range name, set small above the title. */
  eyebrow?: string;
  /** New or Discontinued, shown as a tag on the photograph. */
  status?: string;
  text?: string;
  figures?: Figure[];
  colours: GrinderColour[];
  /** The buttons. */
  children?: ReactNode;
}) {
  const [selectedKey, setSelectedKey] = useState(colours[0]?._key ?? "");
  const selected = colours.find((colour) => colour._key === selectedKey) ?? colours[0];

  // Every finish uses its own photograph, so they share one size and position and nothing jumps on a change.
  // The hero photograph stands in for a finish that has none.
  const stage = selected?.imageUrl
    ? {
        src: selected.imageUrl,
        alt: selected.imageAlt || `${title} in ${colourLabel(selected)}.`,
      }
    : { src: imageUrl, alt };

  return (
    <header className="border-b border-silver bg-white">
      <div className="frame grid gap-8 py-6 md:py-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-12">
        {/* Stage. The photography is shot on white, and the white is blended into the sand ground. */}
        <div className="relative lg:col-span-7">
          <div className="relative aspect-square overflow-hidden rounded-[var(--radius)] bg-sand sm:aspect-[5/4] lg:aspect-[1/1] lg:max-h-[calc(100dvh-var(--chrome-h)-6rem)] lg:w-full">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(255_255_255/0.75),transparent_65%)]"
              aria-hidden="true"
            />
            {/* No blur placeholder: Next.js draws it opaque and cover-sized, so on a cut-out it shows as a dark smudge, and the drop shadow is cast around it until the photograph arrives. The entrance waits for the photograph anyway. */}
            {/* The blend drops the white behind the photograph. It is on this element, not the image: the fade makes this its own layer, and a blend inside that layer never reaches the sand. */}
            <div key={stage.src} className="colour-fade absolute inset-6 mix-blend-multiply sm:inset-10" data-enter-media="object">
              <Image
                src={stage.src}
                alt={stage.alt}
                fill
                preload
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="select-none object-contain"
              />
            </div>
            {status ? (
              <span className="absolute top-4 left-4 rounded-full bg-black px-3 py-1 type-eyebrow text-white">
                {status}
              </span>
            ) : null}
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-5">
          {eyebrow ? (
            <p data-enter-step="1" className="type-eyebrow text-grey">
              {eyebrow}
            </p>
          ) : null}
          <h1 data-enter-step="1" className="mt-3 type-display text-black">
            {logoUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element -- a wordmark is a vector. Sanity does not transform an SVG, so next/image would only build a srcset for a file that does not need one. */}
                <img
                  src={logoUrl}
                  alt=""
                  /* The wordmarks are near-black, and brightness(0) flattens any tone to black on this light ground. */
                  className="block h-auto w-full max-w-[26rem] max-h-[0.9em] brightness-0"
                />
                <span className="sr-only">{title}</span>
              </>
            ) : (
              title
            )}
          </h1>
          {text ? (
            <p data-enter-step="2" className="mt-4 max-w-lg type-lead text-black/80">
              {text}
            </p>
          ) : null}

          {selected ? (
            <div data-enter-step="3" className="mt-8 border-t border-silver pt-6">
              <p className="type-body text-black">
                <span className="font-semibold">Finish:</span>{" "}
                <span aria-live="polite">{selected.name}</span>
                {selected.optional ? <span className="text-grey"> (to order)</span> : null}
              </p>
              <div className="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-label="Finish">
                {colours.map((colour) => {
                  const isSelected = colour._key === selected._key;
                  return (
                    <button
                      key={colour._key}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedKey(colour._key)}
                      title={colourLabel(colour)}
                      className={`relative h-11 w-11 overflow-hidden rounded-full border border-silver transition focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 ${
                        isSelected ? "ring-2 ring-black ring-offset-2 ring-offset-white" : "hover:scale-105"
                      }`}
                    >
                      {colour.swatchUrl ? (
                        <Image src={colour.swatchUrl} alt="" width={88} height={88} className="h-full w-full object-cover" />
                      ) : (
                        <span className="block h-full w-full bg-light-grey" />
                      )}
                      <span className="sr-only">{colourLabel(colour)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {figures && figures.length > 0 ? (
            <ul
              data-enter-step="3"
              className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius)] border border-silver bg-silver"
              aria-label="Key figures"
            >
              {figures.map((figure) => (
                <li key={figure.label} className="bg-light-grey px-4 py-3">
                  <p className="type-eyebrow text-grey">{figure.label}</p>
                  <p className="mt-1 type-h3 text-black tabular-nums whitespace-nowrap">
                    {figure.value}
                    <span className="ml-1 text-[0.55em] font-normal text-grey">{figure.unit}</span>
                  </p>
                </li>
              ))}
            </ul>
          ) : null}

          {children ? (
            <div data-enter-step="4" className="mt-8 grid gap-3 sm:grid-cols-2 [&_.btn]:w-full">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
