"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Cpu } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { PERSONAL_INFO } from "@/constants";
import { useTheme } from "./ThemeProvider";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Button } from "./ui/Button";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const scrollProgress = useScrollProgress();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[9900] transition-all duration-500 border-b ${
        isScrolled
          ? "bg-[#030303]/60 dark:bg-[#030303]/75 border-zinc-900/50 backdrop-blur-md py-3.5"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Animated Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <Cpu className="w-5 h-5 text-cyan-400 group-hover:rotate-90 transition-transform duration-500" />
          <span className="font-mono text-sm font-black tracking-[0.25em] text-white uppercase relative">
            Jitendra
            <span className="text-[#d4af37]">.</span>
            {/* Hover bottom neon outline */}
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300" />
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white font-medium transition-colors relative py-1 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-[#d4af37] -translate-x-1/2 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Social Actions & Toggles */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white transition-colors cursor-pointer hover:bg-zinc-900"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {/* Socials */}
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
          >
            <FaGithub size={15} />
          </a>

          {/* Contact Button */}
          <Button
            variant="cyan"
            size="sm"
            onClick={() => {
              const target = document.querySelector("#contact");
              target?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Hire Me
          </Button>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-zinc-800 bg-zinc-950/20 text-zinc-400 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="p-2 rounded-full border border-zinc-800 bg-zinc-950/20 text-zinc-400 hover:text-white cursor-pointer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-zinc-950/95 border-b border-zinc-900 py-6 px-8 flex flex-col gap-5 shadow-2xl backdrop-blur-xl animate-fade-in-down">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white font-semibold transition-colors border-b border-zinc-900/50 pb-2"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-4 mt-2">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5"
            >
              <FaGithub size={14} /> GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5"
            >
              <FaLinkedinIn size={14} /> LinkedIn
            </a>
          </div>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2.5px] bg-zinc-900/40 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-purple-600 via-cyan-500 to-amber-400"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </nav>
  );
}
