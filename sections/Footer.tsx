"use client";

import React from "react";
import Image from "next/image";
import { ArrowUp, Cpu } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-slate-300 dark:border-zinc-900 bg-slate-50/70 dark:bg-black/40 backdrop-blur-md py-12 px-6 md:px-12 select-none relative z-10 overflow-hidden">
      
      {/* Background radial accent flare */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-500/5 rounded-full blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand logo details */}
        <div className="flex items-center gap-2 group cursor-pointer" onClick={scrollToTop}>
          <div className="relative w-8 h-8 overflow-hidden rounded-full border border-zinc-800/50 flex items-center justify-center bg-black">
            <Image
              src="/logo.png"
              alt="Logo"
              width={100}
              height={100}
              className="object-cover w-full h-full scale-[1.2] group-hover:rotate-[360deg] transition-transform duration-700"
            />
          </div>
          <span className="font-mono text-xs font-bold tracking-[0.25em] text-slate-900 dark:text-white uppercase">
            Jitendra
            <span className="text-[#d4af37]">.</span>
          </span>
        </div>

        {/* Center Credits */}
        <p className="text-[10px] font-mono text-slate-500 dark:text-zinc-400 text-center md:text-left">
          © {new Date().getFullYear()} JITENDRA SHRESTHA. DESIGNED WITH IMMERSIVE KINETICS. ALL RIGHTS SECURED.
        </p>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-full border border-slate-300 dark:border-zinc-900 bg-slate-200/50 dark:bg-zinc-950/30 text-slate-500 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-800 transition-all cursor-pointer flex items-center justify-center group"
          aria-label="Back to top"
        >
          <ArrowUp size={13} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>

      </div>
    </footer>
  );
}
