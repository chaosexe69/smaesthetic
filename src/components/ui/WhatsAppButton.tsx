"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { useMobileMenu } from "@/contexts/MobileMenuContext";

/* ── WhatsApp link with pre-filled message ── */
const WHATSAPP_NUMBER = "919419012345";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I'd like to know more about your treatments.")}`;

/* ── Brand green ── */
const WHATSAPP_GREEN = "#25D366";

/* ═══════════════════════════════════════════════════════════════
   Component
   ═══════════════════════════════════════════════════════════════ */

export default function WhatsAppButton() {
  const { isOpen: isMobileOpen } = useMobileMenu();

  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      /* ── Gentle pulse (slow loop) ── */
      animate={{ scale: [1, 1.05, 1] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.95 }}
      /* ── Visibility when mobile menu is open ── */
      className={[
        "group fixed bottom-6 right-6 z-50 flex items-center gap-0",
        "rounded-full px-3.5 py-3 text-white shadow-lg",
        "transition-all duration-300 ease-in-out",
        isMobileOpen
          ? "pointer-events-none translate-y-4 scale-90 opacity-0"
          : "",
        /* Hover expansion: pill widens to reveal text */
        "hover:gap-2 hover:pr-5 hover:shadow-xl",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
      ].join(" ")}
      style={{ backgroundColor: WHATSAPP_GREEN }}
    >
      <FaWhatsapp size={22} />

      {/* Text label that appears on hover — uses group-hover */}
      <span
        className={[
          "overflow-hidden whitespace-nowrap text-sm font-medium",
          "max-w-0 opacity-0",
          "transition-all duration-300 ease-in-out",
          "group-hover:max-w-[120px] group-hover:opacity-100",
        ].join(" ")}
      >
        Chat with us
      </span>
    </motion.a>
  );
}
