import Link from "next/link";
import { BRAND, COMPANY, LEGAL_LINKS, assertCompanyComplete } from "@/lib/legal";
import { Logo } from "./icons";

export function SiteFooter({ loginUrl }: { loginUrl: string }) {
  assertCompanyComplete();
  return (
    <footer className="site-footer vl-footer">
      <div className="vl-footer-row">
        <Link href="/" aria-label="VidLash home">
          <Logo />
        </Link>
        <nav aria-label="Footer">
          <Link href="/#pricing">Video plans and pricing</Link>
          <Link href={loginUrl}>Sign in</Link>
        </nav>
      </div>
      <section className="video-resources" aria-labelledby="video-resources-title">
        <div>
          <h2 id="video-resources-title">AI explainer video maker</h2>
          <p>VidLash turns a question into a short educational video with narration, illustrations and captions for YouTube Shorts, Instagram Reels and TikTok.</p>
        </div>
        <div>
          <h3>Watch and learn</h3>
          <Link href="/#examples">Watch explainer videos</Link>
          <Link href="/#characters">Explore video formats</Link>
        </div>
        <div>
          <h3>Make a short</h3>
          <Link href="/guides/make-an-educational-short">How to make an educational short</Link>
          <Link href="/#get-started">Start with a question</Link>
        </div>
      </section>
      <div className="footer-wordmark" aria-hidden="true">
        VIDLASH<span>✳</span>
      </div>
      <div className="vl-legal-row">
        <address>
          {BRAND} is a trading name of {COMPANY.legalName}, {COMPANY.address}.{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </address>
        <nav aria-label="Legal">
          {LEGAL_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <span>
          © 2026 {COMPANY.legalName}, trading as {BRAND}.
        </span>
        <span>MADE FOR PEOPLE WHO EXPLAIN THINGS ON THE INTERNET.</span>
      </div>
    </footer>
  );
}
