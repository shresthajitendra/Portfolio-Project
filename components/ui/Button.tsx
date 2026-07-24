"use client";

import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "cyan" | "gold" | "emerald";
  size?: "sm" | "md" | "lg";
  glowing?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "outline", size = "md", glowing = false, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={twMerge(
          clsx(
            "relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-wide transition-all duration-300 active:scale-95 cursor-pointer outline-none select-none",
            {
              // Sizes
              "px-4 py-1.5 text-xs": size === "sm",
              "px-6 py-2.5 text-sm": size === "md",
              "px-8 py-3.5 text-base": size === "lg",

              // Variants
              // Luxury Outline
              "border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--foreground)] hover:border-zinc-400 hover:text-white backdrop-blur-md":
                variant === "outline",

              // Gold Theme Button
              "border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-200 hover:bg-amber-500/20 hover:border-amber-400/60 hover:shadow-[0_0_15px_rgba(245,158,11,0.2)]":
                variant === "gold",

              // Cyan Theme Button
              "border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-200 hover:bg-cyan-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]":
                variant === "cyan",

              // Emerald Theme Button
              "border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400/60 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]":
                variant === "emerald",

              // Primary Solid Dark
              "bg-slate-900 text-white dark:bg-white dark:text-black hover:bg-slate-800 dark:hover:bg-zinc-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]":
                variant === "primary",

              // Secondary
              "bg-slate-100 text-slate-700 border border-slate-300 hover:bg-slate-200 hover:text-slate-900 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-white":
                variant === "secondary",
            },
            className
          )
        )}
        {...props}
      >
        {/* Subtle sliding reflection overlay on hover */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]" />

        {/* Glow halo behind button if requested */}
        {glowing && (
          <span className="absolute -inset-px rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-amber-500 opacity-30 blur-sm -z-10 group-hover:opacity-75 transition-opacity" />
        )}
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";
