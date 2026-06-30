import { twMerge } from "tailwind-merge";

interface SectionHeadingProps {
  /** Small uppercase label above the title */
  eyebrow?: string;
  /** Main heading */
  title: string;
  /** Supporting text below the title */
  subtitle?: string;
  /** Horizontal alignment */
  align?: "center" | "left";
  className?: string;
}

/**
 * SectionHeading – consistently styled heading block for page sections.
 * Renders an optional eyebrow, a display title, and an optional subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={twMerge(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <span className="eyebrow block mb-4">{eyebrow}</span>
      )}
      <h2
        className={twMerge(
          "text-balance",
          align === "center" ? "mx-auto" : "",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/60">
          {subtitle}
        </p>
      )}
    </div>
  );
}
