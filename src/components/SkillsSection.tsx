"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Monitor, Shield } from "lucide-react";
import { SKILLS, SkillItem } from "@/data/portfolio";

type FilterCategory = "all" | SkillItem["category"];

const TABS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All Capabilities" },
  { id: "tools", label: "Security Tools" },
  { id: "domains", label: "Core Domains" },
  { id: "os", label: "Operating Systems" },
  { id: "dev", label: "Code & Crypto" },
];

const ACCENT_DOT: Record<SkillItem["accent"], string> = {
  emerald: "bg-[#00FF9D]",
  cyan: "bg-[#38BDF8]",
  purple: "bg-purple-400",
  orange: "bg-orange-400",
};

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterCategory>("all");

  const visibleSkills =
    filter === "all" ? SKILLS : SKILLS.filter((item) => item.category === filter);

  return (
    <section
      id="skills"
      className="border-y border-slate-800/70 bg-[#0B0F17]/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00FF9D]">
              {"// Security & OS Stack"}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Capabilities
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  filter === tab.id
                    ? "border-[#00FF9D]/60 bg-[#00FF9D]/10 text-[#00FF9D]"
                    : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: 950 }}>
          {visibleSkills.map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={{ y: -4, rotateX: 4, rotateY: -4, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group rounded-xl border border-slate-800/90 bg-[#0F141C]/90 p-4 shadow-lg transition-colors hover:border-slate-600"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${ACCENT_DOT[skill.accent]}`}
                  />
                  <h3 className="font-display text-sm font-semibold text-white">
                    {skill.name}
                  </h3>
                </div>
                <span className="text-slate-500">
                  {skill.category === "tools" && <Shield className="h-3.5 w-3.5" />}
                  {skill.category === "domains" && <Cpu className="h-3.5 w-3.5" />}
                  {skill.category === "os" && <Monitor className="h-3.5 w-3.5" />}
                  {skill.category === "dev" && <Code2 className="h-3.5 w-3.5" />}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {skill.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
