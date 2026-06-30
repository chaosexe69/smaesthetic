"use client";

import { useRef, useState, useEffect } from "react";
import { useInView } from "framer-motion";
import { twMerge } from "tailwind-merge";

interface AnimatedCounterProps {
  /** Target number to count up to */
  end: number;
  /** Optional string appended after the number (e.g. "+", "K+") */
  suffix?: string;
  /** Label shown below the number */
  label: string;
  /** Optional icon component */
  icon?: React.ReactNode;
  /** Duration of the count-up animation in milliseconds */
  duration?: number;
  /** Override for number value colour (default: text-foreground) */
  valueClassName?: string;
  /** Override for label colour (default: text-foreground/50) */
  labelClassName?: string;
  className?: string;
}

/**
 * AnimatedCounter – counts from 0 to `end` with a smooth ease-out curve
 * when the element enters the viewport. Fires only once.
 */
export default function AnimatedCounter({
  end,
  suffix = "",
  label,
  icon,
  duration = 2000,
  valueClassName,
  labelClassName,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    let rafId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      /* ease-out cubic */
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isInView, end, duration]);

  return (
    <div
      ref={ref}
      className={twMerge(
        "flex flex-col items-center gap-1.5 text-center",
        className,
      )}
    >
      {icon && <div className="mb-1 text-accent">{icon}</div>}
      <span className={twMerge("font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl", valueClassName)}>
        {count}
        {suffix}
      </span>
      <span className={twMerge("font-body text-sm font-medium text-foreground/50", labelClassName)}>
        {label}
      </span>
    </div>
  );
}
