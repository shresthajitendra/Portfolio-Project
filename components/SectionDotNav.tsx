"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SECTIONS = [
  { id: "home",         label: "Home" },
  { id: "about",        label: "About" },
  { id: "skills",       label: "Skills" },
  { id: "projects",     label: "Projects" },
  { id: "services",     label: "Services" },
  { id: "journey",      label: "Journey" },
  { id: "education",    label: "Education" },
  { id: "certificates", label: "Certs" },
  { id: "contact",      label: "Contact" },
];

export default function SectionDotNav() {
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredDot, setHoveredDot] = useState<string | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-[9800] hidden lg:flex flex-col items-center gap-3">
      {SECTIONS.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <div key={id} className="relative flex items-center justify-end group">
            {/* Tooltip label */}
            <AnimatePresence>
              {hoveredDot === id && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  className="absolute right-7 text-[10px] font-mono uppercase tracking-widest text-zinc-400 whitespace-nowrap pointer-events-none"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Dot */}
            <button
              onClick={() => scrollTo(id)}
              onMouseEnter={() => setHoveredDot(id)}
              onMouseLeave={() => setHoveredDot(null)}
              className="relative flex items-center justify-center cursor-pointer"
              aria-label={`Scroll to ${label}`}
            >
              <motion.div
                animate={{
                  width: isActive ? 20 : 6,
                  height: isActive ? 6 : 6,
                  backgroundColor: isActive ? "#00f0ff" : "#3f3f46",
                  boxShadow: isActive ? "0 0 10px rgba(6,182,212,0.6)" : "none",
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="rounded-full"
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}
