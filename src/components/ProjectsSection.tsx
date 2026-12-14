"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Eye, ShieldAlert, Terminal } from "lucide-react";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

interface ProjectsSectionProps {
  onSelectProject: (projectId: string) => void;
}

const ACCENT_MAP: Record<ProjectItem["accent"], string> = {
  emerald: "border-[#00FF9D]/30 hover:border-[#00FF9D]/60",
  cyan: "border-[#38BDF8]/30 hover:border-[#38BDF8]/60",
  purple: "border-purple-500/30 hover:border-purple-400/60",
};

const BADGE_MAP: Record<ProjectItem["accent"], string> = {
  emerald: "border-[#00FF9D]/30 bg-[#00FF9D]/10 text-[#00FF9D]",
  cyan: "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]",
  purple: "border-purple-400/30 bg-purple-500/10 text-purple-300",
};

const GLOW_MAP: Record<ProjectItem["accent"], string> = {
  emerald: "rgba(0, 255, 157, 0.14)",
  cyan: "rgba(56, 189, 248, 0.15)",
  purple: "rgba(168, 85, 247, 0.15)",
};

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const flagship = PROJECTS.filter((p) => p.tier === "flagship");
  const labs = PROJECTS.filter((p) => p.tier === "lab");

  return (
    <>
      <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00FF9D]">
              {"// Flagship Security Utilities"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Offline-first forensics, hashing, and cryptography tools built for verifiable security with zero hidden telemetry.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {flagship.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <Tilt3DCard
                maxTilt={6}
                glowColor={GLOW_MAP[project.accent]}
                className="rounded-2xl"
              >
                <article
                  className={`group flex h-full flex-col justify-between rounded-2xl border bg-[#0F141C]/90 p-6 transition ${ACCENT_MAP[project.accent]}`}
                >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-500">
                    {project.caseNumber}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${BADGE_MAP[project.accent]}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white transition group-hover:text-[#00FF9D]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#38BDF8]">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-slate-800/90 bg-[#090A0F]/80 px-2 py-2 text-center"
                    >
                      <div className="font-mono text-xs font-semibold text-white">
                        {metric.value}
                      </div>
                      <div className="font-mono text-[10px] text-slate-500">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-900/70 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-[#00FF9D]/60 hover:text-[#00FF9D]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Inspect</span>
                </button>

                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      link.variant === "primary"
                        ? "inline-flex items-center gap-1 rounded-lg bg-[#00FF9D] px-3 py-1.5 font-mono text-xs font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
                        : "inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
                    }
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
                </article>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="labs" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              {"// SOC Operations & Audits"}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Security Labs &amp; Internship Case Files
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            Blue-team SIEM monitoring, SAST code remediation, and security awareness deliverables.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3" style={{ perspective: 1200 }}>
          {labs.map((lab, index) => (
            <motion.div
              key={lab.id}
              initial={{ opacity: 0, y: 18, rotateX: 6 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
            >
              <Tilt3DCard maxTilt={5} glowColor={GLOW_MAP[lab.accent]} className="rounded-2xl">
                <article
                  className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D1219]/90 p-5 transition hover:border-slate-600"
                >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    {lab.id === "wazuh-siem-lab" ? (
                      <Terminal className="h-3.5 w-3.5 text-[#00FF9D]" />
                    ) : (
                      <ShieldAlert className="h-3.5 w-3.5 text-[#38BDF8]" />
                    )}
                    {lab.caseNumber}
                  </span>
                  <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {lab.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {lab.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">{lab.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {lab.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/70 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(lab.id)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00FF9D] transition hover:underline"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Case breakdown</span>
                </button>

                {lab.links[0] && (
                  <a
                    href={lab.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 transition hover:text-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
                </article>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
