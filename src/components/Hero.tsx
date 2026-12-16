"use client";

import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  MapPin,
  Terminal as TerminalIcon,
} from "lucide-react";
import Link from "next/link";
import { Ambient3DField } from "@/components/Ambient3DField";
import { GitHubIcon, LinkedInIcon, TryHackMeIcon } from "@/components/Icons";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { PROFILE } from "@/data/portfolio";

interface TerminalLine {
  text: string;
  tone?: "emerald" | "cyan" | "muted" | "default";
}

interface TerminalEntry {
  id: number;
  command: string;
  lines: TerminalLine[];
}

const KNOWN_COMMANDS = [
  "whoami",
  "focus",
  "ls",
  "projects",
  "stack",
  "skills",
  "experience",
  "contact",
  "hash",
  "clear",
  "help",
];

async function computeSha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function resolveStaticCommand(raw: string): TerminalLine[] | null {
  const cmd = raw.trim().toLowerCase();
  if (cmd === "whoami" || cmd === "whoami && cat focus.txt") {
    return [
      { text: PROFILE.name, tone: "emerald" },
      { text: "Role: Entry-Level SOC Analyst & Security Tool Builder", tone: "default" },
      { text: "[1] Defensive Security, Log Analysis & Incident Triage", tone: "cyan" },
      { text: "[2] Linux File Integrity & Metadata Forensics Utilities", tone: "cyan" },
      { text: "[3] Vulnerability Assessment, Recon & Secure Coding", tone: "cyan" },
    ];
  }
  if (cmd === "focus" || cmd === "cat focus.txt") {
    return [
      { text: "[1] Defensive Security, Log Analysis & Incident Triage", tone: "emerald" },
      { text: "[2] Linux File Integrity & Metadata Forensics Utilities", tone: "cyan" },
      { text: "[3] Vulnerability Assessment, Recon & Secure Coding", tone: "default" },
    ];
  }
  if (cmd === "ls" || cmd === "projects" || cmd === "ls -la ~/security-tools/") {
    return [
      { text: "drwxr-xr-x  linux-hash-finder  [v1.2.0 · PySide6 · 12 algos · 4 tools]", tone: "emerald" },
      { text: "drwxr-xr-x  PassForge          [Web Crypto API · SHA-256 vault]", tone: "cyan" },
      { text: "drwxr-xr-x  exposure-log       [EXIF.js · Zero-upload GPS forensics]", tone: "default" },
      { text: "drwxr-xr-x  wazuh-siem-lab     [Wazuh SIEM · Linux VM log triage]", tone: "muted" },
    ];
  }
  if (cmd === "stack" || cmd === "skills") {
    return [
      { text: "Security: Wazuh, Nmap, Burp Suite, Wireshark, Metasploit, Hydra, John, Bandit", tone: "emerald" },
      { text: "Systems:  Kali Linux, Ubuntu, Linux/WSL2, Windows", tone: "cyan" },
      { text: "Code:     Python 3.10+, PySide6, JavaScript ES6, Web Crypto API", tone: "default" },
    ];
  }
  if (cmd === "experience") {
    return [
      { text: "May 2026 - Present   Remote Cybersecurity Intern @ Codec Technologies India", tone: "emerald" },
      { text: "Jun 2026 - Jul 2026  Cyber Security Intern @ CodeAlpha", tone: "cyan" },
      { text: "Jul 2025 - Apr 2026  Cyber Security Training @ Offenso Hackers Academy", tone: "default" },
      { text: "Aug 2019 - May 2022  B.Sc. Psychology @ M G University, Kottayam", tone: "muted" },
    ];
  }
  if (cmd === "contact") {
    return [
      { text: `Email:    ${PROFILE.email}`, tone: "emerald" },
      { text: `Location: ${PROFILE.location}`, tone: "cyan" },
      { text: "Channels: GitHub, LinkedIn, TryHackMe, Linktree (see bottom or Ctrl+K)", tone: "default" },
    ];
  }
  if (cmd === "help") {
    return [
      { text: "Interactive commands (Tab to autocomplete, Up/Down for history):", tone: "muted" },
      { text: "  whoami | focus | projects | stack | experience | contact", tone: "emerald" },
      { text: "  hash <text>   -> Compute live SHA-256 digest via Web Crypto", tone: "cyan" },
      { text: "  clear         -> Reset terminal output", tone: "default" },
    ];
  }
  return null;
}

