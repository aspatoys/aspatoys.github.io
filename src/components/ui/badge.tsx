import type { ReactNode } from "react";

export type BadgeVariant =
  | "accent"
  | "accent-solid"
  | "cyan"
  | "cyan-solid"
  | "frosted"
  | "neutral"
  | "warning"
  | "success";

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  accent:
    "border border-[var(--theme-primary)] bg-surface text-[var(--theme-primary)] shadow-[2px_2px_0_0_var(--theme-secondary)] font-semibold",
  "accent-solid":
    "border border-[var(--theme-primary)] bg-[var(--theme-primary)] text-white shadow-[2px_2px_0_0_var(--theme-secondary)] font-semibold",
  cyan:
    "border border-[var(--theme-secondary)] bg-surface text-cyan-ink font-medium",
  "cyan-solid":
    "border border-[var(--theme-secondary)] bg-[var(--theme-secondary)] text-[#061316] font-semibold",
  frosted: "border border-[var(--theme-secondary)] bg-[#0a0b0e] text-white",
  neutral: "border border-line bg-surface text-ink-secondary",
  warning: "border border-amber-500 bg-surface text-[var(--status-warning)]",
  success: "border border-emerald-600 bg-surface text-[var(--status-success)]",
};

export function Badge({
  variant = "neutral",
  mono = false,
  className = "",
  title,
  children,
}: {
  variant?: BadgeVariant;
  mono?: boolean;
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <span
      title={title}
      className={[
        "nb-badge inline-flex items-center gap-1 px-2 py-0.5 text-[11px] leading-tight tracking-wide",
        mono ? "font-mono tabular-nums" : "",
        BADGE_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
