import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type BadgeVariant =
  | "gold"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "dark";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const base =
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider";

const variants: Record<BadgeVariant, string> = {
  gold: "bg-brand-tint text-brand-gold border border-brand-gold/30",
  success: "bg-success/15 text-success border border-success/30",
  warning: "bg-warning/15 text-warning border border-warning/30",
  danger: "bg-danger/15 text-danger border border-danger/30",
  info: "bg-info/15 text-info border border-info/30",
  neutral: "bg-ink-100 text-ink-600 border border-ink-200",
  dark: "bg-ink-900 text-white",
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span className={cn(base, variants[variant], className)} {...props} />
  );
}
