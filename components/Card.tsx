import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const cardClassName =
  "squircle rounded-card border border-line bg-surface p-5 text-ink shadow-card";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(cardClassName, className)} {...props} />;
}
