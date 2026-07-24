"use client";

import React from "react";
import { Code, Brain, Layers, Cpu } from "lucide-react";
import { SERVICES } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";

// Helper function to resolve icon strings to components dynamically
const getServiceIcon = (iconStr: string) => {
  switch (iconStr) {
    case "code":
      return <Code className="w-5 h-5 text-cyan-400" />;
    case "brain":
      return <Brain className="w-5 h-5 text-purple-400" />;
    case "layers":
      return <Layers className="w-5 h-5 text-[#d4af37]" />;
    case "cpu":
      return <Cpu className="w-5 h-5 text-emerald-400" />;
    default:
      return <Code className="w-5 h-5 text-slate-500 dark:text-zinc-400" />;
  }
};

export default function Services() {
  return (
    <SectionWrapper id="services">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="emerald" className="w-fit mb-3">
          04 // Capabilities
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Solutions & Services
        </h2>
        <div className="w-12 h-1 bg-emerald-500 mt-3 rounded-full" />
      </div>

      {/* Bento Bento-Grid Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((svc) => (
          <div
            key={svc.id}
            className="group relative rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-8 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-[0_4px_30px_rgba(0,0,0,0.3)] hover:border-slate-400 dark:hover:border-zinc-700/60"
          >
            {/* Top icon and halo background */}
            <div className="w-10 h-10 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/50 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              {getServiceIcon(svc.icon)}
            </div>

            {/* Title details */}
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
              {svc.title}
            </h3>

            {/* Description details */}
            <p className="text-xs text-slate-600 dark:text-zinc-500 mt-4 leading-relaxed font-sans font-medium">
              {svc.description}
            </p>

            {/* Subtle background glow element */}
            <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-r from-transparent to-slate-300/30 dark:to-zinc-900/10 group-hover:to-slate-400/30 dark:group-hover:to-zinc-800/10 blur-xl pointer-events-none transition-all duration-500" />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
