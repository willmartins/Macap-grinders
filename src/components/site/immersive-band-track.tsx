"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";


type Card = { _key: string; title: string; text?: string; imageUrl: string; imageAlt: string; videoUrl?: string; href?: string };

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="square" />
    </svg>
  );
}

/**
 * A silent looping clip. It plays only while the card is on screen, and not at all for a
 * visitor who prefers reduced motion, who keeps the photograph.
 */
function CardVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.4 },
    );
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);

  return (
    <video
      ref={video}
      className="immersive-card-image"
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  );
}

/** The row of cards under the band. A native scroll row, so it swipes. Arrows and dots follow its position. */
export function ImmersiveBandTrack({ cards, label }: { cards: Card[]; label: string }) {
  const row = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    // The active card is the one whose left edge is nearest the row's left edge.
    let nearest = 0;
    let best = Infinity;
    items.forEach((item, index) => {
      const distance = Math.abs(item.offsetLeft - el.offsetLeft - el.scrollLeft - parseFloat(getComputedStyle(el).paddingLeft));
      if (distance < best) {
        best = distance;
        nearest = index;
      }
    });
    setActive(nearest);
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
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
    el.scrollTo({
      left: item.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft),
      behavior: "smooth",
    });
  };
  const step = (by: 1 | -1) => go(Math.min(cards.length - 1, Math.max(0, active + by)));

  return (
    <div className="immersive-track">
      <div className="frame immersive-controls">
        <div className="flex gap-2">
          <button type="button" className="band-arrow" onClick={() => step(-1)} disabled={edges.start} aria-label="Previous card">
            <Arrow direction="left" />
          </button>
          <button type="button" className="band-arrow" onClick={() => step(1)} disabled={edges.end} aria-label="Next card">
            <Arrow direction="right" />
          </button>
        </div>
      </div>

      <ul ref={row} onScroll={measure} className="immersive-row" aria-label={label} data-reveal-group>
        {cards.map((card, index) => {
          const inner = (
            <>
              {card.videoUrl ? (
                <CardVideo src={card.videoUrl} poster={card.imageUrl} label={card.imageAlt} />
              ) : (
                <Image
                  src={card.imageUrl}
                  alt={card.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40rem, 80vw"
                  quality={85}
                  className="immersive-card-image"
                />
              )}
              <div className="immersive-card-scrim" aria-hidden="true" />
              <div className="immersive-card-copy">
                <h3 className="type-h3 text-white">{card.title}</h3>
                {card.text ? <p className="type-body mt-2 max-w-md text-white/80">{card.text}</p> : null}
              </div>
            </>
          );
          return (
            <li key={card._key} className="immersive-card" aria-label={`${index + 1} of ${cards.length}`}>
              {card.href ? (
                <a href={card.href} className="immersive-card-link">
                  {inner}
                </a>
              ) : (
                <div className="immersive-card-link">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="immersive-dots" aria-hidden="true">
        {cards.map((card, index) => (
          <span key={card._key} data-active={index === active ? "true" : undefined} />
        ))}
      </div>
    </div>
  );
}

