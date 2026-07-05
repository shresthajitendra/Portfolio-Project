import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "cyan" | "purple" | "emerald" | "default";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={twMerge(
        clsx(
          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-semibold border backdrop-blur-md select-none",
          {
            "border-amber-500/20 bg-amber-500/5 text-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.05)]":
              variant === "gold",
            "border-cyan-500/20 bg-cyan-500/5 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.05)]":
              variant === "cyan",
            "border-purple-500/20 bg-purple-500/5 text-purple-300 shadow-[0_0_8px_rgba(138,43,226,0.05)]":
              variant === "purple",
            "border-emerald-500/20 bg-emerald-500/5 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.05)]":
              variant === "emerald",
            "border-zinc-800 bg-zinc-950/40 text-zinc-400":
              variant === "default",
          }
        ),
        className
      )}
      {...props}
    />
  );
}
