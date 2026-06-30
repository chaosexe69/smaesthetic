"use client";

import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  FlaskConical,
  Zap,
  Syringe,
  Search,
  Clock,
  Shield,
  Sparkles,
} from "lucide-react";
import { twMerge } from "tailwind-merge";
import { type Service } from "@/data/services";

/* ── Icon map — all icons used by the seed data ── */
type LucideIcon = React.ComponentType<{ size?: number; strokeWidth?: number }>;

const ICON_MAP: Record<string, LucideIcon> = {
  Droplets,
  FlaskConical,
  Zap,
  Syringe,
  Search,
  Clock,
  Shield,
  Sparkles,
};

interface ServiceCardProps {
  service: Service;
  className?: string;
}

/**
 * ServiceCard – displays a service with an icon, title, description,
 * and a "Learn More" link. Designed for AnimatePresence + layout
 * animations in the parent grid.
 */
export default function ServiceCard({ service, className }: ServiceCardProps) {
  const IconComponent = ICON_MAP[service.icon];

  return (
    <div
      className={twMerge(
        "group rounded-2xl bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg md:p-8",
        className,
      )}
    >
      {/* Icon */}
      <div
        className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white"
        aria-hidden="true"
      >
        {IconComponent ? <IconComponent size={28} strokeWidth={1.5} /> : null}
      </div>

      {/* Title */}
      <h3 className="mb-2 text-display-sm">{service.title}</h3>

      {/* Category badge */}
      <span
        className={twMerge(
          "mb-3 inline-block rounded-full px-2.5 py-0.5 font-body text-[11px] font-medium uppercase tracking-wider",
          service.category === "Skin"
            ? "bg-primary/10 text-primary"
            : service.category === "Hair"
              ? "bg-accent/10 text-accent-600"
              : "bg-muted-200/50 text-muted-600",
        )}
      >
        {service.category}
      </span>

      {/* Description */}
      <p className="mb-5 text-foreground/60">{service.description}</p>

      {/* Learn More */}
      <Link
        href={`/services/${service.slug}`}
        className="group/link inline-flex items-center gap-1.5 font-body text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-600"
      >
        Learn More
        <ArrowRight
          size={14}
          className="transition-transform duration-200 group-hover/link:translate-x-1"
          strokeWidth={1.5}
        />
      </Link>
    </div>
  );
}
