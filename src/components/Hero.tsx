"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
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
  "certificates",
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
      { text: "SOC Analyst & Security Tool Builder · Aluva, India", tone: "default" },
      { text: "Building offline Linux forensics, hashing & privacy tools.", tone: "cyan" },
      { text: 'Type "projects", "certificates", or "hash linux" to explore.', tone: "muted" },
    ];
  }
  if (cmd === "focus" || cmd === "cat focus.txt") {
    return [
      { text: "[1] Alert triage & log investigation in Linux / Wazuh", tone: "emerald" },
      { text: "[2] Offline file integrity & metadata forensics tools", tone: "cyan" },
      { text: "[3] Hands-on labs on TryHackMe & secure Python coding", tone: "default" },
    ];
  }
  if (cmd === "ls" || cmd === "project" || cmd === "projects" || cmd === "ls -la ~/security-tools/") {
    return [
      { text: "linux-hash-finder   v1.2.0 desktop checksum & duplicate finder (PySide6)", tone: "emerald" },
      { text: "PassForge           Client-side password generator & SHA-256 vault", tone: "cyan" },
      { text: "exposure-log        In-browser EXIF & GPS photo metadata checker", tone: "default" },
    ];
  }
  if (cmd === "certificate" || cmd === "certificates" || cmd === "cert" || cmd === "certs") {
    return [
      { text: "OCSP                Offenso Certified Security Professional (ID: OHAOCSA0135)", tone: "emerald" },
      { text: "CodeAlpha           Cyber Security Virtual Internship (ID: CA/DF1/154416)", tone: "cyan" },
      { text: "TryHackMe           Pre Security Learning Path (ID: THM-RSSFLK0LNG)", tone: "emerald" },
      { text: "Kerala Police       Cyber First Responder (ID: 87713000033726379)", tone: "cyan" },
    ];
  }
  if (cmd === "contact" || cmd === "contacts" || cmd === "email" || cmd === "links") {
    return [
      { text: `Email:     ${PROFILE.email}`, tone: "emerald" },
      { text: `Location:  ${PROFILE.location}`, tone: "cyan" },
      { text: `GitHub:    ${PROFILE.github}`, tone: "default" },
      { text: `TryHackMe: ${PROFILE.tryhackme}`, tone: "default" },
    ];
  }
  if (cmd === "help" || cmd === "?") {
    return [
      { text: "Commands (Tab to autocomplete, Up/Down for history):", tone: "muted" },
      { text: "  whoami | focus | projects | certificates | contact", tone: "emerald" },
      { text: "  hash <text>   -> Compute live SHA-256 checksum", tone: "cyan" },
      { text: "  clear         -> Clear terminal output", tone: "default" },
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
  };

  useEffect(() => {
    const el = logContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries]);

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
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="lg:col-span-6"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#00FF9D]" />
            <span>{PROFILE.location}</span>
          </motion.div>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]"
          >
            {PROFILE.name}
            <span className="mt-2 block bg-gradient-to-r from-[#00FF9D] via-[#38BDF8] to-slate-200 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
              {PROFILE.role}
            </span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-[17px]"
          >
            {PROFILE.portfolioIntro}
          </motion.p>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-300"
          >
            {PROFILE.portfolioStory}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
            }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#workbench"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#00FF9D] px-5 py-3 text-sm font-semibold text-[#06120D] shadow-[0_0_24px_rgba(0,255,157,0.22)] transition hover:bg-[#34FFB2]"
            >
              <span>Try Security Workbench</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.a>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-[#00FF9D]/60 hover:text-[#00FF9D]"
              >
                <FileText className="h-4 w-4 text-[#00FF9D]" />
                <span>Resume</span>
              </Link>
            </motion.div>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/85 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-[#38BDF8]/60 hover:text-white"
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
            </motion.button>

            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 text-[#38BDF8] transition hover:border-slate-600 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={PROFILE.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TryHackMe profile"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-sm font-medium text-rose-400 transition hover:border-rose-500/50 hover:text-rose-300"
            >
              <TryHackMeIcon className="h-4 w-4" />
              <span>TryHackMe</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="lg:col-span-6"
        >
          <Tilt3DCard
            maxTilt={0}
            preserveDepth={false}
            glowColor="rgba(56, 189, 248, 0.16)"
            className="rounded-2xl"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0B0F16] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)]">
              <div
                aria-hidden="true"
                className="animate-scanline pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-transparent via-[#00FF9D]/[0.045] to-transparent"
              />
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
                onClick={() => inputRef.current?.focus()}
                className="h-[250px] cursor-text overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:text-[13px]"
              >
                {entries.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="mb-4 last:mb-2"
                  >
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
                          <motion.div
                            key={`${entry.id}-${index}`}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.18, delay: index * 0.035 }}
                            className={`break-all ${toneClass}`}
                          >
                            {line.text}
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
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
                  {(["whoami", "projects", "certificates", "contact", "help", "clear"] as const).map(
                    (cmd) => (
                      <motion.button
                        key={cmd}
                        type="button"
                        whileHover={{ y: -1, scale: 1.04 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          void executeCommand(cmd);
                        }}
                        className="rounded-md border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-[#00FF9D]/60 hover:text-[#00FF9D]"
                      >
                        {cmd}
                      </motion.button>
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
