/**
 * Example Shorts from the team's own YouTube channels, hosted on Cloudinary
 * (cloud "acwduyhx", folder vidlash/showcase). These were not made with
 * VidLash, so they're labelled as format examples, not product output.
 */
const BASE = "https://res.cloudinary.com/acwduyhx/video/upload";

export const SHOWCASE = [
  { id: "5S0woo3yfyg", topic: "Kubernetes vs Docker", detail: "explained simply · story mode · 67 seconds" },
  { id: "ZsBBxUzUOG0", topic: "Docker vs Kubernetes", detail: "what's actually the difference · fast tech" },
  { id: "YbbX9Cf_tx0", topic: "one tiny code mistake", detail: "that destroyed $460 million in 45 minutes · story" },
  { id: "MIMeRFku8RA", topic: "how to negotiate in English", detail: "a first-class upgrade, one sentence at a time" },
  { id: "6fNRT8J063A", topic: "everyday English", detail: "taught by a 3D cartoon teacher · 20 seconds" },
  { id: "uSZt-kEO3a0", topic: "English you'll use every day", detail: "a presenter, one phrase at a time · 40 seconds" },
  { id: "e6hZ4KmvZt4", topic: "speaking English naturally", detail: "say it like a native · 33 seconds" },
  { id: "nr_T6HCr4oM", topic: "why baby kangaroos never leave the pouch", detail: "nature · 49 seconds" },
] as const;

export type ShowcaseId = (typeof SHOWCASE)[number]["id"];

/** A short excerpt for the original video format references. */
export function clip(id: ShowcaseId, w: number, from = 0, seconds = 8) {
  return `${BASE}/so_${from},eo_${from + seconds},w_${w},q_auto,vc_auto/vidlash/showcase/${id}.mp4`;
}

export const VIDLASH_SHOWCASE = [
  { id: "pizza", title: "How many slices are left?", category: "MATH", captionStyle: "Pop" },
  { id: "daytime-moon", title: "Why can you see the Moon by day?", category: "SCIENCE", captionStyle: "Marker" },
  { id: "barcos", title: "¿Por qué flotan los barcos?", category: "SCIENCE · ESPAÑOL", captionStyle: "Classic", language: "es" },
  { id: "condensation", title: "Why does a cold glass get wet?", category: "SCIENCE", captionStyle: "Pop" },
  { id: "ai", title: "What is AI?", category: "TECH", captionStyle: "Marker" },
  { id: "0", title: "How do rainbows form?", category: "SCIENCE", captionStyle: "Pop" },
  { id: "1", title: "Why does thunder come after lightning?", category: "SCIENCE", captionStyle: "Pop" },
  { id: "2", title: "Why does metal feel colder than wood?", category: "SCIENCE", captionStyle: "Pop" },
  { id: "3", title: "What makes bread rise?", category: "SCIENCE", captionStyle: "Pop" },
] as const;

export type VidLashDemo = (typeof VIDLASH_SHOWCASE)[number];

export function demoAsset(id: VidLashDemo["id"], extension: "mp4" | "jpg") {
  return `/lesson-previews/${id}.${extension}`;
}
