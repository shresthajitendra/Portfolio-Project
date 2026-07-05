"use client";

import React from "react";
import { GraduationCap, MapPin, Milestone } from "lucide-react";
import { EDUCATION, ROADMAP } from "@/constants";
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
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Education & Roadmap
        </h2>
        <div className="w-12 h-1 bg-[#d4af37] mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Current Education */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
          <div className="flex items-center gap-3 text-cyan-400 mb-2">
            <GraduationCap className="w-5 h-5" />
            <h3 className="font-mono text-sm uppercase tracking-widest font-bold text-zinc-300">
              Academic Background
            </h3>
          </div>

          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 shadow-md"
            >
              <div className="flex justify-between items-baseline flex-wrap gap-2">
                <span className="text-xs font-mono text-[#d4af37] font-semibold">
                  {edu.duration}
                </span>
                <Badge variant={edu.status === "ongoing" ? "emerald" : "default"}>
                  {edu.status}
                </Badge>
              </div>
              <h4 className="text-sm font-bold text-white mt-3">
                {edu.degree}
              </h4>
              <p className="text-[11px] font-mono text-zinc-400 flex items-center gap-1 mt-1">
                <MapPin size={11} className="text-zinc-600" />
                {edu.institution}
              </p>
              <p className="text-xs text-zinc-500 mt-4 leading-relaxed font-sans font-medium">
                {edu.description}
              </p>
            </div>
          ))}
        </div>

        {/* Right Side: Future Learning Roadmap */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
          <div className="flex items-center gap-3 text-purple-400 mb-2">
            <Milestone className="w-5 h-5" />
            <h3 className="font-mono text-sm uppercase tracking-widest font-bold text-zinc-300">
              Future Learning Roadmap
            </h3>
          </div>

          <div className="relative border-l border-zinc-900 ml-3 pl-6 space-y-6">
            {/* Inner roadmap track line helper */}
            <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-purple-500/80 to-transparent" />

            {ROADMAP.map((step, idx) => (
              <div key={idx} className="relative group">
                {/* Dot Node */}
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full border border-purple-500 bg-zinc-950 flex items-center justify-center transition-transform group-hover:scale-125">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                </div>

                <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-5 shadow-sm hover:border-zinc-800/80 transition-colors">
                  <h4 className="text-xs font-mono font-bold tracking-widest text-zinc-200">
                    {step.title}
                  </h4>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed font-sans font-medium">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
}
