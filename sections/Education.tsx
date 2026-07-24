"use client";

import React from "react";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";

export default function Education() {
  return (
    <SectionWrapper id="education">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="cyan" className="w-fit mb-3">
          06 // Academics
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Education
        </h2>
        <div className="w-12 h-1 bg-[#d4af37] mt-3 rounded-full" />
      </div>

      <div className="flex items-center gap-3 text-cyan-400 mb-6">
        <GraduationCap className="w-5 h-5" />
        <h3 className="font-mono text-sm uppercase tracking-widest font-bold text-slate-700 dark:text-zinc-300">
          Academic Background
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EDUCATION.map((edu) => (
          <div
            key={edu.id}
            className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 shadow-md flex flex-col"
          >
            <div className="flex justify-between items-baseline flex-wrap gap-2">
              <span className="text-xs font-mono text-[#d4af37] font-semibold">
                {edu.duration}
              </span>
              <Badge variant={edu.status === "ongoing" ? "emerald" : "default"}>
                {edu.status}
              </Badge>
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-3">
              {edu.degree}
            </h4>
            <p className="text-[11px] font-mono text-slate-500 dark:text-zinc-400 flex items-center gap-1 mt-1">
              <MapPin size={11} className="text-slate-400 dark:text-zinc-600" />
              {edu.institution}
            </p>
            <p className="text-xs text-slate-600 dark:text-zinc-500 mt-4 leading-relaxed font-sans font-medium flex-grow">
              {edu.description}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
