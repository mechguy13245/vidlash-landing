import Script from "next/script";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource/archivo-black/latin-400.css";
import "./globals.css";
import "./landing.css";
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_ENV === "production"
        ? "https://vidlash.si"
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3002"),
  ),
  title: "AI Explainer Video Maker for Educational Shorts | VidLash",
  description:
    "Turn a question into a short educational video with narration, illustrations and captions.",
  openGraph: {
    title: "AI Explainer Video Maker for Educational Shorts | VidLash",
    description:
      "Watch short educational videos made with VidLash, then start your own.",
    images: [{ url: "/images/hero-studio.webp", width: 1672, height: 941 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Explainer Video Maker for Educational Shorts | VidLash",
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
      <body>
        {process.env.POSTHOG_PROJECT_TOKEN && (
          <Script
            id="helion-analytics"
            src="/helion-analytics.js"
            strategy="beforeInteractive"
            data-product="vidlash"
            data-surface="landing"
            data-project-token={process.env.POSTHOG_PROJECT_TOKEN}
          />
        )}
        {children}
      </body>
    </html>
  );
}
