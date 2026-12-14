"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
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

  return (
    <div className="min-h-screen bg-[#090A0F] px-4 py-8 text-slate-200 print:bg-white print:p-0 print:text-black sm:px-6">
      <div className="mx-auto mb-6 flex max-w-4xl items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#00FF9D] px-4 py-2 font-mono text-xs font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
        >
          <Printer className="h-4 w-4" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-800 bg-[#0F141C] p-8 shadow-2xl print:max-w-none print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none sm:p-10">
        <header className="border-b border-slate-800 pb-6 print:border-slate-300">
          <h1 className="font-display text-3xl font-bold text-white print:text-black">
            {PROFILE.name}
          </h1>
          <p className="mt-1 font-mono text-sm text-[#00FF9D] print:text-slate-700">
            {PROFILE.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-400 print:text-slate-600">
            <span>{PROFILE.location}</span>
            <span>|</span>
            <span>{PROFILE.email}</span>
            <span>|</span>
            <span>github.com/gokulkrishnar16</span>
            <span>|</span>
            <span>linkedin.com/in/gokul-krishna-r-06a45136a</span>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:text-slate-800">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 print:text-slate-800">
            {PROFILE.bio} {PROFILE.psychologyNote}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:text-slate-800">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-sm text-slate-300 print:text-slate-800">
            <p>
              <strong className="text-white print:text-black">Security Tools:</strong>{" "}
              {toolSkills.join(", ")}
            </p>
            <p>
              <strong className="text-white print:text-black">Core Domains:</strong>{" "}
              {domainSkills.join(", ")}
            </p>
            <p>
              <strong className="text-white print:text-black">OS &amp; Development:</strong>{" "}
              {osAndCode.join(", ")}
            </p>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:text-slate-800">
            Security Projects &amp; Labs
          </h2>
          <div className="mt-3 space-y-4">
            {PROJECTS.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white print:text-black">
                    {project.title}:{" "}
                    <span className="font-normal text-slate-400 print:text-slate-600">
                      {project.subtitle}
                    </span>
                  </h3>
                  <span className="font-mono text-[11px] text-[#00FF9D] print:text-slate-600">
                    {project.status}
                  </span>
                </div>
                <ul className="mt-1 space-y-1 text-xs leading-relaxed text-slate-300 print:text-slate-800">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li key={point}>- {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:text-slate-800">
            Experience, Training &amp; Education
          </h2>
          <div className="mt-3 space-y-4">
            {TIMELINE.map((entry) => (
              <div key={`${entry.title}-${entry.period}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white print:text-black">
                    {entry.title}{" "}
                    <span className="font-normal text-slate-400 print:text-slate-600">
                      ({entry.org})
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-slate-400 print:text-slate-600">
                    {entry.period}
                  </span>
                </div>
                <ul className="mt-1 space-y-1 text-xs leading-relaxed text-slate-300 print:text-slate-800">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>- {bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 border-t border-slate-800 pt-4 print:border-slate-300">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#38BDF8] print:text-slate-800">
            Certifications &amp; Highlights
          </h2>
          <ul className="mt-2 space-y-1 text-xs text-slate-300 print:text-slate-800">
            {CERTIFICATIONS_AND_HIGHLIGHTS.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
