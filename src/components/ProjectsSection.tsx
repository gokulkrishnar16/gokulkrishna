"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Eye } from "lucide-react";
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

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-20 sm:pb-10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00FF9D]">
            What I&apos;ve Built
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured Projects
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-slate-300">
          Small, practical security tools that run locally on your machine with no accounts, no tracking, and no server uploads.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3" style={{ perspective: 1200 }}>
        {flagship.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 26, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <Tilt3DCard
              maxTilt={7}
              glowColor={GLOW_MAP[project.accent]}
              className="rounded-2xl"
            >
              <article
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#0F141C]/90 p-6 transition duration-300 ${ACCENT_MAP[project.accent]}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#00FF9D] via-[#38BDF8] to-purple-400 transition-transform duration-500 group-hover:scale-x-100"
                />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slate-400">
                      {project.caseNumber}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${BADGE_MAP[project.accent]}`}
                    >
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white transition group-hover:text-[#00FF9D]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#38BDF8]">{project.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200">
                    {project.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-slate-800/90 bg-[#090A0F]/80 px-2 py-2.5 text-center transition duration-200 group-hover:border-slate-700"
                      >
                        <div className="text-sm font-bold text-white">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-slate-400">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-0.5 text-xs font-medium text-slate-300 transition group-hover:border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onSelectProject(project.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:border-[#00FF9D]/60 hover:text-[#00FF9D]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Inspect</span>
                  </motion.button>

                  {project.links.map((link) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className={
                        link.variant === "primary"
                          ? "inline-flex items-center gap-1 rounded-lg bg-[#00FF9D] px-3.5 py-2 text-xs font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
                          : "inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
                      }
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </motion.a>
                  ))}
                </div>
              </article>
            </Tilt3DCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
