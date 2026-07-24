"use client";

import React from "react";
import { twMerge } from "tailwind-merge";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, rows = 4, ...props }, ref) => {
    return (
      <textarea
        className={twMerge(
          "flex w-full rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-3 text-sm text-[var(--foreground)] outline-none backdrop-blur-md transition-all duration-300 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 focus:shadow-[0_0_15px_rgba(6,182,212,0.08)] resize-none",
          className
        )}
        rows={rows}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
