"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function MouseFollower() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip entirely on mobile/touch — GSAP never runs
    if (window.innerWidth <= 768 || navigator.maxTouchPoints > 0) return;

    const cursorDot = cursorDotRef.current;
    const cursorRing = cursorRingRef.current;
    if (!cursorDot || !cursorRing) return;

    // Set initial positions
    gsap.set(cursorDot, { xPercent: -50, yPercent: -50 });
    gsap.set(cursorRing, { xPercent: -50, yPercent: -50 });

    const xDotTo = gsap.quickTo(cursorDot, "x", { duration: 0.1, ease: "power3.out" });
    const yDotTo = gsap.quickTo(cursorDot, "y", { duration: 0.1, ease: "power3.out" });

    const xRingTo = gsap.quickTo(cursorRing, "x", { duration: 0.4, ease: "power3.out" });
    const yRingTo = gsap.quickTo(cursorRing, "y", { duration: 0.4, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      xDotTo(e.clientX);
      yDotTo(e.clientY);
      xRingTo(e.clientX);
      yRingTo(e.clientY);

      // Hide custom cursor when hovering over the AI chat widget
      const aisaRoot = document.getElementById("aisa-root");
      if (aisaRoot && aisaRoot.contains(e.target as Node)) {
        gsap.to([cursorDot, cursorRing], { opacity: 0, duration: 0.15 });
        document.body.style.cursor = "auto";
      } else {
        gsap.to([cursorDot, cursorRing], { opacity: 1, duration: 0.15 });
        if (window.innerWidth > 768) document.body.style.cursor = "none";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Hover interactions
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target or parent is interactive
      const isInteractive = 
        target.closest("button") || 
        target.closest("a") || 
        target.closest("input") || 
        target.closest("textarea") || 
        target.closest(".interactive") ||
        target.tagName === "A" || 
        target.tagName === "BUTTON";

      if (isInteractive) {
        gsap.to(cursorRing, {
          scale: 2.2,
          borderColor: "rgba(6, 182, 212, 0.8)", // Cyan glow
          backgroundColor: "rgba(6, 182, 212, 0.05)",
          duration: 0.3
        });
        gsap.to(cursorDot, {
          scale: 0.5,
          backgroundColor: "#00f0ff",
          duration: 0.3
        });
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const isInteractive = 
        target.closest("button") || 
        target.closest("a") || 
        target.closest(".interactive") ||
        target.tagName === "A" || 
        target.tagName === "BUTTON";

      if (isInteractive) {
        gsap.to(cursorRing, {
          scale: 1,
          borderColor: "rgba(212, 175, 55, 0.4)", // Gold default outline
          backgroundColor: "transparent",
          duration: 0.3
        });
        gsap.to(cursorDot, {
          scale: 1,
          backgroundColor: "#d4af37", // Gold default dot
          duration: 0.3
        });
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <>
      {/* Small Core Dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-[#d4af37] rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      {/* Glowing Outer Halo */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-amber-500/40 pointer-events-none z-[9998] shadow-[0_0_12px_rgba(245,158,11,0.15)] transition-colors duration-300 hidden md:block"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </>
  );
}
