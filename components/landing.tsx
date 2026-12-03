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
    title: "The forest remembers",
    genre: "FANTASY",
    image: "/images/forest.jpg",
    line: "Some stories grow in the quiet.",
    duration: "00:32",
    color: "green",
  },
  {
    id: "space",
    title: "The last signal",
    genre: "SCI-FI",
    image: "/images/space.jpg",
    line: "We thought we were alone.",
    duration: "00:45",
    color: "blue",
  },
  {
    id: "city",
    title: "After the city sleeps",
    genre: "MYSTERY",
    image: "/images/city.jpg",
    line: "Every window holds a secret.",
    duration: "00:28",
    color: "pink",
  },
  {
    id: "ocean",
    title: "A world below",
    genre: "DISCOVERY",
    image: "/images/ocean.jpg",
    line: "There’s more beneath the surface.",
    duration: "00:38",
    color: "ocean",
  },
  {
    id: "mountain",
    title: "The long way home",
    genre: "ADVENTURE",
    image: "/images/mountain.jpg",
    line: "The way back was only the beginning.",
    duration: "01:12",
    color: "brown",
  },
];
const storySlides = stories.map((story) => ({
  title: story.title,
  kicker: story.genre,
  caption: story.line,
  image: story.image,
  alt: `${story.genre.toLowerCase()} story concept: ${story.title}`,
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
                <span className="asterisk">✳</span> AI STORIES. YOUR POINT OF
                VIEW.
              </span>
              <h1 id="hero-title">
                YOUR IDEAS.
                <br />
                <span>NOW IN MOTION.</span>
              </h1>
              <p className="hero-description">
                Turn a thought into an AI story video.
                <br className="mobile-break" /> Short, long, or somewhere
                <br className="desktop-break" /> wonderfully in between. You
                bring the idea. We set the scene.
              </p>
              <div className="hero-actions">
                <Link className="button" href={studioUrl}>
                  Create your story
                  <Icon name="spark" size={18} />
                </Link>
                <a className="watch-button" href="#stories">
                  <span>
                    <Icon name="play" size={15} />
                  </span>
                  Find your inspiration
                </a>
              </div>
              <div className="hero-note">
                <span>SHORT-FORM</span>
                <i />
                <span>LONG-FORM</span>
                <i />
                <span>ALL YOU</span>
              </div>
            </section>
            <section
              className="story-showcase"
              id="stories"
              aria-label="Story concept previews"
            >
              <CurvedLensCarousel
                slides={storySlides}
                label="VIDLASH STORY CONCEPTS"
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
          <span>MADE TO GO PLACES</span>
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
          <span>YOUR STORY. EVERY SCREEN.</span>
        </div>
        <section className="section why-section" id="features">
          <div className="section-heading centered">
            <span className="eyebrow">LESS FRICTION. MORE FICTION.</span>
            <h2>
              A WHOLE PRODUCTION.
              <br />
              <span>WITHOUT THE WHOLE PRODUCTION.</span>
            </h2>
            <p>
              The story in your head deserves more than a notes app.
              <br />
              Meet your creative studio, from the first line to the final scene.
            </p>
          </div>
          <div className="reason-grid">
            <article className="reason-card">
              <div className="reason-art idea-art">
                <div className="paper">
                  <span className="paper-title">A STORY STARTS WITH…</span>
                  <p>
                    “What if the last person
                    <br />
                    on Earth heard a knock?”
                  </p>
                  <div className="paper-line" />
                  <div className="paper-line short" />
                  <span className="paper-caret" />
                </div>
                <span className="art-sticker">THAT’S A GOOD ONE.</span>
              </div>
              <span className="card-eyebrow">THE IDEA</span>
              <h3>A spark is all it takes.</h3>
              <p>
                A thought, a rough script, a midnight what-if. Start where you
                are and give your story somewhere to go.
              </p>
            </article>
            <article className="reason-card">
              <div className="reason-art look-art">
                <div className="look-mini look-one">
                  <img src="/images/mountain.jpg" alt="Mountain visual style" />
                  <span>CINEMATIC</span>
                </div>
                <div className="look-mini look-two">
                  <img src="/images/forest.jpg" alt="Forest visual style" />
                  <span>DREAMLIKE</span>
                </div>
                <span className="look-plus">✳</span>
              </div>
              <span className="card-eyebrow">THE LOOK</span>
              <h3>Your world. Your rules.</h3>
              <p>
                Make it cinematic, a little surreal, or full of wonder. Choose a
                visual direction that feels like your story.
              </p>
            </article>
            <article className="reason-card">
              <div className="reason-art cut-art">
                <div className="mini-editor">
                  <div className="editor-top">
                    <i />
                    <i />
                    <i />
                    <span>YOUR NEXT GREAT STORY</span>
                  </div>
                  <div className="editor-preview">
                    <img
                      src="/images/ocean.jpg"
                      alt="Ocean scene in an illustrative editor"
                    />
                    <span>below the surface.</span>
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
              <span className="card-eyebrow">THE FINAL CUT</span>
              <h3>Keep your fingerprints on it.</h3>
              <p>
                Shape the script, refine a scene, set the pace. The tools help
                with the making. The point of view stays yours.
              </p>
            </article>
          </div>
        </section>
        <section className="section format-section" id="formats">
          <div className="format-copy">
            <span className="eyebrow">
              SMALL SCREEN. BIG SCREEN. YOUR CALL.
            </span>
            <h2>
              SOME STORIES
              <br />
              NEED A MINUTE.
              <br />
              <span>SOME NEED MORE.</span>
            </h2>
            <p>
              A quick plot twist for the feed. A whole new world for your
              channel. Give your story the space it needs.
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
                Long-form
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
                  : "A little more room to get lost."}
              </h3>
              <p>
                {format === "short"
                  ? "Portrait stories for Reels, TikTok, and YouTube Shorts. A strong opening. A story that stays with you."
                  : "Landscape stories for YouTube, explainers, and longer narratives. Let the characters, details, and world unfold."}
              </p>
              <span className="format-meta">
                {format === "short"
                  ? "9:16 PORTRAIT · REELS / TIKTOK / SHORTS"
                  : "16:9 LANDSCAPE · YOUTUBE / STORYTELLING"}
              </span>
            </div>
          </div>
          <div className={`format-art ${format === "long" ? "wide" : ""}`}>
            <span className="format-doodle">
              THE SAME IDEA.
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
                    ? "Mountain story in a portrait frame"
                    : "Ocean story in a landscape frame"
                }
              />
              <span className="format-device-label">
                A VIDLASH STORY CONCEPT
              </span>
              <div className="format-caption">
                {format === "short" ? (
                  <>
                    TAKE THE
                    <br />
                    <em>long way.</em>
                  </>
                ) : (
                  <>
                    THERE’S A WORLD
                    <br />
                    <em>below the surface.</em>
                  </>
                )}
              </div>
              <div className="format-progress">
                <span />
                <b>{format === "short" ? "00:12 / 00:32" : "02:14 / 08:30"}</b>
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
          <span className="eyebrow">THAT IDEA YOU’VE BEEN SITTING ON?</span>
          <h2>
            GIVE IT
            <br />A <span>STORY.</span>
          </h2>
          <p>
            The VidLash studio is on its way.
            <br />
            Your next story starts here.
          </p>
          <Link
            className="button button-cream"
            href={studioUrl.startsWith("#") ? "#stories" : studioUrl}
          >
            {studioUrl.startsWith("#")
              ? "Explore story concepts"
              : "Create your story"}
            <Icon name="spark" size={18} />
          </Link>
          <span className="closing-note">A LITTLE IDEA GOES A LONG WAY.</span>
        </section>
        <footer className="site-footer">
          <div className="footer-top">
            <div>
              <Link href="/" aria-label="VidLash home">
                <Logo />
              </Link>
              <p>Big stories. Small beginnings.</p>
            </div>
            <div className="footer-links">
              <div>
                <h3>THE STUDIO</h3>
                <Link href={studioUrl}>Start a story</Link>
                <a href="#features">Features</a>
                <a href="#formats">Video formats</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div>
                <h3>GET INSPIRED</h3>
                <a href="#stories">Story concepts</a>
              </div>
            </div>
          </div>
          <div className="footer-wordmark" aria-hidden="true">
            VIDLASH<span>✳</span>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} VidLash.</span>
            <span>MADE FOR THE STORIES ONLY YOU CAN TELL.</span>
            <a href="#main">Back to the beginning</a>
          </div>
        </footer>
      </div>
    </>
  );
}
