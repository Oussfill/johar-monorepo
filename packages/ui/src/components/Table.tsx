import type { HTMLAttributes, TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";
import { cn } from "../lib/cn";

export function TableContainer({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("w-full overflow-x-auto", className)} {...props} />
  );
}

export function Table({
  className,
  ...props
}: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <table
      className={cn("w-full text-start border-collapse", className)}
      {...props}
    />
  );
}

export function TableHead({
  tone = "light",
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement> & { tone?: "light" | "dark" }) {
  return (
    <thead
      className={cn(
        "border-b text-[11px] font-bold uppercase tracking-wider",
        tone === "dark"
          ? "bg-surface-dark-elevated border-border-dark text-ink-300"
          : "bg-surface-muted border-ink-200 text-ink-400",
        className
      )}
      {...props}
    />
  );
}

export function TableBody({
  tone = "light",
  className,
  ...props
}: HTMLAttributes<HTMLTableSectionElement> & { tone?: "light" | "dark" }) {
  return (
    <tbody
      className={cn(
        "divide-y text-sm",
        tone === "dark" ? "divide-border-dark" : "divide-ink-100",
        className
      )}
      {...props}
    />
  );
}

export function TableRow({
  tone = "light",
  className,
  ...props
}: HTMLAttributes<HTMLTableRowElement> & { tone?: "light" | "dark" }) {
  return (
    <tr
      className={cn(
        "transition-colors",
        tone === "dark" ? "hover:bg-white/[0.03]" : "hover:bg-brand-tint/50",
        className
      )}
      {...props}
    />
  );
}

export function TableHeaderCell({
  className,
  ...props
}: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn("py-3.5 px-4 text-start font-bold", className)}
      {...props}
    />
  );
}

export function TableCell({
  className,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("py-4 px-4", className)} {...props} />;
}
