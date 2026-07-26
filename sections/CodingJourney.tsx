"use client";

import React from "react";
import { CODING_JOURNEY } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";

export default function CodingJourney() {
  return (
    <SectionWrapper id="journey">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="gold" className="w-fit mb-3">
          05 // Chronology
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Coding Journey
        </h2>
        <div className="w-12 h-1 bg-[#d4af37] mt-3 rounded-full" />
      </div>

      {/* Vertical Timeline container */}
      <div className="relative border-l border-slate-300 dark:border-zinc-900 ml-4 md:ml-12 pl-6 md:pl-10 py-2 space-y-12">
        
        {/* Vertical timeline line accent helper */}
        <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-purple-500 via-cyan-400 to-amber-500 opacity-60" />

        {CODING_JOURNEY.map((item, idx) => (
          <div key={idx} className="relative group">
            
            {/* Left timeline glowing dot node */}
            <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full border-2 border-slate-300 dark:border-zinc-950 bg-slate-100 dark:bg-black flex items-center justify-center z-10 transition-all duration-300 group-hover:scale-125 group-hover:border-cyan-400">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-zinc-800 group-hover:bg-cyan-400 transition-colors" />
            </div>

            {/* Glowing blur halo behind dot */}
            <div className="absolute -left-[35px] md:-left-[51px] top-0.5 w-6 h-6 rounded-full bg-cyan-400/0 group-hover:bg-cyan-400/10 blur-[4px] pointer-events-none transition-all duration-300" />

            {/* Content card block */}
            <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 max-w-3xl shadow-[0_4px_30px_rgba(0,0,0,0.3)] transition-colors hover:border-slate-400 dark:hover:border-zinc-800/80">
              <div className="flex justify-between items-baseline flex-wrap gap-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#d4af37]">
                  {item.year}
                </span>
                <span className="text-[9px] font-mono text-slate-500 dark:text-zinc-400 uppercase">
                  Telemetry Point #{idx + 1}
                </span>
              </div>
              
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {item.title}
              </h3>
              
              <p className="text-xs text-slate-600 dark:text-zinc-500 mt-3 leading-relaxed font-sans font-medium">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
