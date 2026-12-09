"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A silent looping clip that fills its parent, with the photograph as poster and fallback.
 *
 * The photograph is always drawn underneath. The clip sits on top and only fades in once it
 * is really playing, so a clip that fails, stalls or never loads leaves the photograph.
 *
 * What it does for efficiency:
 * - Nothing is fetched until the card is near the screen (`preload="none"` and no `src`).
 * - It plays only while at least 40% is on screen, and pauses otherwise.
 * - It never loads for a visitor who prefers reduced motion or has Save-Data on.
 * - Muted, inline, looped, with no audio track needed.
 *
 * A visitor can pause it (WCAG 2.2.2), and that choice holds until they play it again.
 */
export function LoopVideo({
  src,
  poster,
  alt,
  sizes,
}: {
  src: string;
  poster: string;
  alt: string;
  sizes: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedByVisitor = useRef(false);
  const holder = useRef<HTMLDivElement>(null);

  /* Decide whether motion is welcome, and keep deciding if the setting changes. */
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => {
      const ok = !query.matches && !connection?.saveData;
      setAllowed(ok);
      // Motion switched off mid-visit: the clip unmounts, so fall back to the photograph.
      if (!ok) setPlaying(false);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  /* Start fetching a little before the card arrives, and play only while it is in view. */
  useEffect(() => {
    const el = holder.current;
    if (!el || !allowed) return;
    const load = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "0px 400px" },
    );
    const watch = new IntersectionObserver(
      ([entry]) => {
        const clip = video.current;
        if (!clip) return;
        if (entry.isIntersecting && !pausedByVisitor.current) void clip.play().catch(() => undefined);
        else clip.pause();
      },
      { threshold: 0.4 },
    );
    load.observe(el);
    watch.observe(el);
    return () => {
      load.disconnect();
      watch.disconnect();
    };
  }, [allowed, near]);

  const toggle = () => {
    const clip = video.current;
    if (!clip) return;
    if (clip.paused) {
      pausedByVisitor.current = false;
      setPaused(false);
      void clip.play().catch(() => undefined);
    } else {
      pausedByVisitor.current = true;
      setPaused(true);
      clip.pause();
    }
  };

  return (
    <div ref={holder} className="absolute inset-0">
      <Image src={poster} alt={alt} fill sizes={sizes} className="object-cover" />
      {allowed ? (
        <>
          <video
            ref={video}
            src={near ? src : undefined}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              playing ? "opacity-100" : "opacity-0"
            }`}
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            onError={() => setPlaying(false)}
            onStalled={() => setPlaying(false)}
          />
          {playing ? (
            <button
              type="button"
              onClick={toggle}
              aria-label={paused ? "Play video" : "Pause video"}
              className="absolute right-3 bottom-3 z-10 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/60 text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
              </svg>
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
