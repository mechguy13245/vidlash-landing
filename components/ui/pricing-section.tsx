"use client";
import { APP_URL } from "@/lib/app-url";
import { useRef } from "react";
import { useReducedMotion, type Variants } from "motion/react";
import NumberFlow from "@number-flow/react";
import {
  Check,
  Clapperboard,
  Film,
  Palette,
  Layers,
} from "lucide-react";
import { Card, CardHeader, CardContent } from "./card";
import { TimelineContent } from "./timeline-animation";
const plans = [
  {
    key: "starter",
    name: "Starter",
    description:
      "For creators ready to post explainers every week.",
    monthly: 99,
    credits: 990,
    features: [
      { text: "19 new videos with one MP4 each", icon: Clapperboard },
      { text: "Script, voice and captioned preview", icon: Film },
      { text: "Clean MP4 export with an active plan", icon: Palette },
    ],
    includesTitle: "Included with every plan:",
    includes: [
      "Preview playback at no extra credit cost",
      "Transcript and caption file exports",
      "Unused credits carry over",
    ],
  },
  {
    key: "business",
    name: "Business",
    description: "For channels and teams that post every day.",
    monthly: 499,
    credits: 4990,
    popular: true,
    features: [
      { text: "99 new videos with one MP4 each", icon: Layers },
      { text: "Script, voice and captioned preview", icon: Film },
      { text: "Clean MP4 export with an active plan", icon: Palette },
    ],
    includesTitle: "Included with every plan:",
    includes: [
      "Preview playback at no extra credit cost",
      "Transcript and caption file exports",
      "Unused credits carry over",
    ],
  },
  {
    key: "enterprise",
    name: "Enterprise",
    description: "For brands and edtech teams explaining at scale.",
    monthly: 999,
    credits: 9990,
    features: [
      { text: "199 new videos with one MP4 each", icon: Layers },
      { text: "Script, voice and captioned preview", icon: Film },
      { text: "Clean MP4 export with an active plan", icon: Palette },
    ],
    includesTitle: "Included with every plan:",
    includes: [
      "Preview playback at no extra credit cost",
      "Transcript and caption file exports",
      "Unused credits carry over",
    ],
  },
];
export default function PricingSection() {
  const pricingRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const reveal: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 15 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: reduced ? 0 : i * 0.08,
        duration: reduced ? 0 : 0.4,
      },
    }),
  };
  return (
    <section
      className="section pricing-section"
      id="pricing"
      ref={pricingRef}
      aria-labelledby="pricing-title"
    >
      <div className="section-heading centered">
        <span className="eyebrow">PRICING</span>
        <TimelineContent as="h2" customVariants={reveal}>
          POST MORE.
          <br />
          <span id="pricing-title">EXPLAIN EVERYTHING.</span>
        </TimelineContent>
        <TimelineContent as="p" animationNum={1} customVariants={reveal}>
          Monthly credits for complete, ready-to-post videos.
          <br /> The same tools on every plan, with more credits as you grow.
        </TimelineContent>
      </div>
      <div className="pricing-grid">
        {plans.map((plan, index) => {
          return (
            <TimelineContent
              key={plan.name}
              animationNum={index + 2}
              customVariants={reveal}
            >
              <Card className={plan.popular ? "pricing-card-popular" : ""}>
                <CardHeader>
                  <div className="pricing-plan-heading">
                    <h3>{plan.name}</h3>
                    {plan.popular && (
                      <span className="pricing-popular">Featured plan</span>
                    )}
                  </div>
                  <p className="pricing-description">{plan.description}</p>
                  <div
                    className="pricing-price"
                    aria-label={`${plan.name}: ${plan.monthly} US dollars per month`}
                  >
                    <NumberFlow
                      value={plan.monthly}
                      locales="en-US"
                      format={{
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0,
                      }}
                    />
                    <span>/month</span>
                  </div>
                  <p className="pricing-billing-note">
                    {plan.credits.toLocaleString("en-US")} credits per month · USD
                  </p>
                </CardHeader>
                <CardContent>
                  <a
                    className={`button pricing-plan-button ${plan.popular ? "" : "pricing-outline-button"}`}
                    href={`${APP_URL}/billing/start?plan=${plan.key}`}
                  >
                    Checkout {plan.name}
                  </a>
                  <ul className="pricing-features">
                    {plan.features.map(({ text, icon: FeatureIcon }) => (
                      <li key={text}>
                        <FeatureIcon size={19} aria-hidden="true" />
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pricing-includes">
                    <h4>{plan.includesTitle}</h4>
                    <ul>
                      {plan.includes.map((feature) => (
                        <li key={feature}>
                          <span className="pricing-check">
                            <Check size={13} aria-hidden="true" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TimelineContent>
          );
        })}
      </div>
      <p className="pricing-preview-note">
        Each credit is $0.10. Starting an idea or a new version uses 30 credits;
        each MP4 export uses 20. A transcript or caption file uses 1 credit.
        Video counts assume one start and one MP4 per video, with no additional
        versions or files. Clean exports require an active paid month.
      </p>
      <p className="pricing-preview-note">
        New accounts receive 30 welcome credits for one watermarked preview.
        Continue to Dodo Payments from the app. Paid subscriptions renew monthly and can be cancelled from billing.
      </p>

      <h2>Buy credits</h2>
      <p>One-time credit packs in USD.</p>
      <div className="pricing-grid">
        {[[100, "$9.99"], [500, "$49.99"], [1000, "$99.99"]].map(([credits, price]) => (
          <article className="pricing-card" key={credits}>
            <h3>{Number(credits).toLocaleString("en-US")} credits</h3>
            <p><strong>{price} USD</strong></p>
            <a className="button pricing-plan-button" href={`${APP_URL}/billing/start?plan=credit-${credits}`}>
              Buy {Number(credits).toLocaleString("en-US")} credits
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
