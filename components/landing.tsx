"use client";
/* eslint-disable @next/next/no-img-element -- The video stills are already sized for the page. */
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Icon, Logo } from "./icons";
import { SiteFooter } from "./site-footer";
import PricingSection from "./ui/pricing-section";
import { SHOWCASE, VIDLASH_SHOWCASE, clip, demoAsset } from "@/lib/showcase";
import HeroVideoCarousel from "./hero-video-carousel";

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
  { tag: "START", text: "Cut a pizza into eight slices." },
  { tag: "DRAW", text: "Take three slices away." },
  { tag: "COUNT", text: "Eight minus three is five." },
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
              Turn a question into a short video with narration, illustrations and captions.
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
          <section className="story-showcase" id="examples" aria-label="Made with VidLash">
            <HeroVideoCarousel items={VIDLASH_SHOWCASE} />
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
        <span>PORTRAIT VIDEO · NARRATION · CAPTIONS</span>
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
                <span>How many pizza slices are left?</span>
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
            <div className="vl-step-art vl-art-cast">
              <div className="vl-caption-samples">
                {VIDLASH_SHOWCASE.slice(0, 3).map((demo) => (
                  <figure key={demo.id}>
                    <img src={demoAsset(demo.id, "jpg")} alt="" width={360} height={640} loading="lazy" />
                    <figcaption>{demo.captionStyle}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <span className="vl-step-num">02</span>
            <h3>Style it.</h3>
            <p>Choose Pop, Marker or Classic captions. Review the video and edit the script when you need to.</p>
          </li>
          <li className="vl-step">
            <div className="vl-step-art vl-art-post">
              <div className="vl-phone">
                <a href="#examples" aria-label="Watch a VidLash example">
                  <img src={demoAsset("pizza", "jpg")} alt="" width={360} height={640} loading="lazy" />
                </a>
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
            <p>Export your video as an MP4 with a paid plan.</p>
          </li>
        </ol>
        <p><a href="/guides/make-an-educational-short">See a worked educational short storyboard</a></p>
      </section>

      <section className="vl-section vl-dark vl-references" id="characters" aria-label="Video format references">
        <details>
          <summary>Video format references</summary>
          <ul>
            {SHOWCASE.map(({ id, topic }) => (
              <li key={id}>
                <a href={clip(id, 540, 0, 14)} target="_blank" rel="noopener noreferrer">
                  {topic} <span className="vl-sr">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <PricingSection />

      <section className="closing-section" id="get-started">
        <span className="closing-asterisk">✳</span>
        <span className="eyebrow">THAT THING YOU KEEP EXPLAINING?</span>
        <h2>
          MAKE IT
          <br />
          MAKE <span>SENSE.</span>
        </h2>
        <p>Start with a question. Watch it become a lesson.</p>
        <TopicForm signupUrl={signupUrl} id="closing-topic" dark />
        <span className="closing-note">NO CAMERA REQUIRED. NO DIGNITY LOST.</span>
      </section>

      <SiteFooter loginUrl={loginUrl} />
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
    window.dispatchEvent(new CustomEvent("helion:analytics", { detail: { event: "app entry clicked" } }));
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
