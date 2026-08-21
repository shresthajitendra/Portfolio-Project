"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import { ArrowUpRight, FileText, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import dynamic from "next/dynamic";

interface HeroProps {
  isLoading: boolean;
}

export default function Hero({ isLoading }: HeroProps) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [taglineText, setTaglineText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [shouldRender3D, setShouldRender3D] = useState(false);
  const [ThreeCanvas, setThreeCanvas] = useState<React.ComponentType<any> | null>(null);

  useEffect(() => {
    if (shouldRender3D) {
      import("@/components/ThreeCanvas").then((mod) => {
        setThreeCanvas(() => mod.default);
      });
    }
  }, [shouldRender3D]);

  useEffect(() => {
    if (window.innerWidth < 1024) return;

    let loaded = false;
    const load3D = () => {
      if (loaded) return;
      loaded = true;
      setShouldRender3D(true);
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener("mousemove", load3D);
      window.removeEventListener("scroll", load3D);
      window.removeEventListener("touchstart", load3D);
    };

    window.addEventListener("mousemove", load3D, { passive: true });
    window.addEventListener("scroll", load3D, { passive: true });
    window.addEventListener("touchstart", load3D, { passive: true });

    // Fallback to load automatically after a safe 4.5 second idle timeout
    const fallback = setTimeout(load3D, 4500);

    return () => {
      cleanup();
      clearTimeout(fallback);
    };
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

        {/* ── MOBILE ONLY: Profile Pic with Holographic Aura ── */}
        <div className="flex lg:hidden items-center justify-center mb-8 mt-2">
          <div className="relative shrink-0">
            <div className="w-[160px] h-[160px] rounded-full bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-amber-500/30 blur-[25px] absolute inset-0 animate-pulse pointer-events-none" />
            <Image
              src="/jiten.png"
              alt="Jitendra Shrestha"
              width={160}
              height={160}
              priority
              sizes="(max-width: 1023px) 160px, 200px"
              className="w-[160px] h-[160px] rounded-full object-cover shadow-2xl border-2 border-cyan-500/40 relative z-10"
            />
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
                onClick={() => scrollToSection("#skills")}
                className="flex items-center gap-2"
              >
                Explore Skills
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
            {shouldRender3D && ThreeCanvas && <ThreeCanvas isLoading={isLoading} />}
            <div className="absolute top-[40%] left-1/2 -translate-x-1/2 z-20">
              <Image src="/jiten.png" alt="Jitendra Shrestha" width={200} height={200} priority sizes="200px" className="w-[200px] h-[200px] rounded-full object-cover shadow-2xl border-2 border-cyan-500/30" />
            </div>
          </div>

        </div>
      </div>

      {/* Downward Scroll Indicator (Desktop Only) */}
      <button
        onClick={() => scrollToSection("#about")}
        aria-label="Scroll to About section"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer flex-col items-center gap-2 group z-20"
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
