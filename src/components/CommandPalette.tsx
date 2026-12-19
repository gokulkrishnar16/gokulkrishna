"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FolderGit2,
  Hash,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  kind: "section" | "external" | "project" | "copy" | "route";
  target?: string;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const items: CommandItem[] = useMemo(
    () => [
      { id: "nav-projects", group: "Navigate", label: "Featured Projects", hint: "#projects", kind: "section", target: "#projects" },
      { id: "nav-workbench", group: "Navigate", label: "Interactive Security Workbench", hint: "#workbench", kind: "section", target: "#workbench" },
      { id: "nav-certificates", group: "Navigate", label: "Verified Certificates", hint: "#certificates", kind: "section", target: "#certificates" },
      { id: "nav-contact", group: "Navigate", label: "Contact Channels", hint: "#contact", kind: "section", target: "#contact" },
      { id: "nav-resume", group: "Navigate", label: "ATS Resume & Printable View", hint: "/resume", kind: "route", target: "/resume" },
      { id: "dl-resume", group: "Quick Action", label: "Download ATS Resume (PDF)", hint: "PDF", kind: "external", target: "/Gokul_Krishna_R_Resume.pdf" },
      ...PROJECTS.filter((p) => p.tier === "flagship").map((project) => ({
        id: `proj-${project.id}`,
        group: "Inspect Project",
        label: project.title,
        hint: project.caseNumber,
        kind: "project" as const,
        target: project.id,
      })),
      { id: "ext-passforge", group: "Live Demos", label: "Launch PassForge Web App", hint: "GitHub Pages", kind: "external", target: "https://gokulkrishnar16.github.io/PassForge/" },
      { id: "ext-exposure", group: "Live Demos", label: "Launch Exposure Log Forensics", hint: "GitHub Pages", kind: "external", target: "https://gokulkrishnar16.github.io/exposure-log/" },
      { id: "ext-hash-rel", group: "Downloads", label: "Linux Hash Finder Releases", hint: "GitHub Releases", kind: "external", target: "https://github.com/gokulkrishnar16/linux-hash-finder/releases" },
      { id: "ext-github", group: "Profiles", label: "Open GitHub Profile", hint: "GitHub", kind: "external", target: PROFILE.github },
      { id: "ext-linkedin", group: "Profiles", label: "Open LinkedIn Profile", hint: "LinkedIn", kind: "external", target: PROFILE.linkedin },
      { id: "ext-tryhackme", group: "Profiles", label: "Open TryHackMe Profile", hint: "TryHackMe", kind: "external", target: PROFILE.tryhackme },
      { id: "ext-linktree", group: "Profiles", label: "Open Linktree", hint: "linktr.ee", kind: "external", target: PROFILE.linktree },
      { id: "act-email", group: "Quick Action", label: "Copy Email Address", hint: PROFILE.email, kind: "copy" },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const runItem = async (item: CommandItem) => {
    if (item.kind === "section" && item.target) {
      onClose();
      const el = document.querySelector(item.target);
      el?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (item.kind === "project" && item.target) {
      onClose();
      onSelectProject(item.target);
      return;
    }
    if (item.kind === "route" && item.target) {
      onClose();
      window.open(item.target, "_self");
      return;
    }
    if (item.kind === "external" && item.target) {
      window.open(item.target, "_blank", "noopener,noreferrer");
      onClose();
      return;
    }
    if (item.kind === "copy") {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          onClose();
        }, 700);
      } catch {
        window.open(`mailto:${PROFILE.email}`, "_self");
        onClose();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0F141C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-[#00FF9D]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, tool, section, or link..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-slate-500">
              No matching commands found for &quot;{query}&quot;
            </div>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => runItem(item)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-800/70"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-300">
                        {item.kind === "section" && <Hash className="h-3.5 w-3.5 text-[#38BDF8]" />}
                        {item.kind === "project" && <Terminal className="h-3.5 w-3.5 text-[#00FF9D]" />}
                        {item.kind === "external" && <FolderGit2 className="h-3.5 w-3.5 text-purple-400" />}
                        {item.kind === "copy" &&
                          (copied ? (
                            <Check className="h-3.5 w-3.5 text-[#00FF9D]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-[#00FF9D]" />
                          ))}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-100">{item.label}</p>
                        <p className="font-mono text-[11px] text-slate-500">{item.group}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                      <span>{copied && item.kind === "copy" ? "Copied" : item.hint}</span>
                      {item.kind === "external" && <ArrowUpRight className="h-3.5 w-3.5" />}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
