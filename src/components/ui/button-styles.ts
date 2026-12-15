export type ButtonVariant =
  | "accent"
  | "accent-outline"
  | "cyan"
  | "outline"
  | "subtle"
  | "ghost";

export type ButtonSize = "xs" | "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  accent: "nb-btn-primary",
  "accent-outline": "nb-btn-primary-outline",
  cyan: "nb-btn-cyan",
  outline: "nb-btn-secondary",
  subtle: "nb-btn-secondary bg-elevated",
  ghost: "nb-btn-ghost",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-7 px-2.5 text-[11px] gap-1.5",
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-xs sm:text-sm gap-2",
  lg: "h-11 px-5 text-sm gap-2",
};

export function buttonClassName({
  variant = "outline",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return [
    "nb-btn font-medium",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
