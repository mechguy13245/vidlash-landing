"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { Icon, Logo } from "./icons";
import PricingSection from "./ui/pricing-section";
import CurvedLensCarousel from "./ui/3d-curved-carousel";
import { clip, poster, type ShowcaseId } from "@/lib/showcase";
import AutoplayVideo from "./autoplay-video";
const stories: {
  id: ShowcaseId;
  title: string;
  genre: string;
  image: string;
  line: string;
  duration: string;
  color: string;
}[] = [
  {
    id: "5S0woo3yfyg",
    title: "Kubernetes vs Docker, explained simply",
    genre: "TECH",
    image: poster("5S0woo3yfyg", 800, 1000, 3),
    line: "Does Kubernetes replace Docker? No. They team up.",
    duration: "01:07",
    color: "green",
  },
  {
    id: "6fNRT8J063A",
    title: "A cartoon family teaches everyday English",
    genre: "LANGUAGE",
    image: poster("6fNRT8J063A", 800, 1000, 3),
    line: "Short scenes, one phrase at a time.",
    duration: "00:20",
    color: "blue",
  },
  {
    id: "MIMeRFku8RA",
    title: "How to negotiate in English like a pro",
    genre: "BUSINESS ENGLISH",
    image: poster("MIMeRFku8RA", 800, 1000, 3),
    line: "A first-class upgrade, one sentence at a time.",
    duration: "01:09",
    color: "pink",
  },
  {
    id: "nr_T6HCr4oM",
    title: "Why baby kangaroos never leave the pouch",
    genre: "NATURE",
    image: poster("nr_T6HCr4oM", 800, 1000, 44),
    line: "The pouch is doing more than you think.",
    duration: "00:49",
    color: "ocean",
  },
  {
    id: "uSZt-kEO3a0",
    title: "Learn English every day",
    genre: "LANGUAGE",
    image: poster("uSZt-kEO3a0", 800, 1000, 3),
    line: "Don’t say “the spider is hanging”.",
    duration: "00:40",
    color: "brown",
  },
];
const storySlides = stories.map((story) => ({
  title: story.title,
  kicker: story.genre,
  caption: story.line,
  image: story.image,
  alt: `Example Short (${story.genre.toLowerCase()}): ${story.title}`,
}));
export default function Landing({ studioUrl }: { studioUrl: string }) {
  const [menu, setMenu] = useState(false);
  const [format, setFormat] = useState<"short" | "long">("short");
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div>
        <div className="hero-world">
          <header className="site-header">
            <Link href="/" aria-label="VidLash home">
              <Logo />
            </Link>
            <nav
              id="mobile-nav"
              className={menu ? "site-nav open" : "site-nav"}
              aria-label="Main navigation"
            >
              {[
                ["#features", "Features"],
                ["#formats", "Formats"],
                ["#pricing", "Pricing"],
              ].map(([href, text]) => (
                <a key={href} href={href} onClick={() => setMenu(false)}>
                  {text}
                </a>
              ))}
            </nav>
            <div className="header-actions">
              <Link className="button button-small" href={studioUrl}>
                {studioUrl.startsWith("#") ? "See it work" : "Make a video"}
              </Link>
              <button
                className="menu-button"
                aria-label={menu ? "Close navigation" : "Open navigation"}
                aria-expanded={menu}
                aria-controls="mobile-nav"
                onClick={() => setMenu(!menu)}
              >
                <Icon name={menu ? "close" : "menu"} />
              </button>
            </div>
          </header>
          <main id="main">
            <section className="hero" aria-labelledby="hero-title">
              <span className="hero-kicker">
                <span className="asterisk">✳</span> A SARCASTIC DAD EXPLAINS
                DOCKER
              </span>
              <h1 id="hero-title">
                TEACH ANYTHING.
                <br />
                <span>GET WATCHED.</span>
              </h1>
              <p className="hero-description">
                Type a topic. Pick a character. Get a scroll-stopping
                <br className="mobile-break" /> 60-second explainer, voiced,
                <br className="desktop-break" /> lip-synced, and captioned.
                Nobody has to know you didn’t film it.
              </p>
              <div className="hero-actions">
                <Link className="button" href={studioUrl}>
                  Make my first video
                  <Icon name="spark" size={18} />
                </Link>
                <a className="watch-button" href="#stories">
                  <span>
                    <Icon name="play" size={15} />
                  </span>
                  See what it makes
                </a>
              </div>
              <div className="hero-note">
                <span>NO CAMERA</span>
                <i />
                <span>NO EDITING</span>
                <i />
                <span>NO VOICEOVER</span>
              </div>
            </section>
            <section
              className="story-showcase"
              id="stories"
              aria-label="Example Shorts"
            >
              <CurvedLensCarousel
                slides={storySlides}
                label="EXAMPLE SHORTS"
                background="transparent"
                ink="#211a17"
                height="360px"
                photosOnly
                autoScroll
                bend={0.55}
                className="hero-lens-carousel"
              />
            </section>
          </main>
        </div>
        <div className="platform-strip">
          <span>MADE FOR THE FEED</span>
          <div>
            <span className="platform-logo youtube">
              <b>▶</b>YouTube
            </span>
            <span className="platform-logo instagram">
              <span>◎</span>Instagram
            </span>
            <span className="platform-logo tiktok">
              <b>♪</b>TikTok
            </span>
            <span className="platform-logo shorts">
              <Icon name="phone" size={21} />
              Shorts
            </span>
          </div>
          <span>HOOKED IN ONE SECOND. DONE IN SIXTY.</span>
        </div>
        <section className="section why-section" id="features">
          <div className="section-heading centered">
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>
              TOPIC IN.
              <br />
              <span>VIDEO OUT.</span>
            </h2>
            <p>
              No timeline. No camera. No voice actor.
              <br />
              Just type the thing you wish people understood.
            </p>
          </div>
          <div className="reason-grid">
            <article className="reason-card">
              <div className="reason-art idea-art">
                <div className="paper">
                  <span className="paper-title">TODAY’S TOPIC…</span>
                  <p>
                    “How does JWT
                    <br />
                    authentication work?”
                  </p>
                  <div className="paper-line" />
                  <div className="paper-line short" />
                  <span className="paper-caret" />
                </div>
                <span className="art-sticker">OKAY, THAT’S A HOOK.</span>
              </div>
              <span className="card-eyebrow">THE SCRIPT</span>
              <h3>It writes the hook for you.</h3>
              <p>
                The first second decides if they stay. Pick funny, ELI5,
                fast-paced, or story mode, and get a script built to keep
                thumbs still. Change any line you want.
              </p>
            </article>
            <article className="reason-card">
              <div className="reason-art look-art">
                <div className="look-mini look-one">
                  <img src={poster("6fNRT8J063A", 360, 480, 3)} alt="A 3D cartoon teacher character" />
                  <span>PICK ONE</span>
                </div>
                <div className="look-mini look-two">
                  <img src={poster("e6hZ4KmvZt4", 360, 480, 3)} alt="A realistic presenter character" />
                  <span>UPLOAD YOURS</span>
                </div>
                <span className="look-plus">✳</span>
              </div>
              <span className="card-eyebrow">THE CHARACTER</span>
              <h3>Someone they’ll actually listen to.</h3>
              <p>
                A sarcastic dad. A gadget cat. A brooding rooftop vigilante. A
                wise tech wizard. Pick one, or upload your own, and give it the
                perfect voice.
              </p>
            </article>
            <article className="reason-card">
              <div className="reason-art cut-art">
                <div className="mini-editor">
                  <div className="editor-top">
                    <i />
                    <i />
                    <i />
                    <span>BABY KANGAROOS</span>
                  </div>
                  <div className="editor-preview">
                    <AutoplayVideo
                      src={clip("nr_T6HCr4oM", 480, 40, 8)}
                      poster={poster("nr_T6HCr4oM", 480, 300, 44)}
                      aria-label="Example Short about baby kangaroos"
                    />
                    <span>the pouch is a nursery.</span>
                  </div>
                  <div className="mini-tracks">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="wave-track">▂▅▃▆▇▃▅▂▃▇▅▃▂▆▅▂▃▆▇▃▅▂▃▇▅▃▂</div>
                  <div className="playhead" />
                </div>
              </div>
              <span className="card-eyebrow">THE SCENES</span>
              <h3>One bad scene? Redo just that one.</h3>
              <p>
                Every scene gets its own voice, visuals, and talking clip.
                Don’t love one? Remake it and keep the rest. Captions pop in
                word by word, the way the feed likes them.
              </p>
            </article>
          </div>
        </section>
        <section className="section format-section" id="formats">
          <div className="format-copy">
            <span className="eyebrow">
              BUILT FOR REELS, TIKTOK & SHORTS
            </span>
            <h2>
              SOME TOPICS
              <br />
              NEED A MINUTE.
              <br />
              <span>SOME NEED MORE.</span>
            </h2>
            <p>
              Today: 30 to 60-second vertical explainers, made to be watched
              to the end. Next: long-form for YouTube.
            </p>
            <div
              className="format-tabs"
              role="tablist"
              aria-label="Video format"
            >
              <button
                role="tab"
                id="tab-short"
                aria-controls="format-panel"
                aria-selected={format === "short"}
                onClick={() => setFormat("short")}
              >
                <Icon name="phone" size={17} />
                Short-form
              </button>
              <button
                role="tab"
                id="tab-long"
                aria-controls="format-panel"
                aria-selected={format === "long"}
                onClick={() => setFormat("long")}
              >
                <Icon name="screen" size={18} />
                Long-form · Soon
              </button>
            </div>
            <div
              id="format-panel"
              role="tabpanel"
              aria-labelledby={`tab-${format}`}
            >
              <h3>
                {format === "short"
                  ? "Hook. Explain. Payoff. Done."
                  : "Long-form is on the way."}
              </h3>
              <p>
                {format === "short"
                  ? "A hook in the first second. Four to six fast scenes. Captions that pop word by word. Ready to post the moment it’s done."
                  : "Two- to five-minute YouTube explainers with chapters and diagrams. Not live yet. Short-form first."}
              </p>
              <span className="format-meta">
                {format === "short"
                  ? "9:16 PORTRAIT · 30–60 SECONDS"
                  : "16:9 LANDSCAPE · COMING SOON"}
              </span>
            </div>
          </div>
          <div className={`format-art ${format === "long" ? "wide" : ""}`}>
            <span className="format-doodle">
              THE SAME TOPIC.
              <br />A DIFFERENT FRAME.
            </span>
            <div className="format-device">
              {format === "short" ? (
                <AutoplayVideo
                  key="short"
                  src={clip("MIMeRFku8RA", 540, 0, 10)}
                  poster={poster("MIMeRFku8RA", 540, 960, 1)}
                  aria-label="Example vertical Short: negotiating in English"
                />
              ) : (
                <img src="/images/ocean.jpg" alt="Ocean explainer in a landscape frame" />
              )}
              <span className="format-device-label">
                {format === "short" ? "EXAMPLE SHORT" : "LONG-FORM CONCEPT"}
              </span>
              <div className="format-caption">
                {format === "short" ? null : (
                  <>
                    THE WATER CYCLE,
                    <br />
                    <em>in depth.</em>
                  </>
                )}
              </div>
              <div className="format-progress">
                <span />
                <b>{format === "short" ? "00:12 / 01:09" : "02:14 / 04:30"}</b>
              </div>
            </div>
            <span className="format-measure">
              {format === "short" ? "9 : 16" : "16 : 9"}
            </span>
          </div>
        </section>
        <PricingSection studioUrl={studioUrl} />
        <section className="closing-section" id="get-started">
          <span className="closing-asterisk">✳</span>
          <span className="eyebrow">THAT THING YOU KEEP EXPLAINING?</span>
          <h2>
            MAKE IT
            <br />
            MAKE <span>SENSE.</span>
          </h2>
          <p>
            Type it once. Let a character teach it.
            <br />
            Then post it like you planned it all along.
          </p>
          <Link
            className="button button-cream"
            href={studioUrl.startsWith("#") ? "#stories" : studioUrl}
          >
            {studioUrl.startsWith("#")
              ? "See what it makes"
              : "Make my first video"}
            <Icon name="spark" size={18} />
          </Link>
          <span className="closing-note">NO CAMERA REQUIRED. NO DIGNITY LOST.</span>
        </section>
        <footer className="site-footer">
          <div className="footer-top">
            <div>
              <Link href="/" aria-label="VidLash home">
                <Logo />
              </Link>
              <p>Make anything make sense.</p>
            </div>
            <div className="footer-links">
              <div>
                <h3>THE STUDIO</h3>
                <Link href={studioUrl}>Make a video</Link>
                <a href="#features">Features</a>
                <a href="#formats">Video formats</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div>
                <h3>GET INSPIRED</h3>
                <a href="#stories">See what it makes</a>
              </div>
            </div>
          </div>
          <div className="footer-wordmark" aria-hidden="true">
            VIDLASH<span>✳</span>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} VidLash.</span>
            <span>MADE FOR PEOPLE WHO EXPLAIN THINGS ON THE INTERNET.</span>
            <a href="#main">Back to the beginning</a>
          </div>
        </footer>
      </div>
    </>
  );
}
