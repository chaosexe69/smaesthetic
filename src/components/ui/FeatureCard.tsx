"use client";

import { twMerge } from "tailwind-merge";
import FadeInWhenVisible from "@/components/ui/FadeInWhenVisible";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
  className?: string;
}

/**
 * FeatureCard – scroll-triggered animated card with an icon, title, and
 * description. Accepts a custom `index` for staggered entrance delay.
 */
export default function FeatureCard({
  icon,
  title,
  description,
  index,
  className,
}: FeatureCardProps) {
  return (
    <FadeInWhenVisible
      delay={index * 0.1}
      className={twMerge(
        "group rounded-2xl bg-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-soft-lg md:p-8",
        className,
      )}
    >
      <div
        className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white"
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="mb-3 text-display-sm">{title}</h3>
      <p className="text-foreground/60">{description}</p>
    </FadeInWhenVisible>
  );
}
