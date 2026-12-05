import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource/archivo-black/latin-400.css";
import "./globals.css";
import "./landing.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3002"),
  ),
  title: "VidLash — Teach anything. Get watched.",
  description:
    "Type a topic, pick a character, and get a scroll-stopping 60-second explainer: voiced, lip-synced, and captioned. No camera, no editing.",
  openGraph: {
    title: "VidLash — Teach anything. Get watched.",
    description:
      "A sarcastic dad explains Docker. A gadget cat explains photosynthesis. Make yours in VidLash.",
    images: [{ url: "/images/hero-studio.webp", width: 1672, height: 941 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VidLash — Teach anything. Get watched.",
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
