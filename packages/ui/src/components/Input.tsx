import type { InputHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type InputTone = "light" | "dark";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  tone?: InputTone;
}

const base =
  "w-full min-h-11 rounded-xl border px-3.5 py-2 text-sm transition-colors outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold disabled:opacity-60";

const tones: Record<InputTone, string> = {
  light: "bg-white border-ink-200 text-ink-900 placeholder:text-ink-300",
  dark: "bg-ink-750 border-ink-600 text-white placeholder:text-ink-300",
};

export function Input({ tone = "light", className, ...props }: InputProps) {
  return <input className={cn(base, tones[tone], className)} {...props} />;
}
