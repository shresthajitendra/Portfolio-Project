"use client";

import React from "react";

export default function SpaceBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden bg-black pointer-events-none">
      {/* CSS Nebula Gradients — zero GPU/JS execution cost */}
      <div className="absolute inset-0 bg-radial-[circle_at_top_right] from-purple-900/15 via-black to-black pointer-events-none" />
      <div className="absolute inset-0 bg-radial-[circle_at_bottom_left] from-cyan-900/10 via-black to-black pointer-events-none opacity-80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#000_100%)] pointer-events-none" />

      {/* Ultra-fast CSS starfield */}
      <div className="css-stars" />
    </div>
  );
}
