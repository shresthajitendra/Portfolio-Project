"use client";

import React, { useState } from "react";
import { SKILLS } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";

const CATEGORIES = ["All", "Frontend", "Languages", "Creative", "Tools", "AI & Tools"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = SKILLS.filter((skill) => {
    if (activeCategory === "All") return true;
    return skill.category === activeCategory;
  });

  return (
    <SectionWrapper id="skills">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="cyan" className="w-fit mb-3">
          02 // Competencies
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Skills & Technologies
        </h2>
        <div className="w-12 h-1 bg-cyan-500 mt-3 rounded-full" />
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-12">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border cursor-pointer ${
              activeCategory === cat
                ? "bg-cyan-500/10 border-cyan-500/60 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                : "border-slate-300 dark:border-zinc-800/40 bg-slate-200/50 dark:bg-zinc-950/20 text-slate-600 dark:text-zinc-500 hover:text-slate-800 dark:hover:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid containing floating holograms progress rings */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredSkills.map((skill, idx) => {
          // Dynamic accent class based on constant color tag
          const isGold = skill.color === "gold";
          const isCyan = skill.color === "cyan";
          const isPurple = skill.color === "purple";
          const isEmerald = skill.color === "emerald";

          const strokeColor = isGold
            ? "stroke-amber-400"
            : isCyan
            ? "stroke-cyan-400"
            : isPurple
            ? "stroke-purple-400"
            : "stroke-emerald-400";

          const glowColor = isGold
            ? "shadow-amber-500/20 group-hover:border-amber-400/50"
            : isCyan
            ? "shadow-cyan-500/20 group-hover:border-cyan-400/50"
            : isPurple
            ? "shadow-purple-500/20 group-hover:border-purple-400/50"
            : "shadow-emerald-500/20 group-hover:border-emerald-400/50";

          const circleProgressOffset = 180 - (180 * skill.level) / 100;

          return (
            <div
              key={skill.name}
              className={`group relative rounded-2xl border border-slate-300 dark:border-zinc-900 bg-slate-100 dark:bg-zinc-950/30 backdrop-blur-md p-6 flex flex-col items-center justify-center text-center transition-all duration-500 hover:-translate-y-2 shadow-lg ${glowColor} hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]`}
              style={{
                // Staggered animated floating bob delay using custom css variable
                animation: `float-slow 6s ease-in-out infinite`,
                animationDelay: `${idx * 0.4}s`
              }}
            >
              {/* Circular SVG Meter representation */}
              <div className="relative w-20 h-20 mb-4 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Track line */}
                  <circle
                    cx="40"
                    cy="40"
                    r="28"
                    className="stroke-slate-200 dark:stroke-zinc-900 fill-transparent"
                    strokeWidth="3.5"
                  />
                  {/* Glowing progress line */}
                  <circle
                    cx="40"
                    cy="40"
                    r="28"
                    className={`${strokeColor} fill-transparent transition-all duration-1000 ease-out`}
                    strokeWidth="3.5"
                    strokeDasharray="180"
                    strokeDashoffset={circleProgressOffset}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Micro center indicator */}
                <div className="absolute text-[10px] font-mono font-bold text-slate-500 dark:text-zinc-400 group-hover:text-slate-800 dark:group-hover:text-zinc-200">
                  {skill.level}%
                </div>
              </div>

              {/* Text metadata */}
              <h3 className="text-xs font-mono font-bold tracking-widest text-slate-700 dark:text-zinc-300 group-hover:text-slate-900 dark:group-hover:text-white uppercase transition-colors">
                {skill.name}
              </h3>
              <span className="text-[9px] font-mono text-slate-500 dark:text-zinc-600 mt-1 uppercase tracking-wider">
                {skill.category}
              </span>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
