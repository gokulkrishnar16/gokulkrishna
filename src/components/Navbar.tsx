"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "workbench", label: "Workbench", href: "#workbench" },
  { id: "certificates", label: "Certificates", href: "#certificates" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("projects");

  useEffect(() => {
    const onScroll = () => {
      let current = "projects";
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090A0F]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 md:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition ${
                  isActive ? "text-[#00FF9D]" : "text-slate-300 hover:text-[#00FF9D]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#00FF9D] to-[#38BDF8]"
                  />
                )}
              </a>
            );
          })}
          <Link
            href="/resume"
            className="text-sm font-semibold text-[#38BDF8] transition hover:text-white"
          >
            Resume
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 lg:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FF9D] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00FF9D]" />
            </span>
            <span className="text-xs font-medium tracking-wide text-emerald-300">
              Available for SOC Roles
            </span>
          </div>

          <motion.button
            type="button"
            onClick={onOpenCommandPalette}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
              Ctrl+K
            </kbd>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#0B0F17] px-4 py-3 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800/60 hover:text-[#00FF9D]"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-[#38BDF8] transition hover:bg-slate-800/60 hover:text-white"
              >
                Resume
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
