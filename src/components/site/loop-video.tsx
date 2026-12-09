"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";

/**
 * Silent clips that fill a card, with the photograph as poster and fallback.
 *
 * Clips in a `LoopVideoGroup` take turns. The first clip in view plays once, then the next
 * clip in view plays, and so on round the row. A lone clip in view loops on its own.
 * Hovering or focusing a card makes it the one that plays. The others show their photograph.
 *
 * What it does for efficiency:
 * - Nothing is fetched until the card is near the screen (`preload="none"` and no `src`).
 * - One clip plays at a time, and only while at least 40% of it is on screen.
 * - It never loads for a visitor who prefers reduced motion or has Save-Data on.
 * - A clip that fails to load is dropped from the turns, so it cannot hold up the others.
 *
 * A visitor can pause (WCAG 2.2.2). One button pauses the whole group, until they press play.
 */

type Entry = { el: HTMLElement; visible: boolean };

type Api = {
  register: (id: string, el: HTMLElement) => () => void;
  setVisible: (id: string, visible: boolean) => void;
  /** The clip has ended. Returns the id that plays next, which may be the same clip. */
  advance: (id: string) => string | null;
  hover: (id: string) => void;
  drop: (id: string) => void;
  togglePaused: () => void;
};

type Group = { api: Api; activeId: string | null; paused: boolean; lone: boolean };

const GroupContext = createContext<Group | null>(null);

/** Document order, so "next" means the next card along the row. */
function inRowOrder(a: [string, Entry], b: [string, Entry]) {
  return a[1].el.compareDocumentPosition(b[1].el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}

export function LoopVideoGroup({ children }: { children: React.ReactNode }) {
  const entries = useRef(new Map<string, Entry>());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [lone, setLone] = useState(true);

  const visibleIds = useCallback(
    () =>
      [...entries.current.entries()]
        .filter(([, entry]) => entry.visible)
        .sort(inRowOrder)
        .map(([id]) => id),
    [],
  );

  /** Keep the current clip while it is in view. Otherwise hand over to the first in view. */
  const elect = useCallback(() => {
    const visible = visibleIds();
    setLone(visible.length <= 1);
    setActiveId((current) => (current && visible.includes(current) ? current : (visible[0] ?? null)));
  }, [visibleIds]);

  /* Clips report in one by one. Waiting a frame lets them all arrive, so the first in the row leads. */
  const queued = useRef(false);
  const scheduleElect = useCallback(() => {
    if (queued.current) return;
    queued.current = true;
    requestAnimationFrame(() => {
      queued.current = false;
      elect();
    });
  }, [elect]);

  const api = useMemo<Api>(
    () => ({
      register: (id, el) => {
        entries.current.set(id, { el, visible: false });
        return () => {
          entries.current.delete(id);
          scheduleElect();
        };
      },
      setVisible: (id, visible) => {
        const entry = entries.current.get(id);
        if (!entry) return;
        entry.visible = visible;
        scheduleElect();
      },
      advance: (id) => {
        const visible = visibleIds();
        if (!visible.length) return null;
        const next = visible[(visible.indexOf(id) + 1) % visible.length];
        setActiveId(next);
        return next;
      },
      hover: (id) => {
        if (visibleIds().includes(id)) setActiveId(id);
      },
      drop: (id) => {
        entries.current.delete(id);
        scheduleElect();
      },
      togglePaused: () => setPaused((value) => !value),
    }),
    [scheduleElect, visibleIds],
  );

  const value = useMemo(() => ({ api, activeId, paused, lone }), [api, activeId, paused, lone]);
  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>;
}

export function LoopVideo(props: { src: string; poster: string; alt: string; sizes: string }) {
  const group = useContext(GroupContext);
  // Outside a group a clip is a group of one: it plays and loops on its own.
  if (!group) {
    return (
      <LoopVideoGroup>
        <Clip {...props} />
      </LoopVideoGroup>
    );
  }
  return <Clip {...props} />;
}

function Clip({ src, poster, alt, sizes }: { src: string; poster: string; alt: string; sizes: string }) {
  const group = useContext(GroupContext)!;
  const { api } = group;
  const id = useId();
  const holder = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);

  const isActive = group.activeId === id;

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

  /* Join the group, load a little before the card arrives, and report when it is in view. */
  useEffect(() => {
    const el = holder.current;
    if (!el || !allowed) return;
    const card = el.closest("article") ?? el;
    const unregister = api.register(id, el);
    const load = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "0px 400px" },
    );
    const watch = new IntersectionObserver(([entry]) => api.setVisible(id, entry.isIntersecting), {
      threshold: 0.4,
    });
    load.observe(el);
    watch.observe(el);
    // The whole card is the target, not just the picture, so text over it does not block it.
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") api.hover(id);
    };
    const onFocus = () => api.hover(id);
    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("focusin", onFocus);
    return () => {
      load.disconnect();
      watch.disconnect();
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("focusin", onFocus);
      unregister();
    };
  }, [allowed, api, id]);

  /* Play while it is this clip's turn. When the turn passes, go back to the first frame. */
  const shouldPlay = allowed && near && isActive && !group.paused;
  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    if (shouldPlay) {
      void clip.play().catch(() => undefined);
    } else {
      clip.pause();
      if (!isActive) clip.currentTime = 0;
    }
  }, [shouldPlay, isActive]);

  const onEnded = () => {
    const clip = video.current;
    if (!clip) return;
    // Alone in view, the clip plays again. Otherwise the turn passes to the next.
    if (api.advance(id) === id) {
      clip.currentTime = 0;
      void clip.play().catch(() => undefined);
    }
  };

  const shown = playing && isActive;

  return (
    <div ref={holder} className="absolute inset-0">
      <Image src={poster} alt={alt} fill sizes={sizes} className="object-cover" />
      {allowed ? (
        <>
          <video
            ref={video}
            src={near ? src : undefined}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              shown ? "opacity-100" : "opacity-0"
            }`}
            muted
            loop={group.lone}
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            onEnded={onEnded}
            onError={() => {
              setPlaying(false);
              api.drop(id);
            }}
            onStalled={() => setPlaying(false)}
          />
          {shown ? (
            <button
              type="button"
              onClick={api.togglePaused}
              aria-label={group.paused ? "Play videos" : "Pause videos"}
              className="absolute right-3 bottom-3 z-10 flex h-9 w-9 items-center justify-center border border-white/30 bg-black/60 text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                {group.paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
              </svg>
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
