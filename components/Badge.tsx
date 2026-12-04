import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "accent";
};

export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "squircle inline-flex h-5 items-center rounded-chip px-2 font-mono text-caption",
        tone === "accent" ? "bg-chili-tint text-chili-ink" : "bg-fill text-ink-2",
        className,
      )}
      {...props}
    />
  );
}
