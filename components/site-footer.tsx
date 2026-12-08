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
          <Link href="/#examples">Examples</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href={loginUrl}>Sign in</Link>
        </nav>
      </div>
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
