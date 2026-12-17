import { cn } from "../lib/cn";

export interface LanguageOption<T extends string = string> {
  code: T;
  label: string;
}

export interface LanguageSwitcherProps<T extends string = string> {
  locale: T;
  options: readonly LanguageOption<T>[];
  onChange: (next: T) => void;
  tone?: "dark" | "light";
  ariaLabel?: string;
  className?: string;
}

export function LanguageSwitcher<T extends string>({
  locale,
  options,
  onChange,
  tone = "dark",
  ariaLabel = "Language Switcher",
  className,
}: LanguageSwitcherProps<T>) {
  const dark = tone === "dark";

  return (
    <div
      className={cn("inline-flex items-center gap-1", className)}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => onChange(opt.code)}
            aria-pressed={active}
            className={cn(
              "px-2 py-0.5 rounded text-[11px] font-semibold uppercase transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-accent",
              active
                ? "bg-brand-gold text-white"
                : dark
                ? "text-ink-300 hover:text-white"
                : "text-ink-600 hover:text-ink-900"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
