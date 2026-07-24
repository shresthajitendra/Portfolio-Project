"use client";

import React, { useState } from "react";
import { Mail, MapPin, FileText } from "lucide-react";
import { PERSONAL_INFO } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        
        // Reset status to idle after alert
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error("Transmission error details:", errorData);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (err) {
      console.error("Failed to connect to gateway:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <SectionWrapper id="contact">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="cyan" className="w-fit mb-3">
          08 // Establishing Link
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Establish Contact
        </h2>
        <div className="w-12 h-1 bg-cyan-500 mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Contact Form */}
        <div className="col-span-12 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-8 flex flex-col gap-5 shadow-[0_15px_35px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name-input" className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-semibold px-0.5">
                IDENTIFIER / NAME
              </label>
              <Input
                id="name-input"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email-input" className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-semibold px-0.5">
                COORDINATE / EMAIL
              </label>
              <Input
                id="email-input"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message-input" className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-zinc-400 font-semibold px-0.5">
                TRANSMISSION MESSAGE
              </label>
              <Textarea
                id="message-input"
                placeholder="Compose message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                disabled={status === "sending"}
              />
            </div>

            {/* Status alerts */}
            {status === "success" && (
              <div className="text-xs text-emerald-400 font-mono bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-lg animate-pulse">
                SYS_SUCCESS: Transmission uploaded to Kathmandu gateway coordinates.
              </div>
            )}

            {status === "error" && (
              <div className="text-xs text-rose-400 font-mono bg-rose-500/10 border border-rose-500/20 px-4 py-3 rounded-lg">
                SYS_ERROR: Transmission failed. Check your network or credentials setup.
              </div>
            )}

            <Button
              type="submit"
              variant="cyan"
              size="md"
              disabled={status === "sending"}
              className="mt-2 w-full sm:w-fit font-semibold"
            >
              {status === "sending" ? "TRANSMITTING..." : "SEND TRANSMISSION"}
            </Button>
          </form>
        </div>

        {/* Right Side: Coordinates / Social links */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between py-2">
          
          <div className="flex flex-col gap-6">
            <h3 className="font-mono text-sm uppercase tracking-widest font-bold text-slate-900 dark:text-zinc-300">
              Orbital Node Metadata
            </h3>
            
            <div className="flex flex-col gap-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-cyan-600 dark:text-cyan-400">
                  <Mail size={15} />
                </div>
                <div>
                  <p className="text-slate-500 dark:text-zinc-400 text-[10px]">EMAIL TELEMETRY</p>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-purple-600 dark:text-purple-400">
                  <MapPin size={15} />
                </div>
                <div>
                  <p className="text-slate-500 dark:text-zinc-400 text-[10px]">ORBIT LOCATION</p>
                  <p className="text-slate-700 dark:text-zinc-300">{PERSONAL_INFO.location}, Kathmandu</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-10 lg:mt-0">
            <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-slate-600 dark:text-zinc-500">
              Social Links Connectivity
            </h3>
            
            <div className="flex flex-wrap gap-2.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="GitHub"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="Twitter/X"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a
                href={PERSONAL_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-slate-300 dark:border-zinc-800 bg-slate-200/50 dark:bg-zinc-950/40 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="WhatsApp"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              </a>
            </div>

            <Button
              variant="gold"
              size="sm"
              onClick={() => window.open(PERSONAL_INFO.resumeUrl, "_blank")}
              className="flex items-center gap-2 mt-4 w-fit"
            >
              <FileText size={13} />
              Download Resume
            </Button>
          </div>

        </div>

      </div>
    </SectionWrapper>
  );
}
