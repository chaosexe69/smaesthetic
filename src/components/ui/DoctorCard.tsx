"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { type Doctor } from "@/data/doctors";

interface DoctorCardProps {
  doctor: Doctor;
  className?: string;
}

/**
 * DoctorCard – displays a doctor with a circular photo, name,
 * qualifications, and specialty tag. On hover/tap, a semi-transparent
 * overlay slides up revealing a bio excerpt and a "View Profile" link.
 */
export default function DoctorCard({
  doctor,
  className,
}: DoctorCardProps) {
  return (
    <div
      className={twMerge(
        "group flex flex-col items-center text-center",
        className,
      )}
    >
      {/* ── Photo + overlay ── */}
      <div className="relative mb-4 h-56 w-56 overflow-hidden rounded-full md:h-64 md:w-64">
        {/* Photo */}
        <div
          className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105 group-active:scale-105"
          style={{ backgroundImage: `url('${doctor.photo}')` }}
        />

        {/* Gradient overlay at bottom (inactive state) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100" />

        {/* Hover/touch overlay – slides up from bottom */}
        <div className="absolute inset-0 flex translate-y-4 flex-col justify-end rounded-full bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-active:translate-y-0 group-active:opacity-100">
          <p className="line-clamp-3 text-left text-sm leading-relaxed text-white/90">
            {doctor.bio}
          </p>
          <Link
            href={`/doctors/${doctor.slug}`}
            className="mt-3 inline-flex items-center gap-1 self-start font-body text-xs font-medium text-accent transition-colors duration-200 hover:text-accent-300"
          >
            View Profile
            <ArrowRight size={12} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {/* ── Info ── */}
      <h3 className="font-display text-xl font-semibold text-foreground">
        {doctor.name}
      </h3>
      <p className="mt-0.5 font-body text-sm text-foreground/50">
        {doctor.title}
      </p>
      <span className="mt-2 inline-block rounded-full bg-primary/10 px-3.5 py-1 font-body text-[11px] font-medium uppercase tracking-wider text-primary">
        {doctor.specialty}
      </span>
    </div>
  );
}
