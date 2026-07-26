"use client";

import React from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import SectionDotNav from "@/components/SectionDotNav";
import Hero from "@/sections/Hero";

const MouseFollower = dynamic(() => import("@/components/MouseFollower"), { ssr: false });
const SpaceBackground = dynamic(() => import("@/components/SpaceBackground"), { ssr: false });

const About = dynamic(() => import("@/sections/About"));
const Skills = dynamic(() => import("@/sections/Skills"));
const Projects = dynamic(() => import("@/sections/Projects"));
const Services = dynamic(() => import("@/sections/Services"));
const CodingJourney = dynamic(() => import("@/sections/CodingJourney"));
const Education = dynamic(() => import("@/sections/Education"));
const Certificates = dynamic(() => import("@/sections/Certificates"));
const Contact = dynamic(() => import("@/sections/Contact"));
const Footer = dynamic(() => import("@/sections/Footer"));
const Chatbot = dynamic(() => import("@/components/Chatbot"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen text-[var(--foreground)] bg-[var(--background)] overflow-x-hidden selection:bg-cyan-500/20 selection:text-cyan-200">

      {/* Persistent Backdrop - CSS on mobile, WebGL on desktop */}
      <SpaceBackground />

      {/* Interactive Mouse Halo - desktop only (loaded lazily) */}
      <MouseFollower />

      {/* Glassmorphic Navigation */}
      <Navbar />

      {/* Right-side section dot indicator */}
      <SectionDotNav />

      {/* Page Content */}
      <div className="relative z-10">
        <Hero isLoading={false} />
        <About />
        <Skills />
        <Projects />
        <Services />
        <CodingJourney />
        <Education />
        <Certificates />
        <Contact />
        <Footer />
      </div>

      {/* Floating AI Chatbot */}
      <Chatbot />

    </main>
  );
}
