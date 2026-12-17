import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  icon?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  tone = "light",
  className,
}: StatCardProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "rounded-panel p-6 flex items-center justify-between gap-4 border",
        dark
          ? "bg-surface-dark-card border-border-dark text-ink-50 shadow-lg"
          : "bg-white border-ink-200 text-ink-900 shadow-xs",
        className
      )}
    >
      <div>
        <p
          className={cn(
            "text-xs font-bold uppercase tracking-wider",
            dark ? "text-brand-gold-accent" : "text-ink-400"
          )}
        >
          {label}
        </p>
        <p
          dir="ltr"
          className={cn(
            "text-3xl font-bold mt-2 font-mono",
            dark ? "text-white" : "text-ink-900"
          )}
        >
          {value}
        </p>
        {sublabel && (
          <p className="text-xs text-ink-300 mt-1">{sublabel}</p>
        )}
      </div>
      {icon && (
        <div
          className={cn(
            "h-12 w-12 rounded-2xl flex items-center justify-center shrink-0",
            dark
              ? "bg-white/10 text-brand-gold-accent"
              : "bg-brand-tint text-brand-gold"
          )}
        >
          {icon}
        </div>
      )}
    </div>
  );
}
