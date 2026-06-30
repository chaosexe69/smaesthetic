"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

/**
 * PageTransitionWrapper – wraps `{children}` in a keyed motion.div
 * so that navigating between routes triggers a subtle 200ms fade-in.
 *
 * The `key={pathname}` ensures the animation re-plays on every route change.
 */
export default function PageTransitionWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
