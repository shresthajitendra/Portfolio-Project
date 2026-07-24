"use client";

import React from "react";
import { Award, Calendar, ShieldCheck } from "lucide-react";
import { CERTIFICATES } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";

export default function Certificates() {
  return (
    <SectionWrapper id="certificates">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="gold" className="w-fit mb-3">
          07 // Credentials
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Certifications
        </h2>
        <div className="w-12 h-1 bg-[#d4af37] mt-3 rounded-full" />
      </div>

      {/* Grid of Certificates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATES.map((cert) => (
          <div
            key={cert.id}
            className="group relative rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 flex flex-col justify-between overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-300 hover:border-zinc-800/80"
          >
            {/* Visual credential header display */}
            <div className="w-full h-32 bg-[#08080a] border border-zinc-900 rounded-xl relative flex items-center justify-center overflow-hidden mb-6">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0e_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0e_1px,transparent_1px)] bg-[size:12px_12px] opacity-45" />
              <div className="absolute inset-0 bg-radial-[circle_at_center] from-[#d4af37]/5 to-transparent pointer-events-none group-hover:from-[#d4af37]/10 transition-all duration-500" />
              
              <div className="w-12 h-12 rounded-full border border-dashed border-zinc-800/60 flex items-center justify-center group-hover:border-amber-500/20 group-hover:rotate-45 transition-all duration-700">
                <Award className="text-zinc-600 group-hover:text-amber-400 w-5 h-5 transition-colors" />
              </div>
            </div>

            {/* Title details */}
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-white transition-colors">
                {cert.title}
              </h3>
              
              <p className="text-[11px] font-mono text-zinc-500 flex items-center gap-1 mt-2 tracking-wide font-medium">
                <ShieldCheck size={11} className="text-amber-500/80" />
                {cert.issuer}
              </p>
            </div>

            {/* Date details */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 mt-6 pt-4 border-t border-zinc-900/50">
              <Calendar size={10} />
              <span>ISSUED: {cert.date}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
