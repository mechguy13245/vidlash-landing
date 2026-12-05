"use client";
import { useEffect, useRef, type VideoHTMLAttributes } from "react";

/**
 * Muted looping video that plays only while on screen. React does not render
 * the `muted` attribute into server HTML, so browsers block autoplay until we
 * set it on the element and call play() after hydration. Honors reduced motion.
 */
export default function AutoplayVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {
            /* Autoplay can still be refused (e.g. low-power mode); the poster stays. */
          });
        } else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [props.src]);
  return <video ref={ref} muted loop playsInline preload="metadata" {...props} />;
}
