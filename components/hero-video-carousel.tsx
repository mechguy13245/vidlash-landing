"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { demoAsset, type VidLashDemo } from "@/lib/showcase";

export default function HeroVideoCarousel({ items }: { items: readonly VidLashDemo[] }) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playingId, setPlayingId] = useState<string>();
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const mutedRef = useRef(muted);
  const visibleRef = useRef(false);
  const pausedByViewer = useRef(false);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const go = (step: number) => setActive((a) => (a + step + count) % count);

  function start(v: HTMLVideoElement) {
    v.muted = mutedRef.current;
    v.play().catch((error) => {
      if (error.name === "AbortError" || v !== videoRef.current || pausedByViewer.current) return;
      // Audible playback refused (no interaction yet): fall back to muted.
      v.muted = true;
      mutedRef.current = true;
      setMuted(true);
      v.play().catch(() => {
        /* Still refused (e.g. low-power mode): the poster stays visible. */
      });
    });
  }

  function canAutoPlay() {
    return !pausedByViewer.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  useEffect(() => {
    const v = videoRef.current;
    if (v && visibleRef.current && canAutoPlay()) start(v);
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
        if (entry.isIntersecting && canAutoPlay()) start(v);
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    mutedRef.current = next;
    const v = videoRef.current;
    if (v) v.muted = next;
  };

  const current = items[active];
  const playing = playingId === current.id;

  function togglePlayback() {
    const v = videoRef.current;
    if (!v) return;
    if (!playing) {
      pausedByViewer.current = false;
      start(v);
    } else {
      pausedByViewer.current = true;
      v.pause();
    }
  }

  return (
    <div className="hv-root" ref={rootRef} role="region" aria-roledescription="carousel" aria-label="VidLash video examples">
      <p className="hv-origin">Made with VidLash</p>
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
                    src={demoAsset(item.id, "mp4")}
                    poster={demoAsset(item.id, "jpg")}
                    playsInline
                    preload="none"
                    onPlaying={() => setPlayingId(item.id)}
                    onPause={() => setPlayingId((id) => id === item.id ? undefined : id)}
                    onEnded={() => {
                      setPlayingId(undefined);
                      if (canAutoPlay()) go(1);
                    }}
                    onTimeUpdate={(e) => {
                      const v = e.currentTarget;
                      if (barRef.current && v.duration)
                        barRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
                    }}
                    aria-label={item.title}
                    lang={"language" in item ? item.language : undefined}
                  />
                  <button
                    type="button"
                    className="hv-sound"
                    onClick={toggleSound}
                    aria-label={muted ? "Unmute" : "Mute"}
                    aria-pressed={muted}
                  >
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <button
                    type="button"
                    className="hv-sound hv-play"
                    onClick={togglePlayback}
                    aria-label={playing ? "Pause video" : "Play video"}
                  >
                    {playing ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                  <span className="hv-bar" aria-hidden="true">
                    <span ref={barRef} />
                  </span>
                </>
              ) : (
                <button type="button" tabIndex={-1} className="hv-poster" onClick={() => setActive(index)}>
                  <img src={demoAsset(item.id, "jpg")} alt="" width={360} height={640} />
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
          <span className="hv-kicker">{current.category}</span>
          <strong lang={"language" in current ? current.language : undefined}>{current.title}</strong>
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
