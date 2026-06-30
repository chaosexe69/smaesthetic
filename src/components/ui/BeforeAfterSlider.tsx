"use client";

import { useRef, useState, useCallback } from "react";
import { twMerge } from "tailwind-merge";

/* ── Props ── */

interface BeforeAfterSliderProps {
  /** URL for the "before" image (shown on the left) */
  beforeImage: string;
  /** URL for the "after" image (shown on the right) */
  afterImage: string;
  /** Optional label for the "before" side */
  beforeLabel?: string;
  /** Optional label for the "after" side */
  afterLabel?: string;
  className?: string;
}

/* ── Component ── */

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percent);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsDragging(true);
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    },
    [updatePosition],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    },
    [isDragging, updatePosition],
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div
      ref={containerRef}
      className={twMerge(
        "relative w-full select-none overflow-hidden rounded-2xl",
        isDragging ? "cursor-col-resize" : "cursor-ew-resize",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ touchAction: "none" }}
      role="slider"
      aria-label="Before and after image comparison"
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          setPosition((p) => Math.max(0, p - 2));
        } else if (e.key === "ArrowRight") {
          setPosition((p) => Math.min(100, p + 2));
        }
      }}
    >
      {/* ── "After" image (full width — always visible) ── */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterImage}
        alt="After"
        className="block h-full w-full object-cover"
        draggable={false}
      />

      {/* ── "Before" image (clipped to position%) ── */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeImage}
          alt="Before"
          className="block h-full w-full object-cover"
          style={{ width: `${100 / (position / 100)}%` }}
          draggable={false}
        />
      </div>

      {/* ── Labels ── */}
      <span
        className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 font-body text-xs font-medium text-white/90 backdrop-blur-sm"
        style={{ opacity: position > 15 ? 1 : 0 }}
        aria-hidden="true"
      >
        {beforeLabel}
      </span>
      <span
        className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/50 px-3 py-1 font-body text-xs font-medium text-white/90 backdrop-blur-sm"
        style={{ opacity: position < 85 ? 1 : 0 }}
        aria-hidden="true"
      >
        {afterLabel}
      </span>

      {/* ── Divider line + handle ── */}
      <div
        className="pointer-events-none absolute inset-y-0"
        style={{ left: `${position}%` }}
      >
        {/* Vertical line */}
        <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-white drop-shadow-lg" />

        {/* Grip handle */}
        <div
          className={twMerge(
            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
            "flex h-12 w-12 items-center justify-center",
            "rounded-full bg-white shadow-lg transition-transform duration-150",
            isDragging ? "scale-110" : "scale-100",
          )}
        >
          {/* Double chevron grip indicator */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="text-primary-700"
            aria-hidden="true"
          >
            <path
              d="M8 4L4 10L8 16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 4L16 10L12 16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
