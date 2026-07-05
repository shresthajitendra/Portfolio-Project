"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import CanvasLoader from "@/components/CanvasLoader";
import Navbar from "@/components/Navbar";
import MouseFollower from "@/components/MouseFollower";
import AIChatBot from "@/components/AIChatBot";
import SectionDotNav from "@/components/SectionDotNav";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Services from "@/sections/Services";
import CodingJourney from "@/sections/CodingJourney";
import Education from "@/sections/Education";
import Certificates from "@/sections/Certificates";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

// Dynamically import the heavy WebGL background to avoid SSR issues
const SpaceBackground = dynamic(() => import("@/components/SpaceBackground"), { ssr: false });

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative min-h-screen text-[var(--foreground)] bg-[var(--background)] overflow-x-hidden transition-colors duration-500 selection:bg-cyan-500/20 selection:text-cyan-200">

      {/* 1. Cinematic Boot Preloader */}
      <AnimatePresence>
        {isLoading && <CanvasLoader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* 2. Persistent Backdrop WebGL Space */}
      <SpaceBackground />

      {/* 3. Interactive Mouse Halo */}
      <MouseFollower />

      {/* 4. Glassmorphic Navigation */}
      {!isLoading && <Navbar />}

      {/* 5. Right-side section dot indicator */}
      {!isLoading && <SectionDotNav />}

      {/* 6. Page Content */}
      <div className="relative z-10">
        <Hero isLoading={isLoading} />

        <AnimatePresence>
          {!isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <About />
              <Skills />
              <Projects />
              <Services />
              <CodingJourney />
              <Education />
              <Certificates />
              <Contact />
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 7. Floating AI Chatbot */}
      {!isLoading && <AIChatBot />}
    </main>
  );
}
