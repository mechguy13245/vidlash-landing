import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { LOGIN_URL } from "@/lib/app-url";
import css from "./guide.module.css";

const description = "Turn one question into a short lesson. Work through a three-scene condensation script, watch the VidLash example, and check captions before exporting.";
const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to make an educational short",
  "description": "Turn one question into a short lesson. Work through a three-scene condensation script, watch the VidLash example, and check captions before exporting.",
  "url": "https://www.vidlash.si/guides/make-an-educational-short",
  "mainEntityOfPage": "https://www.vidlash.si/guides/make-an-educational-short",
  "datePublished": "2026-12-22",
  "author": {
    "@type": "Organization",
    "name": "VidLash",
    "url": "https://www.vidlash.si"
  },
  "inLanguage": "en"
};

export const metadata: Metadata = {
  title: "How to make an educational short | VidLash",
  description,
  alternates: { canonical: "https://www.vidlash.si/guides/make-an-educational-short" },
  openGraph: { type: "article", title: "How to make an educational short", description, url: "https://www.vidlash.si/guides/make-an-educational-short" },
};

export default function Guide() {
  return (
    <>
      <main className={css.page} id="main">
        <article>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
          <nav aria-label="Breadcrumb"><Link href="/">VidLash</Link> <span aria-hidden="true"> / </span> Guides</nav>
          <header>
            <h1>How to make an educational short</h1>
            <p className={css.intro}>Start with one question a viewer can answer after watching. Draft the answer in plain language, then pair each line with a visual that teaches it. This example uses a cold glass to show how condensation works. You can watch the VidLash preview and adapt the three-scene script to another lesson.</p>
            <p className={css.byline}>By VidLash · <time dateTime="2026-12-22">22 December 2026</time></p>
          </header>
          <h2>What goes in a three-scene explainer?</h2>
          <p>Begin with something a viewer can recognize, explain what caused it, and close by returning to the example. The narration below is a sample script you can adapt.</p>
          <div className={css.table} tabIndex={0} role="region" aria-label="Condensation storyboard">
            <table>
              <caption>Storyboard for a short lesson on condensation</caption>
              <thead><tr><th scope="col">Scene</th><th scope="col">Sample narration</th><th scope="col">Visual</th></tr></thead>
              <tbody>
                <tr><th scope="row">Question</th><td>Where did the water on this cold glass come from?</td><td>Show droplets on the outside of a glass.</td></tr>
                <tr><th scope="row">Explanation</th><td>Air touching the glass cools. Some water vapor in that air turns into liquid drops.</td><td>Show moist air meeting the cold surface.</td></tr>
                <tr><th scope="row">Recall</th><td>The drops came from the air around the glass.</td><td>Point to the drops on the outside again.</td></tr>
              </tbody>
            </table>
          </div>
          <figure>
            <video controls playsInline preload="none" poster="/lesson-previews/condensation.jpg" width={360} height={640} aria-label="VidLash condensation lesson preview">
              <source src="/lesson-previews/condensation.mp4" type="video/mp4" />
              <a href="/lesson-previews/condensation.mp4">Watch the condensation lesson preview</a>
            </video>
            <figcaption>Captioned VidLash preview. The sample narration above is a separate script for adapting the lesson.</figcaption>
          </figure>
          <h2>How do I check the lesson before exporting?</h2>
          <p>Play it once on a phone without sound. Check that the captions carry the answer and fit clear of the bottom edge. Then listen for mispronunciations and verify each factual claim. In VidLash, you can review the captioned preview and edit the script before exporting a clean MP4 on a paid plan.</p>
          <p><Link href="/#examples">Watch more VidLash examples</Link> or <Link href="/#pricing">compare the monthly plans</Link>.</p>
        </article>
      </main>
      <SiteFooter loginUrl={LOGIN_URL} />
    </>
  );
}
