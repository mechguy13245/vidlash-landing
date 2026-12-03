"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon, Logo } from "./icons";
import PricingSection from "./ui/pricing-section";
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
const faqs = [
  [
    "What is VidLash?",
    "VidLash is an AI story video studio for short-form and long-form storytelling. Start with an idea or a script, choose a visual direction, and build a story through scenes, narration, and captions.",
  ],
  [
    "Can I make both short and long videos?",
    "Yes. VidLash is being designed for vertical stories for Reels, TikTok, and YouTube Shorts, as well as landscape stories for YouTube and longer narratives. Choose the format that suits your story.",
  ],
  [
    "Do I have to appear on camera?",
    "No. The workflow is built around your story. Visual scenes, narration, and captions let you make videos without filming yourself.",
  ],
  [
    "Can I change the script and visual style?",
    "The studio frontend lets you edit your script, organize scenes, and explore different caption styles. AI generation and voice options will be connected as the product develops.",
  ],
  [
    "Is the AI generator live yet?",
    "This is the VidLash product preview. You can explore the story concepts, product features, and formats on this landing page. Live AI video generation, accounts, and billing are not connected yet.",
  ],
];
export default function Landing({ studioUrl }: { studioUrl: string }) {
  const [menu, setMenu] = useState(false);
  const [story, setStory] = useState<(typeof stories)[number] | null>(null);
  const [format, setFormat] = useState<"short" | "long">("short");
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (!story) return;
    closeRef.current?.focus();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStory(null);
      if (e.key === "Tab") {
        const buttons = Array.from(
          document.querySelectorAll<HTMLElement>(
            ".story-modal a,.story-modal button",
          ),
        );
        const first = buttons[0],
          last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", key);
      trigger.current?.focus({ preventScroll: true });
    };
  }, [story]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div inert={!!story}>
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
                ["#how-it-works", "How it works"],
                ["#formats", "Formats"],
                ["#faq", "FAQs"],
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
              <div
                className="story-carousel"
                role="region"
                aria-label="Scroll to explore story concepts"
                tabIndex={0}
              >
                <div className="story-row">
                  {stories.map((s, i) => (
                    <button
                      key={s.id}
                      className={`story-card story-card-${i}`}
                      onClick={() => {
                        trigger.current = document.activeElement as HTMLElement;
                        setStory(s);
                      }}
                      aria-label={`Explore ${s.title} story concept`}
                    >
                      <img
                        src={s.image}
                        alt=""
                        fetchPriority={i < 3 ? "high" : "auto"}
                      />
                      <span className="story-vignette" />
                      <span className="story-top">
                        <span>{s.genre}</span>
                        <span className="story-play">
                          <Icon name="play" size={13} />
                        </span>
                      </span>
                      <span className="story-overlay">
                        <span className="story-caption">{s.line}</span>
                        <span className="story-bottom">
                          <span>{s.title}</span>
                          <small>{s.duration}</small>
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="showcase-note">
                <span className="tiny-star">✳</span> Different worlds. Same
                starting point: an idea.
                <span className="concept-label">
                  ILLUSTRATIVE STORY CONCEPTS
                </span>
              </div>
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
        <section className="section toolkit-section">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">YOUR VERY OWN STORY DEPARTMENT</span>
              <h2>
                FROM “WHAT IF”
                <br />
                TO <span>“WATCH THIS.”</span>
              </h2>
            </div>
            <p>
              All the moving parts of a good story.
              <br />
              One place to put them together.
            </p>
          </div>
          <div className="toolkit-grid">
            <article className="tool-card feature-script">
              <div className="tool-content">
                <span className="tool-icon">
                  <Icon name="text" />
                </span>
                <h3>Words become worlds.</h3>
                <p>
                  Bring an idea or your own script. Build a narrative with a
                  beginning, a middle, and a reason to keep watching.
                </p>
              </div>
              <div className="script-visual">
                <span>YOUR PROMPT</span>
                <p>A city where nobody remembers yesterday.</p>
                <div className="script-result">
                  <span>SCENE 01</span>
                  <p>
                    At 6:00 a.m., the city wakes.
                    <br />
                    For the very first time. Again.
                  </p>
                  <i />
                </div>
              </div>
            </article>
            <article className="tool-card feature-scenes">
              <div className="tool-content">
                <span className="tool-icon">
                  <Icon name="image" />
                </span>
                <h3>A look that tells the story.</h3>
                <p>
                  Explore visual directions for every scene. Keep the mood
                  consistent from your opening shot to the last frame.
                </p>
              </div>
              <div className="visual-stack">
                <img
                  src="/images/city.jpg"
                  alt="Cinematic city story concept"
                />
                <img src="/images/space.jpg" alt="Space story concept" />
                <img src="/images/forest.jpg" alt="Forest story concept" />
                <span>SET THE SCENE.</span>
              </div>
            </article>
            <article className="tool-card feature-voice">
              <div className="tool-content">
                <span className="tool-icon">
                  <Icon name="sound" />
                </span>
                <h3>Find the voice of your story.</h3>
                <p>
                  Plan a voiceover, bring in a soundtrack, and give the quiet
                  moments just as much room as the big ones.
                </p>
              </div>
              <div className="voice-visual">
                <div className="voice-circle">
                  <Icon name="sound" size={29} />
                </div>
                <div className="sound-bars">
                  {Array.from({ length: 31 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        height: `${12 + ((i * 17 + 7) % 46)}px`,
                        animationDelay: `${i * 0.07}s`,
                      }}
                    />
                  ))}
                </div>
                <span>“And that’s where our story begins.”</span>
              </div>
            </article>
            <article className="tool-card feature-edit">
              <div className="tool-content">
                <span className="tool-icon">
                  <Icon name="sliders" />
                </span>
                <h3>The little details? Yours.</h3>
                <p>
                  Change a line. Move a scene. Make the captions louder or let
                  the imagery breathe. Good stories need a little fine-tuning.
                </p>
              </div>
              <div className="caption-visual">
                <span>MAKE IT</span>
                <b>your kind</b>
                <em>of story.</em>
                <div>
                  <span>CAPTIONS</span>
                  <i />
                  <span>Aa</span>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="process-section section" id="how-it-works">
          <div className="section-heading centered">
            <span className="eyebrow">NO FILM DEGREE REQUIRED</span>
            <h2>
              THREE STEPS.
              <br />
              <span>ONE GREAT STORY.</span>
            </h2>
          </div>
          <div className="process-grid">
            {[
              {
                n: "01",
                icon: "text",
                title: "Drop the idea.",
                text: "Write a prompt, paste a script, or start with one of those ideas you can’t stop thinking about.",
              },
              {
                n: "02",
                icon: "image",
                title: "Make it yours.",
                text: "Pick the format, find the visual style, and shape your scenes. This is where your story gets its character.",
              },
              {
                n: "03",
                icon: "film",
                title: "Let it out.",
                text: "Review the story, make your final edits, and get it ready for the screen it was made for.",
              },
            ].map((s) => (
              <article key={s.n}>
                <span className="process-number">{s.n}</span>
                <div className="process-icon">
                  <Icon name={s.icon} size={25} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <Link className="button" href={studioUrl}>
            Let’s make something
            <Icon name="spark" size={18} />
          </Link>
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
        <section className="section faq-section" id="faq">
          <div className="faq-intro">
            <span className="eyebrow">A FEW THINGS YOU MIGHT BE WONDERING</span>
            <h2>
              GOOD
              <br />
              <span>QUESTIONS.</span>
            </h2>
            <p>
              Here’s a little more about the stories,
              <br />
              the studio, and what’s coming next.
            </p>
            <span className="faq-star">✳</span>
          </div>
          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span>
                    <Icon name="plus" size={19} />
                  </span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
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
                <a href="#how-it-works">How it works</a>
                <a href="#faq">Questions & answers</a>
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
      {story && (
        <div className="story-modal-backdrop" onClick={() => setStory(null)}>
          <section
            className="story-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="story-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              className="modal-close"
              aria-label="Close story concept"
              onClick={() => setStory(null)}
            >
              <Icon name="close" />
            </button>
            <div className="modal-story-image">
              <img
                src={story.image}
                alt={`${story.genre.toLowerCase()} story mood board`}
              />
              <span>{story.line}</span>
            </div>
            <div className="modal-story-copy">
              <span className="eyebrow">{story.genre} · STORY CONCEPT</span>
              <h2 id="story-title">{story.title}</h2>
              <p>
                A little inspiration for your next story. Start with this mood,
                take it somewhere new, and make every scene your own.
              </p>
              <p className="concept-disclaimer">
                Illustrative artwork and sample captions. This is a story
                concept, not a generated video.
              </p>
              <Link
                className="button"
                href={studioUrl.startsWith("#") ? "#features" : studioUrl}
                onClick={() => setStory(null)}
              >
                {studioUrl.startsWith("#")
                  ? "Explore the features"
                  : "Make a story like this"}
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
