"use client";

import React, { useState, useEffect } from "react";
import { Award, Calendar, ShieldCheck, ExternalLink, X, ZoomIn, FileText } from "lucide-react";
import { CERTIFICATES } from "@/constants";
import SectionWrapper from "@/components/SectionWrapper";
import { Badge } from "@/components/ui/Badge";

export default function Certificates() {
  const [activeCert, setActiveCert] = useState<null | (typeof CERTIFICATES)[0]>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isPDF = (file: string) => file?.toLowerCase().endsWith(".pdf");
  const isImage = (file: string) =>
    file?.toLowerCase().endsWith(".jpg") ||
    file?.toLowerCase().endsWith(".jpeg") ||
    file?.toLowerCase().endsWith(".png");

  return (
    <SectionWrapper id="certificates">
      {/* Section Header */}
      <div className="flex flex-col mb-16">
        <Badge variant="gold" className="w-fit mb-3">
          07 // Credentials
        </Badge>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Certifications
        </h2>
        <div className="w-12 h-1 bg-[#d4af37] mt-3 rounded-full" />
      </div>

      {/* Grid of Certificates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATES.map((cert) => (
          <div
            key={cert.id}
            className="group relative rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md p-6 flex flex-col justify-between overflow-hidden shadow-lg hover:-translate-y-1 transition-all duration-300 hover:border-amber-500/30 dark:hover:border-amber-500/20"
          >
            {/* ── Thumbnail / Placeholder Preview ── */}
            <div
              className="w-full h-36 rounded-xl relative flex items-center justify-center overflow-hidden mb-6 cursor-pointer border border-slate-200 dark:border-zinc-900"
              onClick={() => setActiveCert(cert)}
            >
              {/* Base bg */}
              <div className="absolute inset-0 bg-slate-100 dark:bg-[#08080a]" />
              {/* Grid overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(12,12,14,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(12,12,14,0.15)_1px,transparent_1px)] bg-[size:12px_12px]" />
              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1),transparent_70%)]" />

              {/* Content — only show after client mount to avoid hydration mismatch */}
              {mounted && isImage(cert.file) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={cert.file}
                  alt={cert.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                />
              ) : mounted && isPDF(cert.file) ? (
                <div className="relative flex flex-col items-center gap-2">
                  <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:border-amber-500/50 group-hover:bg-amber-500/20 transition-all duration-500">
                    <FileText className="w-7 h-7 text-amber-500/60 group-hover:text-amber-400 transition-colors" />
                  </div>
                  <span className="text-[9px] font-mono tracking-widest uppercase text-slate-400 dark:text-zinc-600 group-hover:text-amber-500/70 transition-colors">
                    PDF Document
                  </span>
                </div>
              ) : (
                /* Shown on server + before mount */
                <div className="w-12 h-12 rounded-full border border-dashed border-slate-300 dark:border-zinc-800 flex items-center justify-center">
                  <Award className="text-slate-400 dark:text-zinc-700 w-5 h-5" />
                </div>
              )}

              {/* Hover "Click to View" overlay */}
              {mounted && (
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 backdrop-blur-sm">
                    <ZoomIn size={12} className="text-amber-300" />
                    <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider">
                      Click to View
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Title & Issuer */}
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                {cert.title}
              </h3>
              <p className="text-[11px] font-mono text-slate-600 dark:text-zinc-500 flex items-center gap-1 mt-2 tracking-wide">
                <ShieldCheck size={11} className="text-amber-500/80 shrink-0" />
                {cert.issuer}
              </p>
            </div>

            {/* Date + View Button */}
            <div className="mt-6 pt-4 border-t border-slate-300 dark:border-zinc-900/50 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 dark:text-zinc-400">
                <Calendar size={10} />
                <span>ISSUED: {cert.date}</span>
              </div>

              <button
                onClick={() => setActiveCert(cert)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 hover:border-amber-500/60 hover:shadow-[0_0_12px_rgba(245,158,11,0.2)] transition-all duration-300 cursor-pointer"
              >
                <ZoomIn size={10} />
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Certificate Modal ── */}
      {mounted && activeCert && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          onClick={() => setActiveCert(null)}
        >
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

          <div
            className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#0a0a0c] border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/70 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 shrink-0">
              <div className="flex-1 min-w-0 mr-4">
                <h3 className="text-sm font-bold text-white truncate">{activeCert.title}</h3>
                <p className="text-[11px] font-mono text-zinc-500 mt-0.5 flex items-center gap-1">
                  <ShieldCheck size={10} className="text-amber-500/80 shrink-0" />
                  <span className="truncate">{activeCert.issuer} · {activeCert.date}</span>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-all duration-200"
                >
                  <ExternalLink size={10} />
                  Open
                </a>
                <button
                  onClick={() => setActiveCert(null)}
                  className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 transition-all cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Preview */}
            <div className="flex-1 overflow-auto bg-[#06060a] flex items-center justify-center min-h-[420px]">
              {isImage(activeCert.file) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeCert.file}
                  alt={activeCert.title}
                  className="max-w-full max-h-[75vh] object-contain p-4"
                />
              ) : isPDF(activeCert.file) ? (
                <iframe
                  src={activeCert.file}
                  className="w-full h-[75vh]"
                  title={activeCert.title}
                />
              ) : (
                <div className="flex flex-col items-center gap-4 text-zinc-600 p-12 text-center">
                  <Award size={48} className="text-zinc-800" />
                  <p className="text-xs font-mono tracking-wider uppercase">File not found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
