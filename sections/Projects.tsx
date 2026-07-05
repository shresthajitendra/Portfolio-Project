"use client";

import React, { useRef, useState } from "react";
import { ExternalLink, Code } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const TAGS = ["All", "Next.js", "Three.js", "Python", "React Three Fiber"];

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
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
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
                : "border-zinc-800/40 bg-zinc-950/20 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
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
      {/* Visual Placeholder Graphic Panel with custom glowing code canvas grids */}
      <div className="w-full h-48 bg-[#0a0a0c] relative flex items-center justify-center border-b border-zinc-900/50 overflow-hidden">
        {/* Animated Cybergrid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0e_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0e_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)]" />
        <div className="absolute inset-0 bg-radial-[circle_at_center] from-purple-500/5 to-transparent pointer-events-none group-hover:from-cyan-500/10 transition-all duration-700" />
        
        {/* Futuristic wireframe graphic */}
        <div className="w-16 h-16 rounded-full border border-dashed border-zinc-800 flex items-center justify-center group-hover:border-cyan-500/30 group-hover:rotate-180 transition-all duration-1000">
          <Code className="text-zinc-600 group-hover:text-cyan-400 w-6 h-6 transition-colors" />
        </div>

        {/* Ambient top glowing line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Card Content details */}
      <div className="p-6 md:p-8 flex flex-col flex-grow justify-between relative">
        <div>
          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((t) => (
              <span key={t} className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                #{t}
              </span>
            ))}
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          
          <p className="text-xs text-zinc-500 mt-3.5 leading-relaxed font-sans font-medium">
            {project.description}
          </p>
        </div>

        {/* Action icons link */}
        <div className="flex gap-4 mt-8 pt-4 border-t border-zinc-900/50">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors"
          >
            <FaGithub size={13} /> Source
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-white transition-colors"
          >
            <ExternalLink size={13} /> Demo
          </a>
        </div>
      </div>
    </div>
  );
}
