const paths: Record<string, string> = {
  play: "m9 5 10 7-10 7z",
  close: "m6 6 12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  chevron: "m6 9 6 6 6-6",
  film: "M4 3h16v18H4zM4 8h16M4 16h16M8 3v18M16 3v18",
  text: "M4 5h16M12 5v15M8 20h8",
  sound: "M3 10h4l5-5v14l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
  image: "M3 3h18v18H3zM3 16l6-6 6 6 3-3 3 3M16 7h.01",
  sliders: "M4 7h16M4 17h16M9 4v6M15 14v6",
  phone: "M7 2h10v20H7zM10 18h4",
  screen: "M3 4h18v13H3zM12 17v4M7 21h10",
  check: "m5 12 4 4L19 6",
  download: "M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4",
  menu: "M4 6h16M4 12h16M4 18h16",
  spark: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",
  globe:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18",
  back: "m14 5-7 7 7 7",
};
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.film} />
    </svg>
  );
}
export function Logo() {
  return (
    <span className="logo-type">
      VIDLASH<span className="logo-star">✳</span>
    </span>
  );
}
