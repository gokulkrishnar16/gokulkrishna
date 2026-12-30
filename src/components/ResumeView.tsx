"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Printer,
} from "lucide-react";
import {
  CERTIFICATIONS_AND_HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILLS,
  TIMELINE,
} from "@/data/portfolio";

export function ResumeView() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const toolSkills = SKILLS.filter((s) => s.category === "tools").map((s) => s.name);
  const domainSkills = SKILLS.filter((s) => s.category === "domains").map((s) => s.name);
  const osAndCode = SKILLS.filter((s) => s.category === "os" || s.category === "dev").map(
    (s) => s.name
  );

  const experienceEntries = TIMELINE.filter((item) => item.type === "internship");
  const trainingEntries = TIMELINE.filter((item) => item.type === "training");
  const educationEntries = TIMELINE.filter((item) => item.type === "education");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.open(`mailto:${PROFILE.email}`, "_self");
    }
  };

  return (
    <div className="cyber-grid min-h-screen bg-[#090A0F] px-4 py-8 text-slate-200 print:bg-white print:p-0 print:font-sans print:text-black sm:px-6">
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0F141C] px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#38BDF8]" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="hidden items-center gap-1.5 rounded-full border border-[#00FF9D]/25 bg-[#00FF9D]/10 px-3 py-1 text-[11px] font-medium text-[#00FF9D] sm:inline-flex">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>1-Page ATS Format · Clickable Links</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0F141C] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00FF9D]" />
                <span>Copied Email</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href="/Gokul_Krishna_R_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:border-slate-500 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>View PDF</span>
          </a>

          <a
            href="/Gokul_Krishna_R_Resume.pdf"
            download="Gokul_Krishna_R_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-[#00FF9D] px-4 py-2 text-xs font-semibold text-[#06120D] shadow-[0_0_20px_rgba(0,255,157,0.18)] transition hover:bg-[#34FFB2]"
          >
            <Download className="h-4 w-4" />
            <span>Download ATS PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
          >
            <Printer className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Print</span>
          </button>
        </div>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-4xl rounded-2xl border border-slate-800/90 bg-[#0F141C]/95 p-7 shadow-2xl print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:font-sans print:text-black print:shadow-none sm:p-10"
      >
        <header className="border-b border-slate-800 pb-5 print:border-slate-300 print:pb-3">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white print:font-sans print:text-2xl print:text-black">
              {PROFILE.name}
            </h1>
            <span className="text-xs font-medium text-slate-400 print:text-[11px] print:text-slate-700">
              {PROFILE.location}
            </span>
          </div>

          <p className="mt-1.5 text-sm font-semibold text-[#00FF9D] print:text-xs print:text-slate-700">
            Entry-Level SOC Analyst | Cybersecurity &amp; Linux Security Tool Builder
          </p>

          <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-slate-300 print:text-[11px] print:text-slate-800">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 transition hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              {PROFILE.email}
            </a>
            <span aria-hidden="true" className="text-slate-600 print:text-slate-400">|</span>
            <a
              href="https://gokulkrishnar.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 transition hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              Portfolio
            </a>
            <span aria-hidden="true" className="text-slate-600 print:text-slate-400">|</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 transition hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-slate-600 print:text-slate-400">|</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 transition hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              GitHub
            </a>
            <span aria-hidden="true" className="text-slate-600 print:text-slate-400">|</span>
            <a
              href={PROFILE.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 transition hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              TryHackMe
            </a>
            <span aria-hidden="true" className="text-slate-600 print:text-slate-400">|</span>
            <a
              href={PROFILE.linktree}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 transition hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              Linktree
            </a>
          </p>
        </header>

        <section className="mt-6 print:mt-4">
          <h2 className="border-b border-slate-800/80 pb-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Professional Summary
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-200 print:text-xs print:text-slate-900">
            {PROFILE.resumeSummary}
          </p>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className="border-b border-slate-800/80 pb-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-2 text-sm text-slate-200 print:space-y-1 print:text-xs print:text-slate-900">
            <p className="leading-relaxed">
              <strong className="font-semibold text-white print:text-black">
                Security &amp; Monitoring Tools:
              </strong>{" "}
              {toolSkills.join(", ")}
            </p>
            <p className="leading-relaxed">
              <strong className="font-semibold text-white print:text-black">
                Security Domains:
              </strong>{" "}
              {domainSkills.join(", ")}
            </p>
            <p className="leading-relaxed">
              <strong className="font-semibold text-white print:text-black">
                Operating Systems &amp; Stack:
              </strong>{" "}
              {osAndCode.join(", ")}
            </p>
          </div>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className="border-b border-slate-800/80 pb-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Experience
          </h2>
          <div className="mt-3 space-y-4 print:space-y-2.5">
            {experienceEntries.map((entry) => (
              <div
                key={`${entry.title}-${entry.period}`}
                className="border-l-2 border-slate-800 pl-3.5 print:border-0 print:pl-0"
              >
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-[15px] font-bold text-white print:font-sans print:text-sm print:text-black">
                    {entry.title}{" "}
                    <span className="font-medium text-slate-400 print:font-normal print:text-slate-700">
                      | {entry.org}
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-[#00FF9D] print:text-xs print:text-slate-700">
                    {entry.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-slate-300 print:text-xs print:text-slate-900">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className="border-b border-slate-800/80 pb-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Projects
          </h2>
          <div className="mt-3 space-y-4 print:space-y-2.5">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="border-l-2 border-slate-800 pl-3.5 print:border-0 print:pl-0"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-[15px] font-bold text-white print:font-sans print:text-sm print:text-black">
                    {project.title}{" "}
                    <span className="text-xs font-medium text-slate-400 print:font-normal print:text-slate-700">
                      ({project.tags.slice(0, 3).join(", ")})
                    </span>
                  </h3>
                  {project.links.length > 0 && (
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#00FF9D] underline decoration-[#00FF9D]/40 underline-offset-2 transition hover:text-white print:text-blue-700 print:decoration-blue-700"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3 print:hidden" />
                        </a>
                      ))}
                    </span>
                  )}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-slate-300 print:text-xs print:text-slate-900">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className="border-b border-slate-800/80 pb-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Certifications &amp; Training
          </h2>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-[13px] leading-relaxed text-slate-300 print:text-xs print:text-slate-900">
            {trainingEntries.map((entry) => (
              <li key={`${entry.title}-${entry.period}`}>
                <strong className="font-semibold text-white print:text-black">{entry.title}</strong>{" "}
                ({entry.org}, {entry.period}): {entry.bullets.join(" ")}
              </li>
            ))}
            {CERTIFICATIONS_AND_HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6 print:mt-4">
          <h2 className="border-b border-slate-800/80 pb-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Education
          </h2>
          <div className="mt-3 space-y-2.5">
            {educationEntries.map((entry) => (
              <div key={`${entry.title}-${entry.period}`}>
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="font-display text-[15px] font-bold text-white print:font-sans print:text-sm print:text-black">
                    {entry.title}{" "}
                    <span className="font-medium text-slate-400 print:font-normal print:text-slate-700">
                      | {entry.org}
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-[#00FF9D] print:text-xs print:text-slate-700">
                    {entry.period}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-slate-300 print:text-xs print:text-slate-900">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </motion.article>
    </div>
  );
}
