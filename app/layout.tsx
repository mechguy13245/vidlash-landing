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
  title: "VidLash — Your ideas. Now in motion.",
  description:
    "Turn your ideas into short-form and long-form AI story videos. Create your story, choose a visual style, and make every scene your own with VidLash.",
  openGraph: {
    title: "VidLash — Stories worth watching.",
    description:
      "A little idea. A whole new world. Meet your AI story video studio.",
    images: [{ url: "/images/hero-studio.webp", width: 1672, height: 941 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VidLash — Your ideas. Now in motion.",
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
