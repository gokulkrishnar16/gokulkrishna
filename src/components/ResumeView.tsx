"use client";

import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Printer } from "lucide-react";
import {
  CERTIFICATIONS_AND_HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILLS,
  TIMELINE,
} from "@/data/portfolio";

export function ResumeView() {
  const toolSkills = SKILLS.filter((s) => s.category === "tools").map((s) => s.name);
  const domainSkills = SKILLS.filter((s) => s.category === "domains").map((s) => s.name);
  const osAndCode = SKILLS.filter((s) => s.category === "os" || s.category === "dev").map(
    (s) => s.name
  );

  const experienceEntries = TIMELINE.filter((item) => item.type === "internship");
  const trainingEntries = TIMELINE.filter((item) => item.type === "training");
  const educationEntries = TIMELINE.filter((item) => item.type === "education");

  return (
    <div className="min-h-screen bg-[#090A0F] px-4 py-8 text-slate-200 print:bg-white print:p-0 print:font-sans print:text-black sm:px-6">
      <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/Gokul_Krishna_R_Resume.pdf"
            download="Gokul_Krishna_R_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-[#00FF9D] px-4 py-2 font-mono text-xs font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
          >
            <Download className="h-4 w-4" />
            <span>Download ATS PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
          >
            <Printer className="h-4 w-4 text-[#38BDF8]" />
            <span>Print Page</span>
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-800 bg-[#0F141C] p-8 shadow-2xl print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:font-sans print:text-black print:shadow-none sm:p-10">
        <header className="border-b border-slate-800 pb-5 print:border-slate-300 print:pb-3">
          <h1 className="font-display text-3xl font-bold text-white print:font-sans print:text-2xl print:text-black">
            {PROFILE.name}
          </h1>
          <p className="mt-1 font-mono text-sm text-[#00FF9D] print:font-sans print:text-xs print:text-slate-700">
            Entry-Level SOC Analyst | Cybersecurity &amp; Linux Security Tool Builder
          </p>

          <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-300 print:font-sans print:text-[11px] print:text-slate-800">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">|</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              {PROFILE.email}
            </a>
            <span aria-hidden="true">|</span>
            <a
              href="https://gokulkrishnar.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              Portfolio
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              GitHub
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={PROFILE.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              TryHackMe
            </a>
            <span aria-hidden="true">|</span>
            <a
              href={PROFILE.linktree}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] underline decoration-sky-400/40 underline-offset-2 hover:text-white print:text-blue-700 print:decoration-blue-700"
            >
              Linktree
            </a>
          </p>
        </header>

        <section className="mt-5">
          <h2 className="border-b border-slate-800/80 pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Professional Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 print:text-xs print:text-slate-900">
            {PROFILE.bio} {PROFILE.psychologyNote}
          </p>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-800/80 pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-sm text-slate-300 print:text-xs print:text-slate-900">
            <p>
              <strong className="text-white print:text-black">Security &amp; Monitoring Tools:</strong>{" "}
              {toolSkills.join(", ")}
            </p>
            <p>
              <strong className="text-white print:text-black">Security Domains:</strong>{" "}
              {domainSkills.join(", ")}
            </p>
            <p>
              <strong className="text-white print:text-black">Operating Systems &amp; Stack:</strong>{" "}
              {osAndCode.join(", ")}
            </p>
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-800/80 pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Experience
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {experienceEntries.map((entry) => (
              <div key={`${entry.title}-${entry.period}`}>
                <h3 className="font-display text-base font-semibold text-white print:font-sans print:text-sm print:text-black">
                  {entry.title}{" "}
                  <span className="font-normal text-slate-400 print:text-slate-700">
                    | {entry.org} | {entry.period}
                  </span>
                </h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-300 print:text-slate-900">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-800/80 pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Projects
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {PROJECTS.map((project) => (
              <div key={project.id}>
                <h3 className="font-display text-base font-semibold text-white print:font-sans print:text-sm print:text-black">
                  {project.title}{" "}
                  <span className="font-normal text-slate-400 print:text-slate-700">
                    ({project.tags.slice(0, 3).join(", ")})
                  </span>
                </h3>
                {project.links.length > 0 && (
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] print:font-sans">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#00FF9D] underline decoration-[#00FF9D]/40 underline-offset-2 hover:text-white print:text-blue-700 print:decoration-blue-700"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3 w-3 print:hidden" />
                      </a>
                    ))}
                  </p>
                )}
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-300 print:text-slate-900">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-800/80 pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Certifications &amp; Training
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-300 print:text-slate-900">
            {trainingEntries.map((entry) => (
              <li key={`${entry.title}-${entry.period}`}>
                <strong className="text-white print:text-black">{entry.title}</strong> ({entry.org}, {entry.period}):{" "}
                {entry.bullets.join(" ")}
              </li>
            ))}
            {CERTIFICATIONS_AND_HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-slate-800/80 pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:border-slate-300 print:font-sans print:text-xs print:text-black">
            Education
          </h2>
          <div className="mt-2 space-y-2">
            {educationEntries.map((entry) => (
              <div key={`${entry.title}-${entry.period}`}>
                <h3 className="font-display text-base font-semibold text-white print:font-sans print:text-sm print:text-black">
                  {entry.title}{" "}
                  <span className="font-normal text-slate-400 print:text-slate-700">
                    | {entry.org} | {entry.period}
                  </span>
                </h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-300 print:text-slate-900">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
