"use client";

import React from "react";

// Simple wrapper that does NOT interfere with native scrolling.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
