"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeInWhenVisible from "@/components/ui/FadeInWhenVisible";

/* ── Standardised entrance animation ── */

const entrance = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

/* ── Component ── */

export default function AboutPreview() {
  return (
    <section className="bg-muted/50 py-section">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2, margin: "-40px" }}
          className="grid items-center gap-12 md:grid-cols-2 md:gap-16"
        >
          {/* ── Image ── */}
          <motion.div
            variants={entrance}
            className="overflow-hidden rounded-2xl"
          >
            <div
              className="h-80 w-full bg-cover bg-center md:h-[28rem]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop')",
              }}
            />
          </motion.div>

          {/* ── Text ── */}
          <motion.div variants={entrance}>
            <SectionHeading
              eyebrow="About Us"
              title="Our Clinic"
              subtitle="At SM Aesthetic Clinic, we believe that aesthetic medicine is about enhancing your natural beauty — not changing who you are."
              align="left"
            />

            <div className="mt-6 space-y-4 text-foreground/70">
              <p>
                Founded in Srinagar, SM Aesthetic Clinic combines decades of
                medical expertise with the latest advances in aesthetic
                technology. Our team of experienced practitioners is dedicated
                to providing safe, effective, and personalized care.
              </p>
              <p>
                We understand that every face tells a story. Our approach is
                collaborative, conservative, and always focused on achieving
                natural-looking results that stand the test of time.
              </p>
            </div>

            <motion.div variants={entrance} className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-body text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-600"
              >
                Learn More About Us
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
