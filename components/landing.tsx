"use client";
/* eslint-disable @next/next/no-img-element -- Cloudinary already resizes these. */
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Icon, Logo } from "./icons";
import PricingSection from "./ui/pricing-section";
import { clip, face, poster } from "@/lib/showcase";
import HeroVideoCarousel, { type HeroVideo } from "./hero-video-carousel";
import AutoplayVideo from "./autoplay-video";

// Every example Short, in carousel order. The centre one plays by default.
const heroVideos: HeroVideo[] = [
  { id: "5S0woo3yfyg", kicker: "TECH", title: "Kubernetes vs Docker, explained simply" },
  { id: "ZsBBxUzUOG0", kicker: "TECH", title: "Docker vs Kubernetes: what’s actually the difference?" },
  { id: "YbbX9Cf_tx0", kicker: "STORY", title: "One tiny code mistake destroyed $460 million in 45 minutes" },
  { id: "MIMeRFku8RA", kicker: "BUSINESS ENGLISH", title: "How to negotiate in English like a pro" },
  { id: "6fNRT8J063A", kicker: "LANGUAGE", title: "A cartoon teacher speaks everyday English" },
  { id: "uSZt-kEO3a0", kicker: "LANGUAGE", title: "Learn English every day" },
  { id: "e6hZ4KmvZt4", kicker: "LANGUAGE", title: "Speak English naturally" },
  { id: "nr_T6HCr4oM", kicker: "NATURE", title: "Why baby kangaroos never leave the pouch" },
];

const exampleTopics = [
  "How does compound interest work?",
  "Docker vs Kubernetes",
  "Why is the sky blue?",
  "How GPS finds your phone",
  "What actually is inflation?",
  "How vaccines train your body",
  "Why planes don’t fall",
  "What is a black hole?",
];

const scriptPreview = [
  { tag: "HOOK", text: "Your money can have babies." },
  { tag: "SCENE 2", text: "You earn interest on your interest." },
  { tag: "OUTRO", text: "Start early. Let time do the work." },
];

const castFaces = [
  { id: "6fNRT8J063A", second: 3, label: "Cartoon" },
  { id: "5S0woo3yfyg", second: 0, label: "Clay" },
  { id: "uSZt-kEO3a0", second: 3, label: "Presenter" },
  { id: "MIMeRFku8RA", second: 1, label: "Cinematic" },
] as const;

const styles = [
  { id: "6fNRT8J063A", label: "3D CARTOON", from: 0 },
  { id: "5S0woo3yfyg", label: "CLAYMATION", from: 0 },
  { id: "uSZt-kEO3a0", label: "PRESENTER", from: 0 },
  { id: "MIMeRFku8RA", label: "CINEMATIC", from: 0 },
] as const;

const characters = [
  { name: "Sarcastic Dad", line: "Explains it like he’s grilling." },
  { name: "Gadget Cat", line: "Has a gadget for everything." },
  { name: "Rooftop Vigilante", line: "Explains it from the shadows." },
  { name: "Tech Wizard", line: "Ancient wisdom. Modern stack." },
];

