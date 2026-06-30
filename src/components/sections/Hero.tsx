"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown, Award, Users } from "lucide-react";
import Container from "@/components/ui/Container";

/* ── Shared ease curves (matching Navbar) ── */
const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_OUT_SLOW: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ── Animation Variants ── */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

const fadeUpMedium = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: 0.2 },
  },
};

const fadeUpButtons = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay: 0.4 },
  },
};

const fadeUpTrust = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay: 0.6 },
  },
};

/* Ken Burns – subtle scale-in (reduced intensity on mobile for performance) */
const bgVariants = {
  hidden: { scale: 1.02 },
  visible: {
    scale: 1,
    transition: { duration: 10, ease: EASE_OUT_SLOW },
  },
};

/* Scroll-indicator bob */
const bobVariants = {
  animate: {
    y: [0, 8, 0],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: EASE_IN_OUT,
    },
  },
};

/* ── Component ── */

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* ── Background Image with Ken Burns effect ── */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          variants={bgVariants}
          initial="hidden"
          animate="visible"
          className="h-full w-full"
        >
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=2091&auto=format&fit=crop')",
            }}
          />
        </motion.div>

        {/* ── Gradient Overlays ── */}
        {/* Left-to-right: cream background → transparent, revealing the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        {/* Subtle bottom fade for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/15 via-transparent to-transparent" />
        {/* Very subtle dark wash for overall text contrast */}
        <div className="absolute inset-0 bg-black/5" />
      </div>

      {/* ── Content ── */}
      <Container className="relative z-10 w-full py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          {/* Eyebrow – gold, uppercase, tracked */}
          <motion.span
            variants={fadeUpVariants}
            className="font-body text-xs font-medium uppercase tracking-[0.2em] text-accent"
          >
            Skin · Hair · Aesthetic Care
          </motion.span>

          {/* Headline – large serif */}
          <motion.h1
            variants={fadeUpVariants}
            className="mt-6 text-balance text-4xl sm:text-5xl md:text-display-lg lg:text-display-xl"
          >
            Reveal Your
            <br />
            <span className="text-primary">Most Confident</span> Skin
          </motion.h1>

          {/* Supporting paragraph */}
          <motion.p
            variants={fadeUpMedium}
            className="mt-6 max-w-lg text-lg leading-relaxed text-foreground/70"
          >
            Experience premium aesthetic medicine at SM Aesthetic Clinic in
            Srinagar — where science meets artistry for results that speak for
            themselves.
          </motion.p>

          {/* ── Buttons ── */}
          <motion.div
            variants={fadeUpButtons}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/book-appointment"
              className="inline-flex items-center rounded-full bg-accent px-8 py-3.5 font-body text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Book a Consultation
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-primary/35 px-8 py-3.5 font-body text-sm font-medium text-primary transition-all duration-200 hover:border-primary hover:bg-primary/5 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* ── Trust Row ── */}
          <motion.div
            variants={fadeUpTrust}
            className="mt-12 flex items-center gap-6 text-foreground/50"
          >
            <span className="flex items-center gap-2 text-sm">
              <Award size={15} className="text-accent" strokeWidth={1.5} />
              10+ Years Experience
            </span>
            <span className="flex items-center gap-2 text-sm">
              <Users size={15} className="text-accent" strokeWidth={1.5} />
              5000+ Happy Clients
            </span>
          </motion.div>
        </motion.div>
      </Container>

      {/* ── Scroll-down Indicator ── */}
      <motion.div
        variants={bobVariants}
        animate="animate"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-foreground/25"
        aria-hidden="true"
      >
        <ChevronDown size={22} strokeWidth={1.5} />
      </motion.div>
    </section>
  );
}
