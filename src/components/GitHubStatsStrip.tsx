"use client";

import { useEffect, useState } from "react";
import { Activity, FolderGit2, GitBranch, ShieldCheck, Tag } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface GitHubTelemetry {
  publicRepos: number;
  latestRelease: string;
  primaryLanguages: string;
  lastUpdated: string;
  liveSynced: boolean;
}

const FALLBACK_TELEMETRY: GitHubTelemetry = {
  publicRepos: 7,
  latestRelease: "v1.2.0",
  primaryLanguages: "Python · JavaScript · HTML5",
  lastUpdated: "Dec 2026",
  liveSynced: false,
};

export function GitHubStatsStrip() {
  const [telemetry, setTelemetry] = useState<GitHubTelemetry>(FALLBACK_TELEMETRY);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4000);

    const load = async () => {
      try {
        const [reposRes, releaseRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=pushed`, {
            signal: controller.signal,
          }),
          fetch(`https://api.github.com/repos/${PROFILE.handle}/linux-hash-finder/releases/latest`, {
            signal: controller.signal,
          }),
        ]);
        if (!reposRes.ok) return;
        const rawRepos: unknown = await reposRes.json();
        if (!Array.isArray(rawRepos)) return;

        const repos = rawRepos as { language?: unknown; pushed_at?: unknown }[];
        const rawRelease: unknown = releaseRes.ok ? await releaseRes.json() : null;
        const tagName =
          rawRelease &&
          typeof rawRelease === "object" &&
          "tag_name" in rawRelease &&
          typeof rawRelease.tag_name === "string"
            ? rawRelease.tag_name
            : null;

        const langs = Array.from(
          new Set(
            repos
              .map((r) => (typeof r.language === "string" ? r.language : null))
              .filter((l): l is string => Boolean(l))
          )
        );
        const firstPushed =
          typeof repos[0]?.pushed_at === "string" ? new Date(repos[0].pushed_at) : null;
        const latestPush =
          firstPushed && !Number.isNaN(firstPushed.getTime())
            ? firstPushed.toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })
            : FALLBACK_TELEMETRY.lastUpdated;

        if (!active) return;
        setTelemetry({
          publicRepos: repos.length || FALLBACK_TELEMETRY.publicRepos,
          latestRelease: tagName || FALLBACK_TELEMETRY.latestRelease,
          primaryLanguages: langs.length ? langs.slice(0, 3).join(" · ") : FALLBACK_TELEMETRY.primaryLanguages,
          lastUpdated: latestPush,
          liveSynced: true,
        });
      } catch {
        // Keep static fallback silently on offline/rate-limited/timed-out clients
      } finally {
        window.clearTimeout(timeoutId);
      }
    };
    void load();
    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const cards = [
    {
      icon: FolderGit2,
      label: "Public Repositories",
      value: `${telemetry.publicRepos} Active`,
      accent: "text-[#00FF9D]",
    },
    {
      icon: Tag,
      label: "Linux Hash Finder",
      value: telemetry.latestRelease,
      accent: "text-[#38BDF8]",
    },
    {
      icon: GitBranch,
      label: "Primary Stack",
      value: telemetry.primaryLanguages,
      accent: "text-purple-300",
    },
    {
      icon: Activity,
      label: telemetry.liveSynced ? "GitHub Live Sync" : "Last Repository Sync",
      value: telemetry.lastUpdated,
      accent: "text-[#00FF9D]",
    },
  ];

  return (
    <section
      aria-label="GitHub repository telemetry"
      className="border-b border-slate-800/70 bg-[#0B0F17]/75 py-5"
    >
      <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-[#0F141C]/90 px-4 py-3"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900">
                <Icon className={`h-4 w-4 ${item.accent}`} />
              </span>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  <span>{item.label}</span>
                  {item.label === "GitHub Live Sync" && (
                    <ShieldCheck className="h-3 w-3 text-[#00FF9D]" />
                  )}
                </p>
                <p className="truncate font-mono text-xs font-semibold text-white">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
