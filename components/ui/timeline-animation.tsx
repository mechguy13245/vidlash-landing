"use client";
import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode, RefObject } from "react";
const elements = {
  div: motion.div,
  h2: motion.h2,
  p: motion.p,
  span: motion.span,
};
export function TimelineContent({
  as = "div",
  children,
  animationNum = 0,
  customVariants,
  className,
}: {
  as?: keyof typeof elements;
  children: ReactNode;
  animationNum?: number;
  timelineRef?: RefObject<HTMLElement | null>;
  customVariants?: Variants;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const Component = elements[as];
  return (
    <Component
      className={className}
      custom={animationNum}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={customVariants}
    >
      {children}
    </Component>
  );
}
