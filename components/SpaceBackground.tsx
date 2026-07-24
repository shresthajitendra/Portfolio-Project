"use client";

import React, { useState, useLayoutEffect } from "react";
import dynamic from "next/dynamic";

// Only loaded on desktop — three.js never ships to mobile
const WebGLStars = dynamic(() => import("./SpaceBackgroundWebGL"), { ssr: false });

export default function SpaceBackground() {
  const [isDesktop, setIsDesktop] = useState(false);

  useLayoutEffect(() => {
    if (window.innerWidth >= 1024) {
      setIsDesktop(true);
    }
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden bg-black">
      {/* CSS Nebula Gradients — always rendered, no GPU cost */}
      <div className="absolute inset-0 bg-radial-[circle_at_top_right] from-purple-900/15 via-black to-black pointer-events-none" />
      <div className="absolute inset-0 bg-radial-[circle_at_bottom_left] from-cyan-900/10 via-black to-black pointer-events-none opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#000_100%)] pointer-events-none" />

      {/* CSS dot-stars on mobile (zero JS cost) */}
      {!isDesktop && <div className="css-stars" />}

      {/* WebGL Stars Canvas — desktop only, separate chunk */}
      {isDesktop && <WebGLStars />}
    </div>
  );
}
