"use client";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import NumberFlow from "@number-flow/react";
import {
  Check,
  Clapperboard,
  Film,
  Palette,
  Layers,
  Users,
  Settings2,
} from "lucide-react";
import { Card, CardHeader, CardContent } from "./card";
import { TimelineContent } from "./timeline-animation";
const YEARLY_DISCOUNT = 0.2;
const plans = [
  {
    name: "Starter",
    description:
      "For creators and educators making their first explainers.",
    monthly: 99,
    features: [
      { text: "30–60 second vertical explainers", icon: Clapperboard },
      { text: "AI script you can edit", icon: Film },
      { text: "Word-by-word caption styles", icon: Palette },
    ],
    includesTitle: "Your explainer essentials:",
    includes: [
      "Original character presets",
      "Bring your own character",
      "Hybrid lip-sync and single-scene regeneration",
    ],
  },
  {
    name: "Business",
    description: "For teams publishing explainers across their channels.",
    monthly: 499,
    popular: true,
    features: [
      { text: "A bigger monthly credit allowance", icon: Layers },
      { text: "Full lip-sync scenes · coming soon", icon: Film },
      { text: "Long-form YouTube mode · coming soon", icon: Clapperboard },
    ],
    includesTitle: "Everything in Starter, plus:",
    includes: [
      "More explainers every month",
      "More room to regenerate scenes",
      "Early access to new formats",
    ],
  },
  {
    name: "Enterprise",
    description: "For larger teams running an explainer channel at scale.",
    monthly: 999,
    features: [
      { text: "Our largest credit allowance", icon: Layers },
      { text: "Two-character conversations · coming soon", icon: Users },
      { text: "Custom brand kits · coming soon", icon: Settings2 },
    ],
    includesTitle: "Everything in Business, plus:",
    includes: [
      "The most explainers every month",
      "Custom voice cloning · coming soon",
      "Branded intros and outros · coming soon",
    ],
  },
];
export default function PricingSection({
  studioUrl = "#get-started",
}: {
  studioUrl?: string;
}) {
  const [yearly, setYearly] = useState(false);
  const pricingRef = useRef<HTMLElement>(null);
  const switchId = useId();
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
        <span className="eyebrow">PICK YOUR PACE</span>
        <TimelineContent as="h2" customVariants={reveal}>
          BIG IDEAS.
          <br />
          <span id="pricing-title">ROOM TO GROW.</span>
        </TimelineContent>
        <TimelineContent as="p" animationNum={1} customVariants={reveal}>
          Choose a plan for the topics you want to explain.
          <br /> From your first explainer to a full publishing schedule.
        </TimelineContent>
      </div>
      <div className="pricing-switch" role="group" aria-label="Billing period">
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            aria-pressed={yearly === value}
            onClick={() => setYearly(value)}
          >
            {yearly === value && (
              <motion.span
                className="pricing-switch-active"
                layoutId={switchId}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 450, damping: 35 }
                }
              />
            )}
            <span>
              {value ? "Yearly" : "Monthly"}
              {value && <small>Save 20%</small>}
            </span>
          </button>
        ))}
      </div>
      <div className="pricing-grid">
        {plans.map((plan, index) => {
          // Work in cents to keep the advertised 20% annual discount exact.
          const annualCents = Math.round(
            plan.monthly * 100 * 12 * (1 - YEARLY_DISCOUNT),
          );
          const annual = annualCents / 100;
          const savings = plan.monthly * 12 - annual;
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
                    aria-label={`${plan.name}: ${yearly ? annual.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : plan.monthly} US dollars per ${yearly ? "year" : "month"}`}
                  >
                    <NumberFlow
                      value={yearly ? annual : plan.monthly}
                      locales="en-US"
                      format={{
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: yearly ? 2 : 0,
                        maximumFractionDigits: yearly ? 2 : 0,
                      }}
                    />
                    <span>/{yearly ? "year" : "month"}</span>
                  </div>
                  <p className="pricing-billing-note">
                    {yearly ? (
                      <>
                        Billed annually · save{" "}
                        {savings.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })}
                        /year
                      </>
                    ) : (
                      "Billed monthly · USD"
                    )}
                  </p>
                </CardHeader>
                <CardContent>
                  <Link
                    className={`button pricing-plan-button ${plan.popular ? "" : "pricing-outline-button"}`}
                    href={studioUrl}
                  >
                    Choose {plan.name}
                  </Link>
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
        Planned subscriptions for the upcoming VidLash studio. Checkout is not
        open yet.
      </p>
    </section>
  );
}
