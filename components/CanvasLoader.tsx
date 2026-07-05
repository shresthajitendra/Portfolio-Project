"use client";

import React, { useEffect, useState } from "react";
import { gsap } from "gsap";

interface CanvasLoaderProps {
  onComplete: () => void;
}

const LOG_MESSAGES = [
  { threshold: 0, text: "INIT SYSTEM SECURE BOOT v4.2.1..." },
  { threshold: 12, text: "CONNECTING TO NEPAL_KATHMANDU_ORBITAL_GATEWAY..." },
  { threshold: 28, text: "COMPILING WEBGL STARS FIELD GEOMETRIES..." },
  { threshold: 45, text: "SCALING SHADER NOISE AND NEBULA BLENDS..." },
  { threshold: 62, text: "SPAWNING NEURAL CORE PARTICLE AVATAR..." },
  { threshold: 78, text: "MAP CANVAS-TEXTURE LAPTOP CODE STREAM..." },
  { threshold: 90, text: "INITIALIZING FLOATING CHATBOT INTERCONNECT..." },
  { threshold: 100, text: "JITENDRA_SHRESTHA_PORTFOLIO ONLINE // SECURE" }
];

export default function CanvasLoader({ onComplete }: CanvasLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    // Update time only on client to prevent SSR/hydration mismatch
    setCurrentTime(new Date().toLocaleTimeString());
    const clock = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    // Animate counter progress from 0 to 100
    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        // Delayed complete transition to let the 100% status render
        setTimeout(() => {
          gsap.to("#loader-overlay", {
            yPercent: -100,
            duration: 1.0,
            ease: "power4.inOut",
            onComplete: onComplete,
          });
        }, 800);
      }
    });

    tl.to(obj, {
      val: 100,
      duration: 3.5,
      ease: "power2.out",
      onUpdate: () => {
        const currentVal = Math.floor(obj.val);
        setProgress(currentVal);

        // Append matching log messages when progress thresholds are crossed
        const matchingLogs = LOG_MESSAGES.filter(
          (m) => currentVal >= m.threshold
        ).map((m) => m.text);
        
        // Remove duplicates and maintain latest log order
        setLogs(matchingLogs);
      }
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      id="loader-overlay"
      className="fixed inset-0 w-full h-full bg-[#030303] z-[99999] flex flex-col justify-between p-8 md:p-16 select-none font-mono text-zinc-500 overflow-hidden"
    >
      {/* Top Telemetry Info */}
      <div className="flex justify-between items-start text-xs border-b border-zinc-900 pb-4">
        <div>
          <p className="text-zinc-300 font-semibold uppercase tracking-widest text-[#d4af37]">
            Antigravity OS
          </p>
          <p className="text-zinc-600 mt-1">LATITUDE: 27.7172° N // LONGITUDE: 85.3240° E</p>
        </div>
        <div className="text-right">
          <p className="text-[#00f0ff] animate-pulse">STATUS: INITIALIZING_SEQUENCE</p>
          <p className="text-zinc-600 mt-1">SYS_TIME: {currentTime}</p>
        </div>
      </div>

      {/* Middle Terminal Logs */}
      <div className="flex-1 my-8 overflow-hidden flex flex-col justify-end gap-1.5 max-h-[350px]">
        {logs.slice(-6).map((log, index) => (
          <div key={index} className="flex gap-3 text-xs leading-relaxed items-center">
            <span className="text-[#00f0ff] font-bold">[{index + 1}]</span>
            <span
              className={
                index === logs.slice(-6).length - 1
                  ? "text-zinc-200 animate-pulse font-medium"
                  : "text-zinc-500"
              }
            >
              {log}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Loading Progress Meter */}
      <div className="flex flex-col gap-4 border-t border-zinc-900 pt-6">
        <div className="flex justify-between items-end">
          <div className="text-xs">
            <span className="text-zinc-600 mr-2">PROGRESS:</span>
            <span className="text-zinc-300 font-bold tracking-widest">{progress}%</span>
          </div>
          <div className="text-xs text-zinc-600">
            LOAD_PORT_STATION // KATHMANDU
          </div>
        </div>

        {/* Outer progress track */}
        <div className="w-full h-[3px] bg-zinc-900 rounded-full relative overflow-hidden">
          {/* Inner animated filling bar */}
          <div
            className="h-full bg-gradient-to-r from-purple-600 via-cyan-500 to-amber-400 transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between text-[10px] text-zinc-600">
          <span>COSMIC SHADER BOOT</span>
          <span>© {new Date().getFullYear()} JITENDRA SHRESTHA. ALL RIGHTS SECURED.</span>
        </div>
      </div>
    </div>
  );
}
