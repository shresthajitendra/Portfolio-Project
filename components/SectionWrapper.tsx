"use client";

import React, { useRef, useEffect, useState } from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  id: string;
  className?: string;
  delay?: number;
}

export default function SectionWrapper({
  children,
  id,
  className = "",
  delay = 0,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Safety fallback: reveal section automatically if observer delayed
    const fallbackTimer = setTimeout(() => {
      setIsInView(true);
    }, 600);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          clearTimeout(fallbackTimer);
          observer.disconnect();
        }
      },
      { rootMargin: "50px 0px 50px 0px", threshold: 0 }
    );

    observer.observe(el);
    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative w-full py-20 md:py-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden ${className}`}
    >
      {/* Space inspired grid divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent opacity-40" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent opacity-40" />

      {/* Slide up fade trigger — pure CSS transition */}
      <div
        className="w-full h-full relative z-10 transition-all"
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0)" : "translateY(30px)",
          transitionDuration: "0.6s",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
          transitionDelay: `${delay}s`,
        }}
      >
        {children}
      </div>
    </section>
  );
}
