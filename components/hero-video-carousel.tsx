"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { clip, poster, type ShowcaseId } from "@/lib/showcase";

export type HeroVideo = { id: ShowcaseId; title: string; kicker: string };

/** Seconds of each Short to play before moving to the next one. */
const SEGMENT = 14;

/**
 * Coverflow of example Shorts. The centre card plays with sound and advances
 * when its segment ends; the others show a still frame. Browsers refuse audible
 * autoplay before the visitor interacts with the page, so it then plays muted
 * and turns the sound on at the first click or key press, unless the visitor
 * muted it. It pauses while scrolled out of view.
 */
export default function HeroVideoCarousel({ items }: { items: HeroVideo[] }) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const mutedRef = useRef(muted);
  const visibleRef = useRef(true);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const go = (step: number) => setActive((a) => (a + step + count) % count);

  const start = (v: HTMLVideoElement) => {
    v.muted = mutedRef.current;
    v.play().catch(() => {
      v.muted = true;
      setBlocked(true);
      v.play().catch(() => {
        /* Still refused (e.g. low-power mode): the poster stays visible. */
      });
    });
  };

  useEffect(() => {
    const v = videoRef.current;
    if (v && visibleRef.current) start(v);
  }, [active]);

  // Pause when the carousel scrolls out of view, resume when it returns.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        const v = videoRef.current;
        if (!v) return;
        if (entry.isIntersecting) start(v);
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  // After a blocked start, the first interaction anywhere turns the sound on.
  useEffect(() => {
    if (!blocked) return;
    const unlock = (event: Event) => {
      if ((event.target as Element | null)?.closest?.("[data-sound-toggle]")) return;
      setBlocked(false);
      const v = videoRef.current;
      if (v && !mutedRef.current) v.muted = false;
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [blocked]);

  const silent = muted || blocked;
  const toggleSound = () => {
    const next = !silent;
    setBlocked(false);
    setMuted(next);
    mutedRef.current = next;
    const v = videoRef.current;
    if (v) v.muted = next;
  };

  const current = items[active];

  return (
    <div className="hv-root" ref={rootRef} role="region" aria-roledescription="carousel" aria-label="Example Shorts">
      <div className="hv-stage">
        {items.map((item, index) => {
          let d = (index - active + count) % count;
          if (d > count / 2) d -= count;
          if (Math.abs(d) > 3) return null;
          const isActive = d === 0;
          return (
            <div
              key={item.id}
              className={`hv-card${isActive ? " is-active" : ""}`}
              style={
                {
                  "--d": d,
                  "--ad": Math.abs(d),
                  opacity: isActive ? 1 : [1, 0.8, 0.5, 0.25][Math.abs(d)],
                  zIndex: 10 - Math.abs(d),
                } as React.CSSProperties
              }
              aria-hidden={!isActive}
            >
              {isActive ? (
                <>
                  <video
                    key={item.id}
                    ref={videoRef}
                    src={clip(item.id, 540, 0, SEGMENT)}
                    poster={poster(item.id, 500, 888, 1)}
                    playsInline
                    preload="auto"
                    onEnded={() => go(1)}
                    onTimeUpdate={(e) => {
                      const v = e.currentTarget;
                      if (barRef.current && v.duration)
                        barRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
                    }}
                    aria-label={`Example Short: ${item.title}`}
                  />
                  <button
                    type="button"
                    data-sound-toggle
                    className="hv-sound"
                    onClick={toggleSound}
                    aria-label={silent ? "Unmute" : "Mute"}
                    aria-pressed={silent}
                  >
                    {silent ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  {blocked && !muted && <span className="hv-hint">Tap anywhere for sound</span>}
                  <span className="hv-bar">
                    <span ref={barRef} />
                  </span>
                </>
              ) : (
                <button type="button" tabIndex={-1} className="hv-poster" onClick={() => setActive(index)}>
                  <img src={poster(item.id, 500, 888, 1)} alt="" />
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div className="hv-meta">
        <button type="button" className="hv-nav" onClick={() => go(-1)} aria-label="Previous Short">
          <ChevronLeft size={18} />
        </button>
        <div className="hv-copy" aria-live="polite">
          <span className="hv-kicker">{current.kicker}</span>
          <strong>{current.title}</strong>
        </div>
        <button type="button" className="hv-nav" onClick={() => go(1)} aria-label="Next Short">
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="hv-dots">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={index === active ? "is-active" : ""}
            onClick={() => setActive(index)}
            aria-label={`Show example ${index + 1}`}
            aria-current={index === active}
          />
        ))}
      </div>
    </div>
  );
}
