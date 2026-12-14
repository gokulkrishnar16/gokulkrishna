"use client";

import { Award, Briefcase, CheckCircle2, GraduationCap, ShieldCheck } from "lucide-react";
import { CERTIFICATIONS_AND_HIGHLIGHTS, TIMELINE } from "@/data/portfolio";

export function TimelineSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            {"// Activity Log"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience &amp; Education
          </h2>

          <div className="mt-8 space-y-6 border-l border-slate-800 pl-6">
            {TIMELINE.map((entry) => (
              <div key={`${entry.title}-${entry.period}`} className="relative">
                <span className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#00FF9D]/60 bg-[#090A0F]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D]" />
                </span>

                <div className="rounded-2xl border border-slate-800/90 bg-[#0F141C]/90 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#00FF9D]">
                      {entry.period}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-400">
                      {entry.type === "internship" && (
                        <Briefcase className="h-3 w-3 text-[#38BDF8]" />
                      )}
                      {entry.type === "training" && (
                        <ShieldCheck className="h-3 w-3 text-[#00FF9D]" />
                      )}
                      {entry.type === "education" && (
                        <GraduationCap className="h-3 w-3 text-purple-400" />
                      )}
                      {entry.type}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-slate-400">{entry.org}</p>

                  <ul className="mt-3 space-y-2">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        - {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00FF9D]">
            {"// Verified Milestones"}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Training &amp; Highlights
          </h2>

          <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#0F141C]/90 p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              <Award className="h-4 w-4" />
              <span>Certifications &amp; Events</span>
            </div>
            <ul className="space-y-4">
              {CERTIFICATIONS_AND_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-slate-800/70 pb-3.5 text-sm text-slate-300 last:border-b-0 last:pb-0"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00FF9D]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0F141C] to-[#0A0E14] p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
              {"// Core Focus Areas"}
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs text-slate-300">
              <li className="rounded-lg border border-slate-800/80 bg-[#090A0F]/80 px-3 py-2">
                <span className="text-[#00FF9D]">[01]</span> Defensive Security, Log Analysis &amp; Incident Triage
              </li>
              <li className="rounded-lg border border-slate-800/80 bg-[#090A0F]/80 px-3 py-2">
                <span className="text-[#38BDF8]">[02]</span> Linux File Integrity &amp; Metadata Forensics
              </li>
              <li className="rounded-lg border border-slate-800/80 bg-[#090A0F]/80 px-3 py-2">
                <span className="text-purple-400">[03]</span> Vulnerability Assessment, Recon &amp; Secure Coding
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
