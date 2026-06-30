"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import { BEFORE_AFTER_DATA } from "@/data/gallery";

/* ── Shared ease curve ── */
const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Animation variants ── */
const sectionVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const elementVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/* ── Component ── */

export default function BeforeAfterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = BEFORE_AFTER_DATA[activeIndex];

  return (
    <section className="bg-muted/50 py-section">
      <Container>
        <SectionHeading
          eyebrow="Real Results"
          title="Before & After"
          subtitle="See the transformative results our patients have achieved with our advanced aesthetic treatments."
        />

        {/* ── Treatment selector tabs ── */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2, margin: "-40px" }}
          className="mt-12"
        >
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            {BEFORE_AFTER_DATA.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(index)}
                className={[
                  "rounded-full px-5 py-2 font-body text-sm font-medium transition-all duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50",
                  activeIndex === index
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-foreground/60 shadow-soft hover:bg-muted/50 hover:text-foreground",
                ].join(" ")}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* ── Slider ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              variants={elementVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -16, transition: { duration: 0.25 } }}
              className="mx-auto max-w-4xl"
            >
              <BeforeAfterSlider
                beforeImage={current.beforeImage}
                afterImage={current.afterImage}
                beforeLabel="Before"
                afterLabel="After"
                className="aspect-[4/3] w-full shadow-soft-lg"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
