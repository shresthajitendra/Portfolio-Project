"use client";

import { useEffect, useState } from "react";

export interface MousePosition {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
}

export function useMousePosition(): MousePosition {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    clientX: 0,
    clientY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const xNormalized = (event.clientX / window.innerWidth) * 2 - 1;
      const yNormalized = -(event.clientY / window.innerHeight) * 2 + 1;

      setMousePosition({
        x: xNormalized,
        y: yNormalized,
        clientX: event.clientX,
        clientY: event.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return mousePosition;
}
