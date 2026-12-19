"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Calendar, Download, ExternalLink, Eye, ShieldCheck, X } from "lucide-react";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { CERTIFICATES, CertificateItem } from "@/data/portfolio";

const ACCENT_BORDER: Record<CertificateItem["accent"], string> = {
  emerald: "border-[#00FF9D]/30 hover:border-[#00FF9D]/65",
  cyan: "border-[#38BDF8]/30 hover:border-[#38BDF8]/65",
  purple: "border-purple-500/30 hover:border-purple-400/65",
};

const BADGE_STYLE: Record<CertificateItem["accent"], string> = {
  emerald: "border-[#00FF9D]/30 bg-[#00FF9D]/10 text-[#00FF9D]",
  cyan: "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]",
  purple: "border-purple-400/30 bg-purple-500/10 text-purple-300",
};

const GLOW_MAP: Record<CertificateItem["accent"], string> = {
  emerald: "rgba(0, 255, 157, 0.2)",
  cyan: "rgba(56, 189, 248, 0.2)",
  purple: "rgba(168, 85, 247, 0.2)",
};

function CertificateVisualSheet({
  cert,
  large = false,
}: {
  cert: CertificateItem;
  large?: boolean;
}) {
  if (cert.id === "offenso-ocsp") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-slate-300/80 bg-white text-slate-900 shadow-lg ${
          large ? "p-6 sm:p-8" : "p-4"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <span className="font-mono text-[9px] font-bold tracking-wider text-emerald-700">
            OFFENSO HACKERS ACADEMY
          </span>
          <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
            OCSP
          </span>
        </div>
        <div className="mt-2.5 rounded-md bg-slate-800 px-2.5 py-1.5 text-white">
          <div className={`font-display font-bold ${large ? "text-base" : "text-[11px]"}`}>
            Offenso Certified Security Professional
          </div>
        </div>
        <div className="mt-3 text-center">
          <p className="font-mono text-[8px] tracking-[0.2em] text-slate-500">
            THIS IS TO ACKNOWLEDGE
          </p>
          <p className={`mt-1 font-display font-bold text-slate-900 ${large ? "text-xl" : "text-sm"}`}>
            GOKUL KRISHNA R
          </p>
          {large && (
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-slate-600">
              {cert.summary}
            </p>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 font-mono text-[9px] text-slate-600">
          <span>ID: {cert.credentialId}</span>
          <span>Date: {cert.issueDate}</span>
        </div>
        <div className="pointer-events-none absolute right-0 bottom-0 h-1.5 w-24 bg-[#00FF9D]" />
        <div className="pointer-events-none absolute top-0 left-0 h-1.5 w-20 bg-[#00FF9D]" />
      </div>
    );
  }

  if (cert.id === "codealpha-internship") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-slate-300/80 bg-white text-slate-900 shadow-lg ${
          large ? "p-6 sm:p-8" : "p-4"
        }`}
      >
        <div className="pointer-events-none absolute top-0 left-0 h-3 w-12 bg-amber-400" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-3 w-12 bg-amber-400" />
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <span className="font-display text-[10px] font-bold tracking-wide text-blue-800">
            CODE ALPHA
          </span>
          <span className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-slate-700">
            MSME RECOGNIZED
          </span>
        </div>
        <div className="mt-3 text-center">
          <p className={`font-display font-extrabold tracking-wide text-slate-800 ${large ? "text-lg" : "text-xs"}`}>
            CERTIFICATE OF COMPLETION
          </p>
          <p className={`mt-1.5 font-serif italic font-semibold text-slate-900 ${large ? "text-2xl" : "text-base"}`}>
            Gokul Krishna R
          </p>
          <p className="mt-1 font-mono text-[9px] text-slate-600">
            Cyber Security Virtual Internship ({cert.period})
          </p>
          {large && (
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-slate-600">
              {cert.summary}
            </p>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2 font-mono text-[9px] text-slate-600">
          <span>ID: {cert.credentialId}</span>
          <span>Issued: {cert.issueDate}</span>
        </div>
      </div>
    );
  }

  if (cert.id === "tryhackme-pre-security") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-slate-300/80 bg-slate-100 text-slate-900 shadow-lg ${
          large ? "p-6 sm:p-8" : "p-4"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-br from-[#1B2538] via-[#1C3328] to-[#365314] opacity-95"
          style={{ clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0% 100%)" }}
        />
        <div className="relative z-10 pr-16">
          <span className="inline-block rounded-full bg-gradient-to-r from-[#1E293B] to-[#65A30D] px-2.5 py-0.5 font-sans text-[9px] font-bold tracking-wider text-white">
            CERTIFICATE OF COMPLETION
          </span>
          <p className={`mt-2.5 font-display font-bold text-slate-900 ${large ? "text-xl" : "text-sm"}`}>
            GOKUL KRISHNA R
          </p>
          <p className={`mt-1 font-display font-extrabold text-slate-900 ${large ? "text-lg" : "text-xs"}`}>
            Pre Security <span className="text-[#4D7C0F]">Learning Path</span>
          </p>
          {large && (
            <p className="mt-1.5 text-xs text-slate-600">
              Course duration: {cert.period}
            </p>
          )}
        </div>
        <div className="relative z-10 mt-3 flex items-center justify-between border-t border-slate-300/80 pt-2 font-mono text-[9px] text-slate-700">
          <span>ID: {cert.credentialId}</span>
          <span className="rounded bg-[#1B2538] px-1.5 py-0.5 font-semibold text-white">
            TryHackMe · {cert.issueDate}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-blue-900/40 bg-[#f8fafc] text-slate-900 shadow-lg ${
        large ? "p-6 sm:p-8" : "p-4"
      }`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#0f2b5b] via-[#1d4ed8] to-[#dc2626]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#dc2626] via-[#1d4ed8] to-[#0f2b5b]" />
      <div className="mt-1 flex items-center justify-between border-b border-slate-200 pb-2">
        <span className="font-mono text-[9px] font-bold tracking-wider text-[#0f2b5b]">
          KERALA POLICE · CYBER DIVISION
        </span>
        <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-blue-800">
          CLiCK
        </span>
      </div>
      <div className="mt-3 text-center">
        <p className={`font-display font-bold tracking-wider text-slate-800 ${large ? "text-xs" : "text-[9px]"}`}>
          CERTIFICATE OF COMPLETION
        </p>
        <p className={`mt-1 font-display font-extrabold tracking-tight text-red-600 ${large ? "text-xl" : "text-sm"}`}>
          CYBER FIRST RESPONDER
        </p>
        <p className={`mt-1.5 font-display font-bold text-slate-900 ${large ? "text-lg" : "text-xs"}`}>
          Gokul Krishna R
        </p>
        <p className="mt-1 font-mono text-[8px] font-semibold tracking-wider text-[#0f2b5b]">
          BE SMART. BE SAFE. BE RESPONSIBLE.
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200 pt-2 font-mono text-[9px] text-slate-600">
        <span className="truncate">{cert.signatories}</span>
        <span className="shrink-0 font-semibold text-slate-800">ID: {cert.credentialId}</span>
      </div>
    </div>
  );
}

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  return (
    <section id="certificates" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
            Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Certificates
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-slate-300">
          Courses, internships, and technical sessions I&apos;ve completed, with the original PDFs attached if you want to verify them.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2" style={{ perspective: 1400 }}>
        {CERTIFICATES.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 24, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <Tilt3DCard maxTilt={10} glowColor={GLOW_MAP[cert.accent]} className="rounded-2xl">
              <article
                className={`group flex h-full flex-col justify-between rounded-2xl border bg-[#0F141C]/95 p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] transition ${ACCENT_BORDER[cert.accent]}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${BADGE_STYLE[cert.accent]}`}
                    >
                      <Award className="h-3 w-3" />
                      {cert.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {cert.issueDate}
                    </span>
                  </div>

                  {/* Elevated 3D Certificate Visual Sheet */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    style={{ transform: "translateZ(26px)" }}
                    className="relative mt-4 block w-full overflow-hidden rounded-xl text-left transition-transform duration-300 group-hover:scale-[1.025]"
                    aria-label={`Preview ${cert.title} certificate`}
                  >
                    <CertificateVisualSheet cert={cert} />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                    />
                  </button>

                  <h3 className="mt-4 font-display text-lg font-bold text-white transition group-hover:text-[#00FF9D]">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#38BDF8]">{cert.issuer}</p>

                  {cert.credentialId && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#090A0F]/90 px-2.5 py-1 font-mono text-xs text-slate-200">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#00FF9D]" />
                      <span>ID: {cert.credentialId}</span>
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-0.5 text-xs font-medium text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:border-[#00FF9D]/60 hover:text-[#00FF9D]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </motion.button>

                  <motion.a
                    href={cert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#00FF9D] px-3.5 py-2 text-xs font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
                  >
                    <span>PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.a>

                  <motion.a
                    href={cert.pdfPath}
                    download={cert.downloadName}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`Download ${cert.title} PDF`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
                  </motion.a>
                </div>
              </article>
            </Tilt3DCard>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} certificate preview`}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14, rotateX: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              style={{ perspective: 1200 }}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0F141C] p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold tracking-wide text-[#00FF9D]">{selectedCert.badge}</span>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {selectedCert.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#38BDF8]">
                  {selectedCert.issuer}
                  {selectedCert.issueDate === "Verified"
                    ? " · Verified Credential"
                    : ` · Issued ${selectedCert.issueDate}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:border-slate-700 hover:text-white"
                aria-label="Close certificate preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <Tilt3DCard maxTilt={5} glowColor={GLOW_MAP[selectedCert.accent]} className="rounded-xl">
              <CertificateVisualSheet cert={selectedCert} large />
            </Tilt3DCard>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedCert.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
              <a
                href={selectedCert.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#00FF9D] px-4 py-2.5 text-sm font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
              >
                <span>Open Official PDF</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={selectedCert.pdfPath}
                download={selectedCert.downloadName}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-[#38BDF8]/60 hover:text-white"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" />
                <span>Download PDF</span>
              </a>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
