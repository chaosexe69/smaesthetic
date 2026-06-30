"use client";

import { Star } from "lucide-react";
import { twMerge } from "tailwind-merge";
import type { Testimonial } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

/**
 * TestimonialCard – displays a patient review with a large quotation
 * mark icon, star rating, testimonial text, patient name, and treatment.
 */
export default function TestimonialCard({
  testimonial,
  className,
}: TestimonialCardProps) {
  const { name, treatment, quote, rating } = testimonial;

  return (
    <div
      className={twMerge(
        "mx-auto flex max-w-3xl flex-col items-center text-center",
        className,
      )}
    >
      {/* ── Large quotation mark ── */}
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary" aria-hidden="true">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
          <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
        </svg>
      </div>

      {/* ── Star rating ── */}
      <div className="mb-5 flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={18}
            className={i < rating ? "fill-accent text-accent" : "fill-muted-200 text-muted-200"}
            strokeWidth={1.5}
          />
        ))}
      </div>

      {/* ── Quote text ── */}
      <blockquote className="text-balance text-lg leading-relaxed text-foreground/75 md:text-xl">
        &ldquo;{quote}&rdquo;
      </blockquote>

      {/* ── Author ── */}
      <div className="mt-8 flex items-center gap-3">
        {/* Avatar circle with initial */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
          {name.charAt(0)}
        </div>
        <div className="text-left">
          <p className="font-display text-base font-semibold text-foreground">
            {name}
          </p>
          <p className="font-body text-sm text-foreground/50">
            {treatment}
          </p>
        </div>
      </div>
    </div>
  );
}
