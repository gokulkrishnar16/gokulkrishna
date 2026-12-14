"use client";

import { useEffect } from "react";
import { ArrowUpRight, CheckCircle2, Lock, Shield, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0F141C] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded border border-[#00FF9D]/40 bg-[#00FF9D]/10 px-2 py-0.5 text-[#00FF9D]">
                {project.caseNumber}
              </span>
              <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-slate-300">
                {project.status}
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[#38BDF8]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:border-slate-700 hover:text-white"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300">{project.summary}</p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center"
            >
              <div className="font-mono text-sm font-semibold text-white">
                {metric.value}
              </div>
              <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
            <Shield className="h-3.5 w-3.5 text-[#00FF9D]" />
            Core Capabilities
          </h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00FF9D]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-xl border border-slate-800 bg-[#0A0E14] p-4">
          <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            <Lock className="h-3.5 w-3.5" />
            Security &amp; Privacy Design Notes
          </h4>
          <ul className="mt-2.5 space-y-2">
            {project.securityNotes.map((note) => (
              <li key={note} className="text-xs leading-relaxed text-slate-400">
                - {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.links.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  link.variant === "primary"
                    ? "inline-flex items-center gap-1.5 rounded-xl bg-[#00FF9D] px-4 py-2.5 font-mono text-xs font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
                    : "inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-xs text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
                }
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
