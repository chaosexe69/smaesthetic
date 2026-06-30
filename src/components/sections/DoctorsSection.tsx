"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import DoctorCard from "@/components/ui/DoctorCard";
import { DOCTORS } from "@/data/doctors";

/* ── Shared ease curve ── */
/* ── Animation variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

/* ── Component ── */

export default function DoctorsSection() {
  return (
    <section className="bg-background py-section">
      <Container>
        <SectionHeading
          eyebrow="Our Team"
          title="Meet Our Doctors"
          subtitle="World-class expertise, compassionate care — every member of our team is dedicated to helping you look and feel your best."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2, margin: "-40px" }}
          className="mt-16 grid gap-8 sm:gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {DOCTORS.map((doctor) => (
            <motion.div key={doctor.slug} variants={cardVariants}>
              <DoctorCard doctor={doctor} />
            </motion.div>
          ))}
        </motion.div>

        {/* ── Bottom CTA ── */}
        <motion.div
          variants={cardVariants}
          className="mt-16 text-center"
        >
          <Link
            href="/doctors"
            className="group inline-flex items-center gap-2 font-body text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-600"
          >
            Meet the Full Team
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
