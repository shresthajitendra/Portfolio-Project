"use client";

import React, { useRef } from "react";
import { User, Eye, Target, Compass, Globe } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";

// Reusable micro 3D Tilt Card component for premium aesthetics
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = -(y - yc) / 15; // adjust sensitivity
    const rotateY = (x - xc) / 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 md:p-8 transition-all duration-300 ease-out shadow-[0_4px_30px_rgba(0,0,0,0.4)] ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div style={{ transform: "translateZ(30px)" }}>{children}</div>
    </div>
  );
}

export default function About() {
  return (
    <SectionWrapper id="about">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="gold" className="w-fit mb-3">
          01 // Telemetry
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          About Me
        </h2>
        <div className="w-12 h-1 bg-[#d4af37] mt-3 rounded-full" />
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Card 1: Storytelling (8 Columns on md) */}
        <div className="col-span-12 md:col-span-8 flex">
          <TiltCard className="w-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-cyan-400 mb-6">
                <div className="p-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
                  <User size={20} />
                </div>
                <h3 className="font-mono text-sm uppercase tracking-widest font-semibold text-slate-900 dark:text-zinc-100">
                  Who I Am
                </h3>
              </div>
              <p className="text-slate-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed font-sans font-medium">
                {PERSONAL_INFO.aboutSummary}
              </p>
            </div>
            <div className="flex gap-4 mt-8 flex-wrap">
              <Badge variant="cyan">Student</Badge>
              <Badge variant="purple">Web Developer</Badge>
              <Badge variant="gold">AI Enthusiast</Badge>
            </div>
          </TiltCard>
        </div>

        {/* Card 2: Core Vision (4 Columns on md) */}
        <div className="col-span-12 md:col-span-4 flex">
          <TiltCard className="w-full border-amber-500/10 hover:border-amber-500/30 transition-colors">
            <div className="flex items-center gap-3 text-[#d4af37] mb-6">
              <div className="p-2.5 rounded-xl border border-amber-500/20 bg-amber-500/5">
                <Eye size={20} />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-widest font-semibold text-slate-900 dark:text-zinc-100">
                My Vision
              </h3>
            </div>
            <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed font-sans font-medium">
              {PERSONAL_INFO.vision}
            </p>
          </TiltCard>
        </div>

        {/* Card 3: Passion (4 Columns on md) */}
        <div className="col-span-12 md:col-span-4 flex">
          <TiltCard className="w-full">
            <div className="flex items-center gap-3 text-purple-400 mb-6">
              <div className="p-2.5 rounded-xl border border-purple-500/20 bg-purple-500/5">
                <Compass size={20} />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-widest font-semibold text-slate-900 dark:text-zinc-100">
                My Passion
              </h3>
            </div>
            <p className="text-slate-600 dark:text-zinc-400 text-sm leading-relaxed font-sans font-medium">
              {PERSONAL_INFO.passion}
            </p>
          </TiltCard>
        </div>

        {/* Card 4: Future Goals (5 Columns on md) */}
        <div className="col-span-12 md:col-span-5 flex">
          <TiltCard className="w-full">
            <div className="flex items-center gap-3 text-emerald-400 mb-6">
              <div className="p-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                <Target size={20} />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-widest font-semibold text-slate-900 dark:text-zinc-100">
                Future Goals
              </h3>
            </div>
            <ul className="flex flex-col gap-3">
              {PERSONAL_INFO.goals.map((goal, idx) => (
                <li key={idx} className="flex gap-2.5 items-start text-xs font-sans text-slate-600 dark:text-zinc-400 font-medium leading-normal">
                  <span className="text-emerald-500 font-bold mt-0.5">•</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        </div>

        {/* Card 5: Location Details (3 Columns on md) */}
        <div className="col-span-12 md:col-span-3 flex">
          <TiltCard className="w-full flex flex-col justify-between">
            <div className="flex items-center gap-3 text-slate-500 dark:text-zinc-400 mb-6">
              <div className="p-2.5 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-950/40">
                <Globe size={20} />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-widest font-semibold text-slate-900 dark:text-zinc-100">
                Location
              </h3>
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900 dark:text-white font-mono">{PERSONAL_INFO.location}</p>
              <p className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 mt-1 uppercase">
                Kathmandu
              </p>
            </div>
            <div className="h-10 mt-6 rounded-lg bg-slate-200 dark:bg-[#0a0a0c] border border-slate-300 dark:border-zinc-900 flex items-center justify-center text-[10px] text-slate-600 dark:text-zinc-500 font-mono">
              Kathmandu Gateway
            </div>
          </TiltCard>
        </div>

      </div>
    </SectionWrapper>
  );
}
