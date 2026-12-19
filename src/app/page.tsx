"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CertificatesSection } from "@/components/CertificatesSection";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactFooter } from "@/components/ContactFooter";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectModal } from "@/components/ProjectModal";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ScrollTelemetryBar } from "@/components/ScrollTelemetryBar";
import { SecurityWorkbench } from "@/components/SecurityWorkbench";
import { PROJECTS } from "@/data/portfolio";

export default function HomePage() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectedProject =
    PROJECTS.find((project) => project.id === selectedProjectId) ?? null;

  return (
    <div className="cyber-grid min-h-screen">
      <ScrollTelemetryBar />
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero />
        <ProjectsSection onSelectProject={setSelectedProjectId} />
        <SecurityWorkbench />
        <CertificatesSection />
      </main>
      <ContactFooter />

      <AnimatePresence>
        {paletteOpen && (
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onSelectProject={setSelectedProjectId}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProjectId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
