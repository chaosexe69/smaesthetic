"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

/* ── Shared ease curve ── */
const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ── Animation variants ── */

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.85,
    transition: { duration: 0.3, ease: EASE },
  },
};

/* ── Props ── */

interface LightboxProps {
  /** Array of image source URLs */
  images: string[];
  /** Current image index */
  currentIndex: number;
  /** Whether the lightbox is open */
  isOpen: boolean;
  /** Called when the lightbox is closed */
  onClose: () => void;
  /** Called with the new index on navigation */
  onNavigate: (index: number) => void;
}

/* ── Component ── */

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  /* ── Keyboard navigation ── */
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        const prev = (currentIndex - 1 + images.length) % images.length;
        onNavigate(prev);
      } else if (e.key === "ArrowRight") {
        const next = (currentIndex + 1) % images.length;
        onNavigate(next);
      }
    },
    [isOpen, currentIndex, images.length, onClose, onNavigate],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    /* Prevent body scroll when lightbox is open */
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown, isOpen]);

  /* ── Click outside the image (on backdrop) to close ── */
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="lightbox-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* ── Close button ── */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/70 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 hover:text-white"
            aria-label="Close lightbox"
          >
            <X size={20} strokeWidth={1.5} />
          </button>

          {/* ── Previous button ── */}
          <button
            onClick={() =>
              onNavigate(
                (currentIndex - 1 + images.length) % images.length,
              )
            }
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white/70 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 hover:text-white"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>

          {/* ── Next button ── */}
          <button
            onClick={() =>
              onNavigate((currentIndex + 1) % images.length)
            }
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white/70 backdrop-blur-sm transition-colors duration-200 hover:bg-white/20 hover:text-white"
            aria-label="Next image"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>

          {/* ── Image (nested AnimatePresence so exit plays on nav) ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative max-h-[85vh] max-w-[90vw] overflow-hidden rounded-2xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[currentIndex]}
                alt={`Gallery image ${currentIndex + 1} of ${images.length}`}
                className="h-auto w-auto max-h-[85vh] max-w-[90vw] object-contain"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* ── Counter ── */}
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/40 px-4 py-1.5 font-body text-xs font-medium text-white/80 backdrop-blur-sm">
            {currentIndex + 1} / {images.length}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
