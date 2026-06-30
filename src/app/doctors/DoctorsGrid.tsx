"use client";

import { motion } from "framer-motion";
import DoctorCard from "@/components/ui/DoctorCard";
import { type Doctor } from "@/data/doctors";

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

interface DoctorsGridProps {
  doctors: Doctor[];
}

export default function DoctorsGrid({ doctors }: DoctorsGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: "-40px" }}
      className="grid gap-8 sm:gap-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
    >
      {doctors.map((doctor) => (
        <motion.div key={doctor.slug} variants={cardVariants}>
          <DoctorCard doctor={doctor} />
        </motion.div>
      ))}
    </motion.div>
  );
}
