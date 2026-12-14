"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "projects", label: "PROJECTS" },
  { id: "labs", label: "LABS" },
  { id: "workbench", label: "WORKBENCH" },
  { id: "skills", label: "SKILLS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "contact", label: "CONTACT" },
];

export function ScrollTelemetryBar() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("OVERVIEW");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      setProgress(pct);

      let current = "OVERVIEW";
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) {
            current = section.label;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-slate-900/60"
    >
      <div
        className="h-full bg-gradient-to-r from-[#00FF9D] via-[#38BDF8] to-purple-400 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
      <div className="hidden xl:flex fixed right-4 bottom-4 items-center gap-2 rounded-full border border-slate-800/90 bg-[#0B0F17]/90 px-3 py-1 font-mono text-[10px] text-slate-400 shadow-lg backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00FF9D]" />
        <span>{activeSection}</span>
        <span className="text-slate-600">|</span>
        <span className="text-[#38BDF8]">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
