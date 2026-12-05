import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource/archivo-black/latin-400.css";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3002"),
  ),
  title: "VidLash — Any topic. Now explained.",
  description:
    "Turn any topic into a 30–60 second vertical explainer video taught by a character, with an AI script, voice, lip-synced scenes, and word-by-word captions.",
  openGraph: {
    title: "VidLash — Any topic. Now explained.",
    description:
      "Type a topic, pick a character, and get a short explainer video with captions.",
    images: [{ url: "/images/hero-studio.webp", width: 1672, height: 941 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VidLash — Any topic. Now explained.",
    images: ["/images/hero-studio.webp"],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={GeistSans.variable}
    >
      <body>{children}</body>
    </html>
  );
}
