"use client";

import React, { useState } from "react";
import { Mail, MapPin, FileText } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa";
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
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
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
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-semibold px-0.5">
                IDENTIFIER / NAME
              </label>
              <Input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-semibold px-0.5">
                COORDINATE / EMAIL
              </label>
              <Input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                disabled={status === "sending"}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-semibold px-0.5">
                TRANSMISSION MESSAGE
              </label>
              <Textarea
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
            <h3 className="font-mono text-sm uppercase tracking-widest font-bold text-zinc-300">
              Orbital Node Metadata
            </h3>
            
            <div className="flex flex-col gap-4 text-xs font-mono">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950/40 text-cyan-400">
                  <Mail size={15} />
                </div>
                <div>
                  <p className="text-zinc-600 text-[10px]">EMAIL TELEMETRY</p>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-zinc-300 hover:text-white transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950/40 text-purple-400">
                  <MapPin size={15} />
                </div>
                <div>
                  <p className="text-zinc-600 text-[10px]">ORBIT LOCATION</p>
                  <p className="text-zinc-300">{PERSONAL_INFO.location}, Kathmandu</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-10 lg:mt-0">
            <h3 className="font-mono text-xs uppercase tracking-widest font-bold text-zinc-500">
              Social Links Connectivity
            </h3>
            
            <div className="flex flex-wrap gap-2.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="GitHub"
              >
                <FaGithub size={16} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={16} />
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="Twitter/X"
              >
                <FaTwitter size={16} />
              </a>
              <a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="Instagram"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href={PERSONAL_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all cursor-pointer"
                aria-label="Facebook"
              >
                <FaFacebookF size={16} />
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
