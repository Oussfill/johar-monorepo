import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "start",
  tone = "light",
  action,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered
          ? "items-center text-center max-w-2xl mx-auto"
          : "md:flex-row md:items-end justify-between",
        className
      )}
    >
      <div className={cn(!centered && "max-w-2xl")}>
        {kicker && (
          <p className="text-xs font-bold uppercase tracking-wider text-brand-gold">
            {kicker}
          </p>
        )}
        <h2
          className={cn(
            "text-3xl sm:text-4xl font-bold mt-2",
            dark ? "text-ink-50" : "text-ink-900"
          )}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={cn(
              "mt-3 text-sm sm:text-base leading-relaxed",
              dark ? "text-ink-300" : "text-ink-400"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
