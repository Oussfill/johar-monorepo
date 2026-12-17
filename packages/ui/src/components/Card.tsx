import type { HTMLAttributes } from "react";
import { cn } from "../lib/cn";

export type CardTone = "light" | "dark" | "tint";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  hover?: boolean;
}

const base = "rounded-panel p-6";

const tones: Record<CardTone, string> = {
  light: "bg-white border border-ink-200 shadow-sm",
  dark: "bg-surface-dark-card border border-border-dark text-ink-50 shadow-lg",
  tint: "bg-surface-tint border border-brand-gold/25",
};

const hoverTones: Record<CardTone, string> = {
  light:
    "transition-all duration-200 hover:border-brand-gold hover:shadow-lg",
  dark: "transition-all duration-200 hover:border-brand-gold-accent/50 hover:shadow-xl",
  tint: "transition-all duration-200 hover:border-brand-gold/60 hover:shadow-md",
};

export function Card({
  tone = "light",
  hover = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(base, tones[tone], hover && hoverTones[tone], className)}
      {...props}
    />
  );
}

export function CardHover({
  tone = "light",
  className,
  ...props
}: Omit<CardProps, "hover">) {
  return <Card tone={tone} hover className={className} {...props} />;
}
