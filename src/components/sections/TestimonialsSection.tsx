"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { twMerge } from "tailwind-merge";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { TESTIMONIALS } from "@/data/testimonials";

/* ── Shared ease curve ── */
const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Auto-advance interval (ms) ── */
const AUTO_ADVANCE_MS = 5000;

/* ── Swipe threshold (px) ── */
const SWIPE_THRESHOLD = 60;

/* ── Direction-aware slide variants ── */

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: EASE },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
    transition: { duration: 0.4, ease: EASE },
  }),
};

/* ── Component ── */

export default function TestimonialsSection() {
  const [[currentIndex, direction], setSlide] = useState([0, 0]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const swipeStartX = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalSlides = TESTIMONIALS.length;

  /* ── Navigation helpers ── */
  const goTo = useCallback(
    (index: number, dir: number) => {
      setSlide([((index % totalSlides) + totalSlides) % totalSlides, dir]);
    },
    [totalSlides],
  );

  const goNext = useCallback(() => {
    setSlide(([i]) => [(i + 1) % totalSlides, 1]);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setSlide(([i]) => [(i - 1 + totalSlides) % totalSlides, -1]);
  }, [totalSlides]);

  /* ── Auto-advance ── */
  useEffect(() => {
    if (isPaused) return;
    intervalRef.current = setInterval(goNext, AUTO_ADVANCE_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, goNext]);

  /* ── Keyboard navigation ── */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    },
    [goPrev, goNext],
  );

  /* ── Swipe handling ── */
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    swipeStartX.current = e.clientX;
  }, []);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (swipeStartX.current === null) return;
      const delta = e.clientX - swipeStartX.current;
      swipeStartX.current = null;
      if (Math.abs(delta) > SWIPE_THRESHOLD) {
        if (delta > 0) goPrev();
        else goNext();
      }
    },
    [goPrev, goNext],
  );

  /* ── Pause on hover/focus ── */
  const pause = useCallback(() => setIsPaused(true), []);
  const resume = useCallback(() => setIsPaused(false), []);

  return (
    <section className="py-section">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Patients Say"
          subtitle="Real stories from real patients — hear about their journey with us."
        />

        {/* ── Carousel ── */}
        <div
          ref={containerRef}
          className="relative mt-14"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocusCapture={pause}
          onBlurCapture={resume}
          onKeyDown={handleKeyDown}
          style={{ touchAction: "pan-y" }}
          role="region"
          aria-label="Patient testimonials"
          aria-roledescription="carousel"
          tabIndex={0}
        >
          {/* ── Previous arrow ── */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            onMouseEnter={pause}
            onMouseLeave={resume}
            className={twMerge(
              "absolute left-0 top-1/2 z-10 -translate-x-0 -translate-y-1/2 rounded-full",
              "flex h-11 w-11 items-center justify-center bg-white shadow-soft",
              "text-foreground/50 transition-all duration-200 hover:bg-primary hover:text-white hover:shadow-soft-lg",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50",
              "md:-translate-x-14 lg:-translate-x-20",
            )}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>

          {/* ── Slide area ── */}
          <div className="overflow-hidden rounded-2xl py-8">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <TestimonialCard
                  testimonial={TESTIMONIALS[currentIndex]}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Next arrow ── */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            onMouseEnter={pause}
            onMouseLeave={resume}
            className={twMerge(
              "absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full",
              "flex h-11 w-11 items-center justify-center bg-white shadow-soft",
              "text-foreground/50 transition-all duration-200 hover:bg-primary hover:text-white hover:shadow-soft-lg",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50",
              "md:translate-x-14 lg:translate-x-20",
            )}
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* ── Navigation dots ── */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Testimonial slides"
        >
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index, index > currentIndex ? 1 : -1)}
              onMouseEnter={pause}
              onMouseLeave={resume}
              className={twMerge(
                "h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50",
                index === currentIndex
                  ? "w-8 bg-primary"
                  : "w-2.5 bg-muted-300/60 hover:bg-muted-400",
              )}
              role="tab"
              aria-selected={index === currentIndex}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
