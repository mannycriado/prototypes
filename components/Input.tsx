import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
};

export function Input({ label, hint, id, className, name, ...props }: InputProps) {
  const inputId = id ?? name ?? label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div className="grid gap-2">
      <label htmlFor={inputId} className="font-ui text-label text-ink">
        {label}
      </label>
      <input
        id={inputId}
        name={name}
        className={cn(
          "squircle h-[var(--btn-h)] w-full rounded-[var(--btn-r)] border border-line bg-bg px-4 font-ui text-body text-ink",
          "placeholder:text-ink-3",
          "focus-visible:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-chili",
          className,
        )}
        {...props}
      />
      {hint ? <p className="font-mono text-caption text-ink-3">{hint}</p> : null}
    </div>
  );
}
