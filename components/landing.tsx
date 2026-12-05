"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { Icon, Logo } from "./icons";
import PricingSection from "./ui/pricing-section";
import CurvedLensCarousel from "./ui/3d-curved-carousel";
const stories = [
  {
    id: "forest",
    title: "How photosynthesis works",
    genre: "BIOLOGY",
    image: "/images/forest.jpg",
    line: "Every leaf is a tiny solar panel.",
    duration: "00:30",
    color: "green",
  },
  {
    id: "space",
    title: "How GPS finds you",
    genre: "PHYSICS",
    image: "/images/space.jpg",
    line: "Four satellites, one tiny timing trick.",
    duration: "00:45",
    color: "blue",
  },
  {
    id: "city",
    title: "How the internet reaches you",
    genre: "TECH",
    image: "/images/city.jpg",
    line: "Your request just crossed an ocean.",
    duration: "00:30",
    color: "pink",
  },
  {
    id: "ocean",
    title: "The water cycle",
    genre: "EARTH SCIENCE",
    image: "/images/ocean.jpg",
    line: "The water you drink is very, very old.",
    duration: "00:45",
    color: "ocean",
  },
  {
    id: "mountain",
    title: "How mountains form",
    genre: "GEOLOGY",
    image: "/images/mountain.jpg",
    line: "Two plates collide. Very, very slowly.",
    duration: "01:00",
    color: "brown",
  },
];
const storySlides = stories.map((story) => ({
  title: story.title,
  kicker: story.genre,
  caption: story.line,
  image: story.image,
  alt: `${story.genre.toLowerCase()} explainer concept: ${story.title}`,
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
                {studioUrl.startsWith("#") ? "Explore VidLash" : "Open studio"}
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
                <span className="asterisk">✳</span> AI EXPLAINER VIDEOS.
                CHARACTER-LED.
              </span>
              <h1 id="hero-title">
                ANY TOPIC.
                <br />
                <span>NOW EXPLAINED.</span>
              </h1>
              <p className="hero-description">
                Type a topic. Get a short video taught by a character.
                <br className="mobile-break" /> Script, voice, lip-synced
                <br className="desktop-break" /> scenes, and captions. Edit any
                step, then download the MP4.
              </p>
              <div className="hero-actions">
                <Link className="button" href={studioUrl}>
                  Explain a topic
                  <Icon name="spark" size={18} />
                </Link>
                <a className="watch-button" href="#stories">
                  <span>
                    <Icon name="play" size={15} />
                  </span>
                  See topic ideas
                </a>
              </div>
              <div className="hero-note">
                <span>30–60 SECONDS</span>
                <i />
                <span>9:16 VERTICAL</span>
                <i />
                <span>AUTO CAPTIONS</span>
              </div>
            </section>
            <section
              className="story-showcase"
              id="stories"
              aria-label="Explainer concept previews"
            >
              <CurvedLensCarousel
                slides={storySlides}
                label="VIDLASH EXPLAINER CONCEPTS"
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
          <span>BUILT FOR THE SCROLL</span>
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
          <span>ONE TOPIC. SIXTY SECONDS.</span>
        </div>
        <section className="section why-section" id="features">
          <div className="section-heading centered">
            <span className="eyebrow">LESS EDITING. MORE EXPLAINING.</span>
            <h2>
              A WHOLE EXPLAINER.
              <br />
              <span>WITHOUT THE WHOLE PRODUCTION.</span>
            </h2>
            <p>
              Dry topics deserve better than a slide deck.
              <br />
              Every step lives on one canvas, from the topic to the final MP4.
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
                <span className="art-sticker">HOOK FIRST.</span>
              </div>
              <span className="card-eyebrow">THE SCRIPT</span>
              <h3>One topic is all it takes.</h3>
              <p>
                Pick a length and a tone: funny, ELI5, fast-paced, or
                storytelling. Get a hook-first script in short scenes, then edit
                every line.
              </p>
            </article>
            <article className="reason-card">
              <div className="reason-art look-art">
                <div className="look-mini look-one">
                  <img src="/images/mountain.jpg" alt="Character preset example" />
                  <span>PRESETS</span>
                </div>
                <div className="look-mini look-two">
                  <img src="/images/forest.jpg" alt="Your own character example" />
                  <span>YOUR OWN</span>
                </div>
                <span className="look-plus">✳</span>
              </div>
              <span className="card-eyebrow">THE TEACHER</span>
              <h3>Pick who does the talking.</h3>
              <p>
                Choose an original character, like a wise tech wizard or a
                sarcastic dad, or upload your own. Pair it with a voice that
                fits.
              </p>
            </article>
            <article className="reason-card">
              <div className="reason-art cut-art">
                <div className="mini-editor">
                  <div className="editor-top">
                    <i />
                    <i />
                    <i />
                    <span>THE WATER CYCLE</span>
                  </div>
                  <div className="editor-preview">
                    <img
                      src="/images/ocean.jpg"
                      alt="Ocean scene in an illustrative explainer"
                    />
                    <span>it all starts here.</span>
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
              <h3>Fix one scene, not the whole video.</h3>
              <p>
                Every scene gets its own voice, visual, and talking clip. If
                one looks off, regenerate just that one. Captions come baked
                in.
              </p>
            </article>
          </div>
        </section>
        <section className="section format-section" id="formats">
          <div className="format-copy">
            <span className="eyebrow">
              SHORT-FORM NOW. LONG-FORM NEXT.
            </span>
            <h2>
              SOME TOPICS
              <br />
              NEED A MINUTE.
              <br />
              <span>SOME NEED MORE.</span>
            </h2>
            <p>
              Start with 30 to 60-second vertical explainers for the feed.
              Longer YouTube explainers are on the way.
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
                  ? "Made for the next scroll."
                  : "Coming next: room to go deeper."}
              </h3>
              <p>
                {format === "short"
                  ? "Vertical explainers for Reels, TikTok, and YouTube Shorts. A hook in the first second, four to six quick scenes, and word-by-word captions."
                  : "Two- to five-minute landscape explainers for YouTube, with chapters and diagrams. Not available yet."}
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
              <img
                src={
                  format === "short"
                    ? "/images/mountain.jpg"
                    : "/images/ocean.jpg"
                }
                alt={
                  format === "short"
                    ? "Mountain explainer in a portrait frame"
                    : "Ocean explainer in a landscape frame"
                }
              />
              <span className="format-device-label">
                A VIDLASH EXPLAINER CONCEPT
              </span>
              <div className="format-caption">
                {format === "short" ? (
                  <>
                    HOW MOUNTAINS
                    <br />
                    <em>actually form.</em>
                  </>
                ) : (
                  <>
                    THE WATER CYCLE,
                    <br />
                    <em>in depth.</em>
                  </>
                )}
              </div>
              <div className="format-progress">
                <span />
                <b>{format === "short" ? "00:12 / 01:00" : "02:14 / 04:30"}</b>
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
          <span className="eyebrow">THAT TOPIC YOU KEEP EXPLAINING?</span>
          <h2>
            GIVE IT
            <br />A <span>VOICE.</span>
          </h2>
          <p>
            The VidLash studio is on its way.
            <br />
            Your first explainer starts here.
          </p>
          <Link
            className="button button-cream"
            href={studioUrl.startsWith("#") ? "#stories" : studioUrl}
          >
            {studioUrl.startsWith("#")
              ? "See topic ideas"
              : "Explain a topic"}
            <Icon name="spark" size={18} />
          </Link>
          <span className="closing-note">SIXTY SECONDS IS PLENTY.</span>
        </section>
        <footer className="site-footer">
          <div className="footer-top">
            <div>
              <Link href="/" aria-label="VidLash home">
                <Logo />
              </Link>
              <p>Big topics. Short videos.</p>
            </div>
            <div className="footer-links">
              <div>
                <h3>THE STUDIO</h3>
                <Link href={studioUrl}>Explain a topic</Link>
                <a href="#features">Features</a>
                <a href="#formats">Video formats</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div>
                <h3>GET INSPIRED</h3>
                <a href="#stories">Topic ideas</a>
              </div>
            </div>
          </div>
          <div className="footer-wordmark" aria-hidden="true">
            VIDLASH<span>✳</span>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} VidLash.</span>
            <span>MADE FOR THE TOPICS WORTH EXPLAINING.</span>
            <a href="#main">Back to the beginning</a>
          </div>
        </footer>
      </div>
    </>
  );
}
