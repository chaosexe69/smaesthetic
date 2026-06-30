"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import { SERVICES, CATEGORIES, type ServiceCategory } from "@/data/services";

/* ── Shared ease curve ── */
/* ── Card animation variants ── */
const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.96,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

/* ── Component ── */

export default function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory | "All">(
    "All",
  );

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? SERVICES
        : SERVICES.filter((s) => s.category === activeFilter),
    [activeFilter],
  );

  return (
    <section className="py-section">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive Aesthetic Care"
          subtitle="From advanced facial rejuvenation to body contouring, every treatment is tailored to your unique needs."
        />

        {/* ── Filter Pills ── */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={[
                "rounded-full px-5 py-2 font-body text-sm font-medium transition-all duration-200",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50",
                activeFilter === cat.value
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white text-foreground/60 shadow-soft hover:bg-muted/50 hover:text-foreground",
              ].join(" ")}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ── Cards Grid with AnimatePresence ── */}
        <div className="mt-10 overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filtered.map((service) => (
                <motion.div
                  key={service.slug}
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <ServiceCard service={service} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
