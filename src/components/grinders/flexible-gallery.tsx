"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { GalleryDrift } from "@/components/grinders/gallery-drift";
import { SectionHeader } from "@/components/site/section-header";
import type { GalleryImage } from "@/lib/content/types";
import { focusFor } from "@/lib/imagery";

function parseSanityRatio(url: string | null): number {
  if (!url) return 1.333;
  const match = url.match(/-(\d+)x(\d+)(?:\.|\?)/);
  if (match) {
    const width = parseInt(match[1], 10);
    const height = parseInt(match[2], 10);
    if (width > 0 && height > 0) {
      return Number((width / height).toFixed(3));
    }
  }
  return 1.333;
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="square" />
    </svg>
  );
}

function Enlarge() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" strokeLinecap="square" />
    </svg>
  );
}

/** A full-screen viewer in a native dialog. Escape closes it, the arrow keys move between photographs. */
function Lightbox({
  images,
  index,
  modelName,
  onChange,
  onClose,
}: {
  images: GalleryImage[];
  index: number | null;
  modelName: string;
  onChange: (next: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const count = images.length;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const step = useCallback(
    (by: number) => {
      if (index === null) return;
      onChange((index + by + count) % count);
    },
    [index, count, onChange],
  );

  const current = index === null ? null : images[index];

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={`${modelName} photographs`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        }
      }}
    >
      {current?.url ? (
        <div className="lightbox-body">
          <div className="lightbox-top">
            <p className="type-eyebrow" aria-live="polite">
              {`${(index ?? 0) + 1} of ${count}`}
            </p>
            <button type="button" className="lightbox-close" onClick={onClose}>
              Close
            </button>
          </div>
          <div className="lightbox-stage">
            <Image
              key={current._key}
              src={current.url}
              alt={current.alt || modelName}
              fill
              sizes="100vw"
              quality={85}
              className="object-contain"
            />
          </div>
          {count > 1 ? (
            <div className="lightbox-nav">
              <button type="button" className="gallery-arrow" onClick={() => step(-1)} aria-label="Previous photograph">
                <Arrow direction="left" />
              </button>
              <button type="button" className="gallery-arrow" onClick={() => step(1)} aria-label="Next photograph">
                <Arrow direction="right" />
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}

export function FlexibleGallery({
  gallery,
  modelName,
}: {
  gallery?: GalleryImage[];
  modelName: string;
}) {
  const validImages = (gallery || []).filter((img) => Boolean(img.url));
  const [viewing, setViewing] = useState<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, validImages.length]);

  // If no images available, do not use it
  if (validImages.length === 0) {
    return null;
  }

  const scrollBy = (direction: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const scrollable = !(edges.start && edges.end);

  // Repeat the set so the phone row can drift and wrap without a jump
  const marqueeImages = [...validImages, ...validImages, ...validImages];

  return (
    <section className="section border-b border-silver bg-white overflow-hidden" aria-labelledby="gallery-heading">
      <div className="frame">
        <SectionHeader
          id="gallery-heading"
          eyebrow="Gallery"
          title="Photographs"
          description={`Photographs of the ${modelName}. Select a photograph to see it larger.`}
          action={
            scrollable ? (
              <div className="hidden gap-2 md:flex">
                <button
                  type="button"
                  className="gallery-arrow"
                  onClick={() => scrollBy(-1)}
                  disabled={edges.start}
                  aria-label="Scroll photographs left"
                >
                  <Arrow direction="left" />
                </button>
                <button
                  type="button"
                  className="gallery-arrow"
                  onClick={() => scrollBy(1)}
                  disabled={edges.end}
                  aria-label="Scroll photographs right"
                >
                  <Arrow direction="right" />
                </button>
              </div>
            ) : undefined
          }
        />

        {/* ========================================================================= */}
        {/* DESKTOP LAYOUT (>= md): Consistent height, real image aspect ratios       */}
        {/* ========================================================================= */}
        <div
          ref={strip}
          onScroll={measure}
          className="mt-8 hidden md:flex items-center gap-5 h-[26rem] overflow-x-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {validImages.map((img, index) => {
            const ratio = parseSanityRatio(img.url);
            return (
              <div key={img._key} className="gallery-tile group" style={{ aspectRatio: `${ratio}` }}>
                <Image
                  src={img.url!}
                  alt={img.alt || modelName}
                  fill
                  sizes="(min-width: 768px) 48rem, 75vw"
                  quality={85}
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{ objectPosition: focusFor(img.url!) }}
                />
                <button
                  type="button"
                  className="gallery-tile-open"
                  onClick={() => setViewing(index)}
                  aria-label={`View photograph ${index + 1} of ${validImages.length} larger`}
                />
                <span className="gallery-tile-badge" aria-hidden="true">
                  <Enlarge />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE LAYOUT (< md): Consistent height, real aspect ratios, slower scroll */}
      {/* ========================================================================= */}
      <div className="mt-6 py-2 md:hidden">
        <GalleryDrift setSize={validImages.length} label={`${modelName} photographs`}>
          {marqueeImages.map((img, index) => {
            const ratio = parseSanityRatio(img.url);
            const repeat = index >= validImages.length;
            const original = index % validImages.length;
            return (
              <div
                key={`${img._key}-${index}`}
                className="gallery-tile h-64"
                style={{ aspectRatio: `${ratio}` }}
                aria-hidden={repeat ? true : undefined}
              >
                <Image
                  src={img.url!}
                  alt={repeat ? "" : img.alt || modelName}
                  fill
                  sizes="75vw"
                  quality={85}
                  className="object-cover"
                  style={{ objectPosition: focusFor(img.url!) }}
                />
                <button
                  type="button"
                  className="gallery-tile-open"
                  onClick={() => setViewing(original)}
                  tabIndex={repeat ? -1 : undefined}
                  aria-label={`View photograph ${original + 1} of ${validImages.length} larger`}
                />
              </div>
            );
          })}
        </GalleryDrift>
        <p className="mt-3 text-center type-eyebrow text-grey">Swipe to see more. Tap to enlarge.</p>
      </div>

      <Lightbox
        images={validImages}
        index={viewing}
        modelName={modelName}
        onChange={setViewing}
        onClose={() => setViewing(null)}
      />
    </section>
  );
}
