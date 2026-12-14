import Image from "next/image";

import { youtubeId } from "@/components/modules/page-builder";
import type { Grinder, LinkItem } from "@/lib/content/types";
import { performanceFigures } from "@/lib/specs";

/**
 * One grinder, given the screen. The picture runs to the edge rather than sitting in a
 * box, the words lie over it, and the figures are one quiet line instead of a table.
 * The frame is 4:5, the shape a film is shot in for a phone.
 */
export function FeaturedGrinder({
  grinder,
  eyebrow,
  heading,
  text,
  videoUrl,
  link,
}: {
  grinder: Grinder;
  eyebrow?: string;
  heading: string;
  text?: string;
  videoUrl?: string | null;
  link: LinkItem;
}) {
  const video = videoUrl ? youtubeId(videoUrl) : null;
  const figures = performanceFigures(grinder).slice(0, 3);
  const photo = grinder.imageUrl;

  return (
    <div className="featured-grinder">
      <div className="featured-grinder-media" data-reveal-media>
        {video ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video)}`}
            title={`${grinder.name} film`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : photo ? (
          <Image
            src={photo}
            alt={grinder.imageAlt || grinder.name}
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover"
          />
        ) : (
          <p className="absolute inset-0 grid place-items-center type-eyebrow text-white/60">
            Photography to follow
          </p>
        )}
      </div>

      {/* Carries the words off the picture on the wide layout. */}
      <div className="featured-grinder-veil" aria-hidden="true" />

      <div className="frame featured-grinder-copy" data-reveal-group data-reveal-after-media>
        {eyebrow ? <p className="type-eyebrow text-white/70">{eyebrow}</p> : null}
        <h2 className="type-display mt-4 max-w-[12ch] text-white">{heading}</h2>
        {text ? <p className="type-lead mt-6 max-w-sm text-white/80">{text}</p> : null}

        {figures.length ? (
          <p className="featured-grinder-figures">
            {figures.map((figure, index) => (
              <span key={figure.label}>
                {index > 0 ? <span className="featured-grinder-sep">·</span> : null}
                <span className="text-white/60">{figure.label} </span>
                <span className="tabular-nums text-white">
                  {figure.value} {figure.unit}
                </span>
              </span>
            ))}
          </p>
        ) : null}

        <p className="mt-10">
          <a href={link.href} className="btn btn-yellow">
            {link.label}
          </a>
        </p>
      </div>
    </div>
  );
}
