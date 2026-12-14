"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  MapPin,
  Terminal as TerminalIcon,
} from "lucide-react";
import { Ambient3DField } from "@/components/Ambient3DField";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { PROFILE } from "@/data/portfolio";

type TerminalCommandKey = "whoami" | "focus" | "projects" | "stack" | "help";

interface TerminalOutput {
  command: string;
  lines: { text: string; tone?: "emerald" | "cyan" | "muted" | "default" }[];
}

const PRESET_OUTPUTS: Record<TerminalCommandKey, TerminalOutput> = {
  whoami: {
    command: "whoami && cat focus.txt",
    lines: [
      { text: PROFILE.name, tone: "emerald" },
      { text: "Role: Entry-Level SOC Analyst & Security Tool Builder", tone: "default" },
      { text: "[1] Defensive Security, Log Analysis & Incident Triage", tone: "cyan" },
      { text: "[2] Linux File Integrity & Metadata Forensics Utilities", tone: "cyan" },
      { text: "[3] Vulnerability Assessment, Recon & Secure Coding", tone: "cyan" },
    ],
  },
  focus: {
    command: "cat focus.txt",
    lines: [
      { text: "[1] Defensive Security, Log Analysis & Incident Triage", tone: "emerald" },
      { text: "[2] Linux File Integrity & Metadata Forensics Utilities", tone: "cyan" },
      { text: "[3] Vulnerability Assessment, Recon & Secure Coding", tone: "default" },
    ],
  },
  projects: {
    command: "ls -la ~/security-tools/",
    lines: [
      { text: "drwxr-xr-x  linux-hash-finder  [Python/PySide6 · 12 algos · 4 tools]", tone: "emerald" },
      { text: "drwxr-xr-x  PassForge          [Web Crypto API · SHA-256 vault]", tone: "cyan" },
      { text: "drwxr-xr-x  exposure-log       [EXIF.js · Zero-upload GPS forensics]", tone: "default" },
      { text: "drwxr-xr-x  wazuh-siem-lab     [Wazuh SIEM · Linux VM log triage]", tone: "muted" },
    ],
  },
  stack: {
    command: "nmap --version && tools --list",
    lines: [
      { text: "Security: Wazuh, Nmap, Burp Suite, Wireshark, Metasploit, Hydra, John, Bandit", tone: "emerald" },
      { text: "Systems:  Kali Linux, Ubuntu, Linux/WSL2, Windows", tone: "cyan" },
      { text: "Code:     Python 3.10+, PySide6, JavaScript ES6, Web Crypto API", tone: "default" },
    ],
  },
  help: {
    command: "help",
    lines: [
      { text: "Available quick commands:", tone: "muted" },
      { text: "  whoami    -> Identity & core security focus", tone: "emerald" },
      { text: "  projects  -> Offline-first tools & SOC labs", tone: "cyan" },
      { text: "  stack     -> Defensive, recon & OS stack", tone: "default" },
      { text: "Tip: Press Ctrl+K anywhere to open the command palette.", tone: "muted" },
    ],
  },
};

export function Hero() {
  const [activeCmd, setActiveCmd] = useState<TerminalCommandKey>("whoami");
  const [copied, setCopied] = useState(false);

  const output = PRESET_OUTPUTS[activeCmd];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(`mailto:${PROFILE.email}`, "_self");
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <Ambient3DField />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,255,157,0.12),rgba(56,189,248,0.06)_45%,transparent_75%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/75 px-3.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#00FF9D]" />
            <span>{PROFILE.location}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            {PROFILE.name}
            <span className="mt-2 block bg-gradient-to-r from-[#00FF9D] via-[#38BDF8] to-slate-200 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
              {PROFILE.role}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.bio}
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
            {PROFILE.psychologyNote}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00FF9D] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#06120D] shadow-[0_0_24px_rgba(0,255,157,0.22)] transition hover:bg-[#34FFB2]"
            >
              Explore Security Tools
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#00FF9D]" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#38BDF8]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-[#38BDF8]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <Tilt3DCard maxTilt={6} glowColor="rgba(56, 189, 248, 0.16)" className="rounded-2xl">
            <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F16] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#121821] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                  <TerminalIcon className="h-3.5 w-3.5 text-[#00FF9D]" />
                  <span>Gokul Krishna R</span>
                </div>
                <span className="font-mono text-[10px] text-slate-500">zsh</span>
              </div>

            <div className="min-h-[230px] p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-[#00FF9D]">$</span>
                <span>{output.command}</span>
              </div>

              <div className="mt-3 space-y-1.5">
                {output.lines.map((line, index) => {
                  const toneClass =
                    line.tone === "emerald"
                      ? "text-[#00FF9D] font-medium"
                      : line.tone === "cyan"
                        ? "text-[#38BDF8]"
                        : line.tone === "muted"
                          ? "text-slate-500"
                          : "text-slate-300";
                  return (
                    <div key={`${activeCmd}-${index}`} className={toneClass}>
                      {line.text}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-slate-400">
                <span className="text-[#00FF9D]">$</span>
                <span className="inline-block h-4 w-2 animate-pulse bg-[#00FF9D]" />
              </div>
            </div>

            <div className="border-t border-slate-800/80 bg-[#0A0E14] px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  Run:
                </span>
                {(["whoami", "projects", "stack", "help"] as TerminalCommandKey[]).map(
                  (cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => setActiveCmd(cmd)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                        activeCmd === cmd
                          ? "border-[#00FF9D]/60 bg-[#00FF9D]/10 text-[#00FF9D]"
                          : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      }`}
                    >
                      {cmd}
                    </button>
                  )
                )}
              </div>
            </div>
            </div>
          </Tilt3DCard>
        </motion.div>
      </div>
    </section>
  );
}
