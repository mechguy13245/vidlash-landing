"use client";
import { useEffect, useRef, type VideoHTMLAttributes } from "react";

/**
 * Muted looping video that reliably autoplays. React does not render the
 * `muted` attribute into server HTML, so browsers block autoplay until we set
 * it on the element and call play() after hydration. Honors reduced motion.
 */
export default function AutoplayVideo(props: VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {
      /* Autoplay can still be refused (e.g. low-power mode); the poster stays. */
    });
  }, [props.src]);
  return <video ref={ref} muted loop playsInline preload="metadata" {...props} />;
}