export default function Landing({ signupUrl, loginUrl }: { signupUrl: string; loginUrl: string }) {
  const [menu, setMenu] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="hero-world">
        <header className="site-header">
          <Link href="/" aria-label="VidLash home">
            <Logo />
          </Link>
          <nav id="mobile-nav" className={menu ? "site-nav open" : "site-nav"} aria-label="Main navigation">
            {[
              ["#examples", "Examples"],
              ["#how", "How it works"],
              ["#pricing", "Pricing"],
            ].map(([href, text]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>
                {text}
              </a>
            ))}
            <Link className="vl-nav-signin" href={loginUrl}>
              Sign in
            </Link>
          </nav>
          <div className="header-actions">
            <Link className="vl-signin" href={loginUrl}>
              Sign in
            </Link>
            <Link className="button button-small" href={signupUrl}>
              Start creating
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
              <span className="asterisk">✳</span> AI EXPLAINER SHORTS
            </span>
            <h1 id="hero-title">
              TEACH ANYTHING.
              <br />
              <span>GET WATCHED.</span>
            </h1>
            <p className="hero-description">
              Type a topic. Pick a character. Get a 60-second Short that’s voiced, captioned and ready to
              post.
            </p>
            <TopicForm signupUrl={signupUrl} id="hero-topic" />
            <div className="hero-note">
              <span>NO CAMERA</span>
              <i />
              <span>NO EDITING</span>
              <i />
              <span>NO VOICEOVER</span>
            </div>
          </section>
          <section className="story-showcase" id="examples" aria-label="Example Shorts">
            <HeroVideoCarousel items={heroVideos} />
          </section>
        </main>
      </div>

      <div className="vl-ticker" aria-label="Example topics">
        <div className="vl-ticker-track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1}>
              {exampleTopics.map((t) => (
                <span key={t}>
                  {t}
                  <b>✳</b>
                </span>
              ))}
            </div>
          ))}
        </div>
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

      <section className="vl-section" id="how" aria-labelledby="how-title">
        <div className="vl-head">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2 id="how-title">
            THREE STEPS.
            <br />
            <span>ZERO CAMERAS.</span>
          </h2>
        </div>
        <ol className="vl-steps">
          <li className="vl-step">
            <div className="vl-step-art vl-art-type" aria-hidden="true">
              <div className="vl-mini-input">
                <span>How does compound interest work?</span>
                <i className="vl-caret" />
              </div>
              <ul className="vl-script">
                {scriptPreview.map((line) => (
                  <li key={line.tag}>
                    <b>{line.tag}</b>
                    {line.text}
                  </li>
                ))}
              </ul>
            </div>
            <span className="vl-step-num">01</span>
            <h3>Type it.</h3>
            <p>One sentence. We write the hook, the scenes and the payoff.</p>
          </li>
          <li className="vl-step">
            <div className="vl-step-art vl-art-cast" aria-hidden="true">
              <div className="vl-faces">
                {castFaces.map((f, i) => (
                  <span key={f.id} className={i === 1 ? "is-picked" : ""}>
                    <img src={face(f.id, 160, f.second)} alt="" />
                    <small>{f.label}</small>
                  </span>
                ))}
              </div>
              <div className="vl-voice">
                <span className="vl-voice-play">
                  <Icon name="play" size={12} />
                </span>
                <span className="vl-voice-name">Voice · Upbeat</span>
                <span className="vl-wave">
                  {[6, 12, 18, 10, 16, 8, 14, 20, 9, 13, 7, 15].map((h, i) => (
                    <i key={i} style={{ height: h, animationDelay: `${i * 0.08}s` }} />
                  ))}
                </span>
              </div>
            </div>
            <span className="vl-step-num">02</span>
            <h3>Cast it.</h3>
            <p>Pick a character and a voice. Or upload your own face.</p>
          </li>
          <li className="vl-step">
            <div className="vl-step-art vl-art-post">
              <div className="vl-phone">
                <AutoplayVideo
                  src={clip("5S0woo3yfyg", 360, 0, 8)}
                  poster={poster("5S0woo3yfyg", 360, 640, 0)}
                  aria-label="Example Short: Kubernetes vs Docker"
                />
              </div>
              <div className="vl-posted" aria-hidden="true">
                {["TikTok", "Reels", "Shorts"].map((p) => (
                  <span key={p}>
                    <Icon name="check" size={13} />
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <span className="vl-step-num">03</span>
            <h3>Post it.</h3>
            <p>Voiced, captioned, lip-synced hook. Download and post.</p>
          </li>
        </ol>
      </section>

      <section className="vl-section vl-dark" id="characters" aria-labelledby="characters-title">
        <div className="vl-head">
          <span className="eyebrow">THE CHARACTER</span>
          <h2 id="characters-title">
            PICK A FACE
            <br />
            <span>THEY’LL WATCH.</span>
          </h2>
          <p>People scroll past slides. They stop for a face.</p>
        </div>
        <div className="vl-styles">
          {styles.map((s) => (
            <figure key={s.id} className="vl-style">
              <AutoplayVideo
                src={clip(s.id, 360, s.from, 8)}
                poster={poster(s.id, 360, 640, 1)}
                aria-label={`Example Short in a ${s.label.toLowerCase()} style`}
              />
              <figcaption>{s.label}</figcaption>
            </figure>
          ))}
        </div>
        <ul className="vl-cast">
          {characters.map((c) => (
            <li key={c.name}>
              <strong>{c.name}</strong>
              <span>{c.line}</span>
            </li>
          ))}
          <li className="vl-cast-you">
            <strong>+ You</strong>
            <span>Upload a photo. With consent.</span>
          </li>
        </ul>
        <p className="vl-footnote">Videos shown are example Shorts from our channels.</p>
      </section>

      <PricingSection studioUrl={signupUrl} />

      <section className="closing-section" id="get-started">
        <span className="closing-asterisk">✳</span>
        <span className="eyebrow">THAT THING YOU KEEP EXPLAINING?</span>
        <h2>
          MAKE IT
          <br />
          MAKE <span>SENSE.</span>
        </h2>
        <p>Type it once. Let a character teach it.</p>
        <TopicForm signupUrl={signupUrl} id="closing-topic" dark />
        <span className="closing-note">NO CAMERA REQUIRED. NO DIGNITY LOST.</span>
      </section>

      <footer className="site-footer vl-footer">
        <div className="vl-footer-row">
          <Link href="/" aria-label="VidLash home">
            <Logo />
          </Link>
          <nav aria-label="Footer">
            <a href="#examples">Examples</a>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <Link href={loginUrl}>Sign in</Link>
          </nav>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          VIDLASH<span>✳</span>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VidLash.</span>
          <span>MADE FOR PEOPLE WHO EXPLAIN THINGS ON THE INTERNET.</span>
        </div>
      </footer>
    </>
  );
}

/** "What should we explain?" box. Sends the topic along to sign-up. */
function TopicForm({ signupUrl, id, dark }: { signupUrl: string; id: string; dark?: boolean }) {
  const [topic, setTopic] = useState("");
  const [hint, setHint] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setHint((h) => (h + 1) % exampleTopics.length), 2600);
    return () => window.clearInterval(t);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (signupUrl.startsWith("#")) {
      window.location.hash = signupUrl;
      return;
    }
    const url = new URL(signupUrl, window.location.href);
    if (topic.trim()) url.searchParams.set("topic", topic.trim());
    window.location.href = url.toString();
  };

  return (
    <form className={`vl-topic${dark ? " is-dark" : ""}`} onSubmit={submit}>
      <label htmlFor={id} className="vl-sr">
        What should we explain?
      </label>
      <input
        id={id}
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder={exampleTopics[hint]}
        autoComplete="off"
        maxLength={140}
      />
      <button type="submit" className="button">
        Make it
        <Icon name="spark" size={17} />
      </button>
    </form>
  );
}
