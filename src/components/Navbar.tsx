"use client";

import { useState } from "react";
import Link from "next/link";
import { Command, Menu, ShieldCheck, X } from "lucide-react";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Workbench", href: "#workbench" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090A0F]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00FF9D]/30 bg-[#00FF9D]/10 text-[#00FF9D] transition group-hover:border-[#00FF9D]/60 group-hover:shadow-[0_0_18px_rgba(0,255,157,0.22)]">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight sm:text-base">
            Gokul Krishna R
          </span>
        </a>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-wider text-slate-400 transition hover:text-[#00FF9D]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/resume"
            className="font-mono text-xs uppercase tracking-wider text-[#38BDF8] transition hover:text-white"
          >
            Resume
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FF9D] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00FF9D]" />
            </span>
            <span className="font-mono text-[11px] text-emerald-300">
              AVAILABLE FOR SOC ROLES
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-[#38BDF8]/60 hover:text-white"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-slate-800/80 bg-[#0B0F17] px-4 py-3 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition hover:bg-slate-800/60 hover:text-[#00FF9D]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2 font-mono text-xs uppercase tracking-wider text-[#38BDF8] transition hover:bg-slate-800/60 hover:text-white"
            >
              Resume
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
