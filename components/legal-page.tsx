import Link from "next/link";
import type { ReactNode } from "react";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/app-url";
import { LEGAL_LINKS, LEGAL_UPDATED } from "@/lib/legal";
import { Logo } from "./icons";
import { SiteFooter } from "./site-footer";

export function LegalPage({
  title,
  intro,
  path,
  children,
}: {
  title: string;
  intro: ReactNode;
  path: (typeof LEGAL_LINKS)[number]["href"];
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link href="/" aria-label="VidLash home">
          <Logo />
        </Link>
        <div className="header-actions">
          <Link className="vl-signin" href={LOGIN_URL}>
            Sign in
          </Link>
          <Link className="button button-small" href={SIGNUP_URL}>
            Start creating
          </Link>
        </div>
      </header>
      <main id="main" className="vl-legal">
        <aside className="vl-legal-side">
          <nav aria-label="Legal documents">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={l.href === path ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>
        <article className="vl-legal-doc">
          <p className="vl-legal-kicker">LEGAL · LAST UPDATED {LEGAL_UPDATED.toUpperCase()}</p>
          <h1>{title}</h1>
          <div className="vl-legal-intro">{intro}</div>
          {children}
        </article>
      </main>
      <SiteFooter loginUrl={LOGIN_URL} />
    </>
  );
}
