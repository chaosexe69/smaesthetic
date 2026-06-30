"use client";

import { motion } from "framer-motion";

type MotionTag = "div" | "section" | "article" | "footer" | "header" | "main" | "span";

interface FadeInWhenVisibleProps {
  children: React.ReactNode;
  className?: string;
  /** HTML tag to render. Defaults to "div". */
  as?: MotionTag;
  /** Stagger delay in seconds. Defaults to 0. */
  delay?: number;
  /** Viewport threshold (0–1). Defaults to 0.2. */
  amount?: number;
  /** Custom margin for the viewport trigger. Defaults to "-40px". */
  margin?: string;
}

/**
 * FadeInWhenVisible – consistent scroll-triggered entrance animation.
 *
 * Fades in from 16px below with a 0.5s ease-out transition.
 * Respects `prefers-reduced-motion` via framer-motion's built-in
 * behaviour (the animation resolves instantly when reduced motion
 * is enabled).
 *
 * @example
 * <FadeInWhenVisible>
 *   <YourContent />
 * </FadeInWhenVisible>
 *
 * <FadeInWhenVisible as="section" delay={0.15} className="py-section">
 *   <YourContent />
 * </FadeInWhenVisible>
 */
export default function FadeInWhenVisible({
  children,
  className,
  as = "div",
  delay = 0,
  amount = 0.2,
  margin = "-40px",
}: FadeInWhenVisibleProps) {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <MotionTag
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
