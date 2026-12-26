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
