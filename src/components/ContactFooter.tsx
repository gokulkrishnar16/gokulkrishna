"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Copy, Globe, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TryHackMeIcon } from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(`mailto:${PROFILE.email}`, "_self");
    }
  };

  return (
    <footer id="contact" className="border-t border-slate-800/80 bg-[#07090E]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24, rotateX: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0F141C] via-[#0B1018] to-[#090A0F] p-8 sm:p-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00FF9D]">
                Say Hello
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Open to junior SOC roles and security collaborations.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-300">
                Based in {PROFILE.location}. If you&apos;re hiring for a SOC team or want to talk about Linux security tools, send me an email or find me on GitHub, LinkedIn, TryHackMe, and Linktree.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="flex flex-wrap gap-2.5">
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#00FF9D] px-4 py-3 text-sm font-semibold text-[#06120D] transition hover:bg-[#34FFB2]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </motion.a>
                <motion.button
                  type="button"
                  onClick={handleCopy}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-[#38BDF8]/60 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#00FF9D]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#38BDF8]" />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <motion.a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/90 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" />
                </motion.a>
                <motion.a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/90 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" />
                </motion.a>
                <motion.a
                  href={PROFILE.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/90 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-rose-500/50 hover:text-white"
                >
                  <TryHackMeIcon className="h-3.5 w-3.5 text-rose-400" />
                  <span>TryHackMe</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" />
                </motion.a>
                <motion.a
                  href={PROFILE.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/90 px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5 text-[#00FF9D]" />
                  <span>Linktree</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &quot;{PROFILE.quote.text}&quot; - {PROFILE.quote.author}
          </p>
          <div className="flex items-center gap-4">
            <span>{PROFILE.name}</span>
            <motion.a
              href="#"
              aria-label="Scroll back to top"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-[#00FF9D]/50 hover:text-[#00FF9D]"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
