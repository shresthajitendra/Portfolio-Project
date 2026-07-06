"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Code, FileText, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";
import { Button } from "@/components/ui/Button";
import ThreeCanvas from "@/components/ThreeCanvas";

interface HeroProps {
  isLoading: boolean;
}

export default function Hero({ isLoading }: HeroProps) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [taglineText, setTaglineText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Custom high-performance typing hook logic for the introduction subtitle
  useEffect(() => {
    if (isLoading) return;
    const currentTagline = PERSONAL_INFO.taglines[taglineIndex];
    let timer: NodeJS.Timeout;

    const tick = () => {
      if (!isDeleting) {
        // Typing characters
        setTaglineText(currentTagline.substring(0, taglineText.length + 1));
        
        // Pause when full word is typed
        if (taglineText === currentTagline) {
          timer = setTimeout(() => setIsDeleting(true), 1800);
          return;
        }
      } else {
        // Deleting characters
        setTaglineText(currentTagline.substring(0, taglineText.length - 1));
        
        // Switch to next tagline when word is deleted
        if (taglineText === "") {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % PERSONAL_INFO.taglines.length);
          return;
        }
      }

      const speed = isDeleting ? 30 : 65;
      timer = setTimeout(tick, speed);
    };

    timer = setTimeout(tick, 100);
    return () => clearTimeout(timer);
  }, [taglineText, isDeleting, taglineIndex, isLoading]);

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-black"
    >
      {/* Subtle ambient light rays overlay in background */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Text and Intro Actions */}
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-center text-left">
          
          {/* Top greeting badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-950/40 w-fit mb-6 shadow-inner animate-pulse">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
              System Active // Kathmandu, NP
            </span>
          </div>

          {/* Core Greeting Header */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans leading-[1.1]">
            Hello, <br className="hidden md:inline" />
            I'm <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-400 bg-clip-text text-transparent">{PERSONAL_INFO.name}</span>
          </h1>

          {/* Typing Telemetry Subtitle */}
          <h2 className="text-xl md:text-2xl font-mono text-zinc-400 mt-4 min-h-[36px] flex items-center">
            <span className="text-zinc-600 font-bold mr-1">&gt;</span>
            <span className="text-white font-semibold">{taglineText}</span>
            <span className="w-1.5 h-5 bg-[#00f0ff] ml-1.5 animate-blink" />
          </h2>

          <p className="text-sm md:text-base text-zinc-500 max-w-lg mt-6 leading-relaxed font-sans font-medium">
            Bridging complex machine learning pipelines with high-speed creative graphics. Engineering software that runs in parallel orbits.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4 mt-10">
            <Button
              variant="cyan"
              size="md"
              onClick={() => scrollToSection("#projects")}
              className="flex items-center gap-2"
            >
              View Projects
              <ArrowUpRight size={14} />
            </Button>
            
            <Button
              variant="gold"
              size="md"
              onClick={() => scrollToSection("#contact")}
              className="flex items-center gap-2"
            >
              Contact Me
              <Send size={14} />
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={() => window.open(PERSONAL_INFO.resumeUrl, "_blank")}
              className="flex items-center gap-2"
            >
              <FileText size={14} />
              Resume
            </Button>
          </div>

          {/* Animated Stat Counters */}
          <div className="flex gap-8 mt-10 pt-8 border-t border-zinc-900/60">
            {[
              { value: "5+", label: "Years Coding" },
              { value: "12+", label: "Projects Built" },
              { value: "15+", label: "Technologies" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: WebGL R3F Canvas Model */}
        <div className="col-span-12 lg:col-span-6 w-full flex flex-col items-center justify-center overflow-visible relative">
          {/* Inner circle glowing frame */}
          <div className="absolute w-[320px] md:w-[480px] h-[320px] md:h-[480px] rounded-full bg-gradient-to-r from-cyan-500/5 to-purple-500/5 blur-[40px] pointer-events-none -z-10" />
          
          <ThreeCanvas isLoading={isLoading} />
          <div className="absolute top-[40%] left-1/2 -translate-x-1/2 z-20">
            <img src="/jiten.png" alt="Jitendra Shrestha" className="w-[200px] h-[200px] rounded-full object-cover shadow-2xl border-2 border-cyan-500/30" />
          </div>
        </div>

      </div>

      {/* Downward Scroll Indicator */}
      <div
        onClick={() => scrollToSection("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 group z-20"
      >
        <span className="text-[10px] font-mono tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors uppercase">
          Orbit Scroll
        </span>
        <div className="w-5 h-8 rounded-full border border-zinc-800 flex justify-center p-1">
          <div className="w-1 h-2 bg-cyan-400 rounded-full animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
}
