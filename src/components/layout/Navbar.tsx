"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { useMobileMenu } from "@/contexts/MobileMenuContext";

/* ── Navigation Data ── */

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
] as const;

const BOOKING_HREF = "/contact#book";

/* ── Shared ease curve ── */
const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Animation Variants ── */

const containerVariants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE,
      staggerChildren: 0.07,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: -12, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EASE, delay: 0.6 },
  },
};

const overlayVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: EASE,
      staggerChildren: 0.06,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.3, ease: EASE },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: EASE },
  },
};

/* ── Component ── */

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isOpen: isMobileOpen, toggle: toggleMobile, close: closeMobile } =
    useMobileMenu();
  const overlayRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  /* ── Body scroll lock when mobile menu is open ── */
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  /* ── Focus first link on open / close on Escape ── */
  useEffect(() => {
    if (!isMobileOpen) return;

    const firstLink = overlayRef.current?.querySelector<HTMLAnchorElement>(
      "nav a:first-child",
    );
    firstLink?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  return (
    <>
      {/* ── Navbar ── */}
      <motion.header
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={twMerge(
          "fixed inset-x-0 top-0 z-50 h-20 transition-colors duration-300",
          isScrolled
            ? "bg-background/92 shadow-soft backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-full max-w-container items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* ── Logo / Wordmark ── */}
          <motion.div variants={itemVariants} className="shrink-0">
            <Link
              href="/"
              className="font-display text-xl font-semibold tracking-tight text-foreground"
            >
              SM <span className="text-primary">Aesthetic</span>{" "}
              <span className="hidden sm:inline">Clinic</span>
            </Link>
          </motion.div>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <motion.div key={link.label} variants={itemVariants}>
                <Link
                  href={link.href}
                  className="rounded-lg px-3.5 py-2 font-body text-sm font-medium text-foreground/70 transition-colors duration-200 hover:bg-muted/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* ── Desktop Book Appointment ── */}
          <motion.div
            variants={ctaVariants}
            className="hidden shrink-0 lg:block"
          >
            <Link
              href={BOOKING_HREF}
              className="inline-block rounded-full bg-accent px-5 py-2.5 font-body text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Book Appointment
            </Link>
          </motion.div>

          {/* ── Mobile Toggle ── */}
          <motion.button
            variants={itemVariants}
            onClick={toggleMobile}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50 lg:hidden"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </motion.button>
        </nav>
      </motion.header>

      {/* ── Mobile Full-Screen Overlay ── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            key="mobile-overlay"
            ref={overlayRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-background/98 backdrop-blur-lg lg:hidden"
          >
            <nav className="flex flex-col items-center gap-3">
              {NAV_LINKS.map((link) => (
                <motion.div key={link.label} variants={mobileItemVariants}>
                  <Link
                    href={link.href}
                    onClick={closeMobile}
                    className="block px-8 py-3 text-center font-display text-2xl text-foreground/80 transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile CTA */}
              <motion.div variants={mobileItemVariants} className="mt-4">
                <Link
                  href={BOOKING_HREF}
                  onClick={closeMobile}
                  className="inline-block rounded-full bg-accent px-10 py-3.5 font-display text-lg font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-600 hover:shadow-soft-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Book Appointment
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