export function Hero() {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: "whoami && cat focus.txt",
      lines: resolveStaticCommand("whoami") ?? [],
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami && cat focus.txt"]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [copied, setCopied] = useState(false);
  const nextIdRef = useRef(2);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  const appendEntry = (command: string, lines: TerminalLine[]) => {
    const id = nextIdRef.current++;
    setEntries((prev) => [...prev.slice(-4), { id, command, lines }]);
    setTimeout(() => {
      if (logContainerRef.current) {
        logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
      }
    }, 20);
  };

  const executeCommand = async (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIndex(-1);

    if (trimmed.toLowerCase() === "clear") {
      setEntries([]);
      return;
    }

    if (trimmed.toLowerCase().startsWith("hash ")) {
      const payload = trimmed.slice(5);
      if (!payload) {
        appendEntry(trimmed, [{ text: "Usage: hash <text>", tone: "muted" }]);
        return;
      }
      try {
        const digest = await computeSha256Hex(payload);
        appendEntry(trimmed, [
          { text: `SHA-256 ("${payload}"):`, tone: "cyan" },
          { text: digest, tone: "emerald" },
        ]);
      } catch {
        appendEntry(trimmed, [{ text: "Web Crypto unavailable in this context.", tone: "muted" }]);
      }
      return;
    }

    const staticLines = resolveStaticCommand(trimmed);
    if (staticLines) {
      appendEntry(trimmed, staticLines);
    } else {
      appendEntry(trimmed, [
        { text: `Command not found: ${trimmed}. Type "help" to list commands.`, tone: "muted" },
      ]);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cmd = inputValue;
    setInputValue("");
    void executeCommand(cmd);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = Math.min(history.length - 1, historyIndex + 1);
      if (history[nextIndex]) {
        setHistoryIndex(nextIndex);
        setInputValue(history[nextIndex]);
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue("");
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputValue(history[nextIndex]);
      }
    } else if (event.key === "Tab") {
      event.preventDefault();
      const lower = inputValue.trim().toLowerCase();
      if (!lower) return;
      const match = KNOWN_COMMANDS.find((c) => c.startsWith(lower));
      if (match) setInputValue(match === "hash" ? "hash " : match);
    }
  };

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
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/75 px-3.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#00FF9D]" />
            <span>{PROFILE.location}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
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
              href="#workbench"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00FF9D] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#06120D] shadow-[0_0_24px_rgba(0,255,157,0.22)] transition hover:bg-[#34FFB2]"
            >
              Try Security Workbench
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/85 px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-[#00FF9D]/60 hover:text-[#00FF9D]"
            >
              <FileText className="h-4 w-4 text-[#00FF9D]" />
              <span>Resume</span>
            </Link>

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
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 text-[#38BDF8] transition hover:border-slate-600 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TryHackMe profile"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2.5 font-mono text-xs text-rose-400 transition hover:border-rose-500/50 hover:text-rose-300"
            >
              <TryHackMeIcon className="h-4 w-4" />
              <span>TryHackMe</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lg:col-span-6"
        >
          <Tilt3DCard maxTilt={5} glowColor="rgba(56, 189, 248, 0.16)" className="rounded-2xl">
            <div
              onClick={() => inputRef.current?.focus()}
              className="cursor-text overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F16] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)]"
            >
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
                <span className="font-mono text-[10px] text-slate-500">interactive zsh</span>
              </div>

              <div
                ref={logContainerRef}
                className="h-[250px] overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:text-[13px]"
              >
                {entries.map((entry) => (
                  <div key={entry.id} className="mb-4 last:mb-2">
                    <div className="flex items-center gap-2 text-slate-300">
                      <span className="text-[#00FF9D]">$</span>
                      <span>{entry.command}</span>
                    </div>
                    <div className="mt-1.5 space-y-1">
                      {entry.lines.map((line, index) => {
                        const toneClass =
                          line.tone === "emerald"
                            ? "text-[#00FF9D] font-medium"
                            : line.tone === "cyan"
                              ? "text-[#38BDF8]"
                              : line.tone === "muted"
                                ? "text-slate-500"
                                : "text-slate-300";
                        return (
                          <div key={`${entry.id}-${index}`} className={`break-all ${toneClass}`}>
                            {line.text}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
                  <span className="text-[#00FF9D]">$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    maxLength={256}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    aria-label="Interactive terminal command input"
                    placeholder="Type a command (e.g. help, projects, hash linux)..."
                    className="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none"
                  />
                </form>
              </div>

              <div className="border-t border-slate-800/80 bg-[#0A0E14] px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Run:
                  </span>
                  {(["whoami", "projects", "stack", "experience", "help", "clear"] as const).map(
                    (cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          void executeCommand(cmd);
                        }}
                        className="rounded-md border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-[#00FF9D]/60 hover:text-[#00FF9D]"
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
