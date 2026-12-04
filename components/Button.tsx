import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "quiet";
type Size = "regular" | "compact";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

const sizeClass: Record<Size, string> = {
  regular:
    "h-[var(--btn-h)] rounded-[var(--btn-r)] px-5 text-[length:var(--btn-label)]",
  compact: "h-[var(--btn-h-sm)] rounded-[var(--btn-r-sm)] px-4 text-label",
};

const variantClass: Record<Variant, string> = {
  primary: "bg-chili-600 text-paper hover:bg-chili-700",
  secondary: "bg-fill text-ink hover:bg-thumb",
  quiet: "border border-line bg-fill text-ink hover:border-line-strong",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "regular") {
  return cn(
    "squircle inline-flex items-center justify-center gap-2 font-ui font-semibold transition-colors duration-fast ease-settle",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-chili",
    "disabled:pointer-events-none disabled:opacity-50",
    sizeClass[size],
    variantClass[variant],
  );
}

export function Button({
  variant = "primary",
  size = "regular",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={cn(buttonClasses(variant, size), className)} {...props} />
  );
}
