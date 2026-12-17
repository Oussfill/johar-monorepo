import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

export interface SidebarItemProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  icon?: ReactNode;
  badge?: ReactNode;
}

export function SidebarItem({
  active = false,
  icon,
  badge,
  children,
  className,
  type = "button",
  ...props
}: SidebarItemProps) {
  return (
    <button
      type={type}
      className={cn(
        "w-full min-h-11 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-accent",
        active
          ? "bg-brand-gold-accent/15 text-brand-gold-accent border border-brand-gold-accent/30"
          : "text-ink-300 hover:bg-white/5 hover:text-white border border-transparent",
        className
      )}
      {...props}
    >
      <span className="inline-flex items-center gap-2.5 truncate">
        {icon && <span className="shrink-0">{icon}</span>}
        <span className="truncate">{children}</span>
      </span>
      {badge && <span className="shrink-0">{badge}</span>}
    </button>
  );
}
