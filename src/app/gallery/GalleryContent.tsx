"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import { GALLERY_IMAGES, BEFORE_AFTER_DATA } from "@/data/gallery";

/* ── Animation variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const gridContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

/* ── Aspect ratios for visual variety ── */
const ASPECTS = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[16/9]",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-square",
];

export default function GalleryContent() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const srcList = GALLERY_IMAGES.map((img) => img.src);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  return (
    <>
      {/* ════════════════════════════════════════════
          Hero Banner
         ════════════════════════════════════════════ */}
      <section className="relative flex items-center justify-center overflow-hidden bg-primary py-section-lg">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/60 to-primary" />
        <Container className="relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.span
              variants={fadeUp}
              className="eyebrow mb-4 block text-accent"
            >
              Gallery
            </motion.span>
            <motion.h1
              variants={fadeUp}
              className="text-balance text-white"
            >
              Our Work in Pictures
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mx-auto mt-5 max-w-2xl text-lg text-white/70"
            >
              Take a visual tour of our clinic and see real patient results.
            </motion.p>
          </motion.div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════
          Photo Grid
         ════════════════════════════════════════════ */}
      <section className="py-section">
        <Container>
          <SectionHeading
            eyebrow="Tour"
            title="Explore Our Clinic"
            subtitle="From our welcoming reception to state-of-the-art treatment rooms."
          />

          <motion.div
            variants={gridContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2, margin: "-40px" }}
            className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
          >
            {GALLERY_IMAGES.map((image, index) => (
              <motion.button
                key={index}
                variants={fadeUp}
                onClick={() => openLightbox(index)}
                className={[
                  "group relative w-full overflow-hidden rounded-xl",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50",
                  image.span === 2 ? "col-span-2 row-span-1" : "",
                  ASPECTS[index % ASPECTS.length],
                ].join(" ")}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
                  <span className="rounded-full bg-white/0 px-4 py-1.5 font-body text-xs font-medium text-white/0 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/20 group-hover:text-white">
                    View
                  </span>
                </div>
                <span className="absolute left-2 top-2 rounded-full bg-black/40 px-2.5 py-0.5 font-body text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                  {image.category}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* ════════════════════════════════════════════
          Before & After Showcase
         ════════════════════════════════════════════ */}
      <BeforeAfterShowcase />

      {/* ── Lightbox ── */}
      <Lightbox
        images={srcList}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(i) => setLightboxIndex(i)}
      />
    </>
  );
}

/* ════════════════════════════════════════════════════════════
   Before & After Showcase (inner component)
   ════════════════════════════════════════════════════════════ */

function BeforeAfterShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = BEFORE_AFTER_DATA[activeIndex];

  return (
    <section className="bg-muted/50 py-section">
      <Container>
        <SectionHeading
          eyebrow="Real Results"
          title="Patient Transformations"
          subtitle="Drag the slider left and right to compare before and after results."
        />

        <div className="mt-12">
          {/* Tabs */}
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

          {/* Slider */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" as const }}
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
        </div>
      </Container>
    </section>
  );
}
