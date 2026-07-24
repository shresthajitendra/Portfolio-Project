"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import { ArrowUpRight, FileText, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import dynamic from "next/dynamic";

const ThreeCanvas = dynamic(() => import("@/components/ThreeCanvas"), { ssr: false });

interface HeroProps {
  isLoading: boolean;
}

export default function Hero({ isLoading }: HeroProps) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [taglineText, setTaglineText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useLayoutEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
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
      className="relative w-full min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-slate-50 dark:bg-black transition-colors duration-500"
    >
      {/* Subtle ambient light rays overlay in background */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 relative z-10">

        {/* ── MOBILE ONLY: Profile pic (left) + Animation (right) on top ── */}
        <div className="flex lg:hidden items-center justify-between gap-4 mb-8 mt-2">
          {/* Profile Picture - left */}
          <div className="relative shrink-0">
            <div className="w-[165px] h-[165px] rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-[20px] absolute inset-0 pointer-events-none" />
            <Image
              src="/jiten.png"
              alt="Jitendra Shrestha"
              width={165}
              height={165}
              priority
              className="w-[165px] h-[165px] rounded-full object-cover shadow-2xl border-2 border-cyan-500/30 relative z-10"
            />
          </div>
          {/* Decorative orb on mobile — zero JS cost, no three.js */}
          <div className="flex-1 relative flex items-center justify-center" style={{ height: "140px" }}>
            <div className="relative w-28 h-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-600/20 blur-xl" />
              <div className="absolute inset-2 rounded-full border border-cyan-500/20" />
              <div className="absolute inset-4 rounded-full border border-purple-500/15 animate-spin-slow" />
              <div className="w-4 h-4 rounded-full bg-cyan-400/60 blur-sm" />
            </div>
          </div>
        </div>

        {/* ── SHARED GRID: Text left, Animation+Photo right (laptop only) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Side: Text and Intro Actions */}
          <div className="col-span-12 lg:col-span-6 flex flex-col justify-center text-left">

            {/* Core Greeting Header */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans leading-[1.1]">
              Hello, <br className="hidden md:inline" />
              I'm <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-400 bg-clip-text text-transparent">{PERSONAL_INFO.name}</span>
            </h1>

            {/* Typing Telemetry Subtitle */}
            <h2 className="text-xl md:text-2xl font-mono text-slate-500 dark:text-zinc-400 mt-4 min-h-[36px] flex items-center">
              <span className="text-slate-500 dark:text-zinc-400 font-bold mr-1">&gt;</span>
              <span className="text-slate-900 dark:text-white font-semibold">{taglineText}</span>
              <span className="w-1.5 h-5 bg-[#00f0ff] ml-1.5 animate-blink" />
            </h2>

            <p className="text-sm md:text-base text-slate-600 dark:text-zinc-500 max-w-lg mt-6 leading-relaxed font-sans font-medium">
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
            <div className="flex gap-8 mt-10 pt-8 border-t border-slate-300 dark:border-zinc-900/60">
              {[
                { value: "1+", label: "Year Coding" },
                { value: "10+", label: "Projects Built" },
                { value: "15+", label: "Technologies" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-zinc-500 mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: WebGL R3F Canvas — desktop only */}
          <div className="hidden lg:flex col-span-12 lg:col-span-6 w-full flex-col items-center justify-center overflow-visible relative">
            {/* Inner circle glowing frame */}
            <div className="absolute w-[320px] md:w-[480px] h-[320px] md:h-[480px] rounded-full bg-gradient-to-r from-cyan-500/5 to-purple-500/5 blur-[40px] pointer-events-none -z-10" />
            {isDesktop && <ThreeCanvas isLoading={isLoading} />}
            <div className="absolute top-[40%] left-1/2 -translate-x-1/2 z-20">
              <Image src="/jiten.png" alt="Jitendra Shrestha" width={200} height={200} priority className="w-[200px] h-[200px] rounded-full object-cover shadow-2xl border-2 border-cyan-500/30" />
            </div>
          </div>

        </div>
      </div>

      {/* Downward Scroll Indicator */}
      <button
        onClick={() => scrollToSection("#about")}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 group z-20"
      >
        <span className="text-[10px] font-mono tracking-widest text-slate-500 dark:text-zinc-400 group-hover:text-slate-700 dark:group-hover:text-zinc-300 transition-colors uppercase">
          Orbit Scroll
        </span>
        <div className="w-5 h-8 rounded-full border border-slate-400 dark:border-zinc-800 flex justify-center p-1">
          <div className="w-1 h-2 bg-cyan-400 rounded-full animate-scroll-dot" />
        </div>
      </button>
    </section>
  );
}
