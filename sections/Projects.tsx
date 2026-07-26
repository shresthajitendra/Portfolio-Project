"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ExternalLink, Code, Lock } from "lucide-react";
import { PROJECTS } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const TAGS = ["All", "Python", "Frontend", "Backend"];

export default function Projects() {
  const [activeTag, setActiveTag] = useState("All");

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeTag === "All") return true;
    return project.tech.some((t) => t.includes(activeTag) || activeTag.includes(t));
  });

  return (
    <SectionWrapper id="projects">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="purple" className="w-fit mb-3">
          03 // Deployments
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Featured Projects
        </h2>
        <div className="w-12 h-1 bg-purple-500 mt-3 rounded-full" />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-12">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-5 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border cursor-pointer ${
              activeTag === tag
                ? "bg-purple-500/10 border-purple-500/60 text-purple-200 shadow-[0_0_12px_rgba(138,43,226,0.15)]"
                : "border-slate-300 dark:border-zinc-800/40 bg-slate-200/50 dark:bg-zinc-950/20 text-slate-600 dark:text-zinc-500 hover:text-slate-800 dark:hover:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-700"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}

// Sub-component ProjectCard with high-end tilt triggers
interface ProjectCardProps {
  project: typeof PROJECTS[number];
}

function ProjectCard({ project }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateX = -(y - yc) / 25; // mild rotation to look subtle
    const rotateY = (x - xc) / 25;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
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
      className="relative flex flex-col rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md overflow-hidden transition-all duration-300 ease-out shadow-[0_10px_35px_rgba(0,0,0,0.5)] group h-full"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Visual Graphic Panel - Uses image if provided, otherwise fallback cybergrid */}
      <div className="w-full h-48 bg-slate-200 dark:bg-[#0a0a0c] relative flex items-center justify-center border-b border-slate-300 dark:border-zinc-900/50 overflow-hidden">
        {project.image ? (
          <Image 
            src={project.image} 
            alt={project.title} 
            fill 
            className="object-cover transition-transform duration-700 group-hover:scale-110" 
          />
        ) : (
          <>
            {/* Animated Cybergrid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0e_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0e_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)]" />
            <div className="absolute inset-0 bg-radial-[circle_at_center] from-purple-500/5 to-transparent pointer-events-none group-hover:from-cyan-500/10 transition-all duration-700" />
            
            {/* Futuristic wireframe graphic */}
            <div className="w-20 h-20 rounded-full border-2 border-dashed border-slate-400 dark:border-zinc-700 flex items-center justify-center group-hover:border-cyan-500/50 group-hover:rotate-180 transition-all duration-1000 shadow-[0_0_15px_rgba(0,0,0,0.1)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] relative">
              {/* Outer pulsing ring */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/0 group-hover:border-cyan-500/30 group-hover:scale-125 transition-all duration-1000" />
              
              <Code className="text-slate-500 dark:text-zinc-500 group-hover:text-cyan-500 w-8 h-8 transition-colors group-hover:scale-110" />
            </div>
            
            {/* Typing effect text below icon */}
            <div className="absolute bottom-6 font-mono text-[10px] text-cyan-600/70 dark:text-cyan-400/70 tracking-[0.2em] uppercase font-bold group-hover:animate-pulse">
              [ Coming Soon ]
            </div>
          </>
        )}
        
        {/* Ambient top glowing line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
      </div>

      {/* Card Content details */}
      <div className="p-6 md:p-8 flex flex-col flex-grow justify-between relative">
        <div>
          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <span key={t} className="text-[10px] font-mono text-slate-500 dark:text-zinc-500 uppercase tracking-widest">
                #{t}
              </span>
            ))}
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          
          <p className="text-xs text-slate-600 dark:text-zinc-500 mt-3.5 leading-relaxed font-sans font-medium">
            {project.description}
          </p>
        </div>

        {/* Action icons link */}
        <div className="flex gap-4 mt-8 pt-4 border-t border-slate-300 dark:border-zinc-900/50">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg> Source
            </a>
          ) : (
            <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400 dark:text-zinc-600 cursor-not-allowed">
              <Lock size={13} /> Source
            </span>
          )}

          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <ExternalLink size={13} /> Demo
            </a>
          ) : (
            <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400 dark:text-zinc-600 cursor-not-allowed">
              <Lock size={13} /> Demo
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
