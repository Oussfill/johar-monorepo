import type { SelectHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type SelectTone = "light" | "dark";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  tone?: SelectTone;
}

const base =
  "w-full min-h-11 rounded-xl border px-3.5 py-2 text-sm transition-colors outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold disabled:opacity-60";

const tones: Record<SelectTone, string> = {
  light: "bg-white border-ink-200 text-ink-900",
  dark: "bg-ink-750 border-ink-600 text-white",
};

export function Select({ tone = "light", className, ...props }: SelectProps) {
  return <select className={cn(base, tones[tone], className)} {...props} />;
}
