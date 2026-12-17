import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  kicker?: string;
  tone?: "light" | "dark";
  maxWidthClass?: string;
  closeLabel?: string;
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  kicker,
  tone = "light",
  maxWidthClass = "max-w-xl",
  closeLabel = "Close",
  children,
}: ModalProps) {
  if (!open) return null;
  const dark = tone === "dark";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={cn(
          "relative w-full rounded-2xl shadow-2xl border overflow-hidden my-auto",
          maxWidthClass,
          dark
            ? "bg-surface-dark-card border-border-dark text-ink-50"
            : "bg-white border-ink-200 text-ink-900"
        )}
      >
        {(title || kicker) && (
          <div className="bg-ink-800 px-6 py-5 text-white flex items-start justify-between gap-4">
            <div>
              {kicker && (
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                  {kicker}
                </span>
              )}
              {title && <h3 className="text-xl font-bold mt-1">{title}</h3>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="min-h-9 min-w-9 inline-flex items-center justify-center rounded-full text-ink-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-accent"
            >
              ✕
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
