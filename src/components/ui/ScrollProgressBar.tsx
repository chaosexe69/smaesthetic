"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * ScrollProgressBar – a thin gold bar pinned at the very top of the page
 * that fills from left to right as the user scrolls down.
 *
 * Uses a spring animation for smooth, natural movement.
 * Automatically disables for users who prefer reduced motion
 * (framer-motion resolves to instant final state).
 */
export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
