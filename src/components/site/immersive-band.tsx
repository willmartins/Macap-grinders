import Image from "next/image";

import { ImmersiveBandTrack } from "@/components/site/immersive-band-track";
import type { Section } from "@/lib/content/types";
import { focusFor } from "@/lib/imagery";

type Band = Extract<Section, { _type: "immersiveBand" }>;

/**
 * A full-width photograph that darkens into black, a centred statement, then a row of
 * cards over the black. Built to be reused: it takes its picture, words and cards as data.
 */
export function ImmersiveBand({ id, band }: { id?: string; band: Band }) {
  return (
    <section id={id} className="immersive-band" aria-labelledby={`${id ?? "band"}-heading`}>
      <div className="immersive-media" data-reveal-media>
        <Image
          src={band.imageUrl}
          alt={band.imageAlt}
          fill
          sizes="100vw"
          quality={85}
          className="object-cover"
          style={{ objectPosition: band.imageFocus ?? focusFor(band.imageUrl) }}
        />
        <div className="immersive-fade" aria-hidden="true" />
      </div>

      <div className="immersive-copy frame" data-reveal-group data-reveal-after-media>
        {band.eyebrow ? <p className="type-eyebrow text-white/70">{band.eyebrow}</p> : null}
        <h2 id={`${id ?? "band"}-heading`} className="type-h2 mx-auto mt-3 max-w-3xl text-white">
          {band.heading}
        </h2>
        {band.text ? <p className="type-lead mx-auto mt-5 max-w-2xl text-white/80">{band.text}</p> : null}
        {band.link ? (
          <p className="mt-8">
            <a href={band.link.href} className="btn btn-on-photo">
              {band.link.label}
            </a>
          </p>
        ) : null}
      </div>

      <ImmersiveBandTrack cards={band.cards} label={`${band.heading} highlights`} />
    </section>
  );
}
