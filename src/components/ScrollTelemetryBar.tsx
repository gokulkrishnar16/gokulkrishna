"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

const SECTIONS = [
  { id: "projects", label: "PROJECTS" },
  { id: "workbench", label: "WORKBENCH" },
  { id: "certificates", label: "CERTIFICATES" },
  { id: "contact", label: "CONTACT" },
];

export function ScrollTelemetryBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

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
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#00FF9D] via-[#38BDF8] to-purple-400"
        style={{ scaleX }}
      />
      <div className="fixed right-4 bottom-4 hidden items-center gap-2 rounded-full border border-slate-800/90 bg-[#0B0F17]/90 px-3 py-1 font-mono text-[10px] text-slate-400 shadow-lg backdrop-blur-md xl:flex">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00FF9D] opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00FF9D]" />
        </span>
        <AnimatePresence mode="wait">
          <motion.span
            key={activeSection}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="inline-block min-w-[78px]"
          >
            {activeSection}
          </motion.span>
        </AnimatePresence>
        <span className="text-slate-600">|</span>
        <span className="text-[#38BDF8]">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
