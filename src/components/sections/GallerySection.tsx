"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import { GALLERY_IMAGES } from "@/data/gallery";

/* ── Shared ease curve ── */
/* ── Animation variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/* ── Aspect ratio classes for a varied grid ── */
const ASPECTS = [
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[16/9]",
  "aspect-square",
  "aspect-square",
  "aspect-[3/4]",
  "aspect-[4/3]",
];

/* ── Component ── */

export default function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const srcList = GALLERY_IMAGES.map((img) => img.src);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  const navigateLightbox = useCallback(
    (index: number) => setLightboxIndex(index),
    [],
  );

  return (
    <>
      <section className="py-section">
        <Container>
          <SectionHeading
            eyebrow="Gallery"
            title="A Look Inside Our Clinic"
            subtitle="Browse our clinic environment, advanced equipment, and treatment experiences."
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2, margin: "-40px" }}
            className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
          >              {GALLERY_IMAGES.map((image, index) => (
              <motion.button
                key={index}
                variants={imageVariants}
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

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30">
                  <span className="rounded-full bg-white/0 px-4 py-1.5 font-body text-xs font-medium text-white/0 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/20 group-hover:text-white">
                    View
                  </span>
                </div>

                {/* Category badge */}
                <span className="absolute left-2 top-2 rounded-full bg-black/40 px-2.5 py-0.5 font-body text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                  {image.category}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* ── Lightbox ── */}
      <Lightbox
        images={srcList}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </>
  );
}
