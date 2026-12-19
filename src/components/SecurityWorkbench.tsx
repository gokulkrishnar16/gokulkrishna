"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileUp,
  Hash,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  XCircle,
} from "lucide-react";
import { Tilt3DCard } from "@/components/Tilt3DCard";

type WorkbenchTab = "hash" | "entropy" | "soc";
type HashAlgo = "SHA-256" | "SHA-512" | "SHA-384" | "SHA-1" | "CRC32";
type AlertSeverity = "ALL" | "CRITICAL" | "HIGH" | "MEDIUM";

interface SocAlert {
  id: string;
  ruleId: string;
  timestamp: string;
  severity: Exclude<AlertSeverity, "ALL">;
  agent: string;
  title: string;
  mitre: string;
  rawLog: string;
  triageNotes: string[];
  recommendedAction: string;
}

const SOC_ALERTS: SocAlert[] = [
  {
    id: "alert-1001",
    ruleId: "WAZUH-5712",
    timestamp: "14:22:08 UTC",
    severity: "CRITICAL",
    agent: "prod-ubuntu-01 (10.0.4.12)",
    title: "SSH Brute Force Followed by Successful Login",
    mitre: "T1110.001 · Credential Access",
    rawLog: `Dec 14 14:22:08 prod-ubuntu-01 sshd[4821]: Failed password for invalid user admin from 185.220.101.47 port 52914 ssh2 (x18)\nDec 14 14:22:19 prod-ubuntu-01 sshd[4890]: Accepted password for deploy from 185.220.101.47 port 53002 ssh2`,
    triageNotes: [
      "18 rapid authentication failures from external IP 185.220.101.47 within 11 seconds.",
      "Followed immediately by a successful password login on service account 'deploy'.",
    ],
    recommendedAction:
      "Isolate host session, revoke 'deploy' password auth, enforce SSH key-only login, and block source IP at UFW/firewall.",
  },
  {
    id: "alert-1002",
    ruleId: "WAZUH-31104",
    timestamp: "14:26:41 UTC",
    severity: "HIGH",
    agent: "web-api-02 (10.0.4.21)",
    title: "SQL Injection Payload Detected in Query Parameter",
    mitre: "T1190 · Initial Access",
    rawLog: `192.168.14.88 - - [14/Dec/2026:14:26:41 +0000] "GET /api/user?id=1%20OR%201=1-- HTTP/1.1" 500 1248 "-" "sqlmap/1.8"`,
    triageNotes: [
      "User-Agent reveals automated scanner (sqlmap/1.8) probing /api/user endpoint.",
      "HTTP 500 response size (1248 bytes) suggests potential unhandled backend SQL error leak.",
    ],
    recommendedAction:
      "Inspect application code for string-formatted queries (replace with parameterized statements), suppress raw DB error traces, and rate-limit source IP.",
  },
  {
    id: "alert-1003",
    ruleId: "WAZUH-550",
    timestamp: "14:31:15 UTC",
    severity: "HIGH",
    agent: "prod-ubuntu-01 (10.0.4.12)",
    title: "File Integrity Checksum Modified (/etc/sudoers)",
    mitre: "T1548.003 · Privilege Escalation",
    rawLog: `ossec-syscheckd: Integrity checksum changed for: '/etc/sudoers'\nOld SHA-256: 9f84b2...c11a -> New SHA-256: 4b71e9...88d2 (uid=0)`,
    triageNotes: [
      "Syscheck FIM flagged an unexpected SHA-256 hash change on /etc/sudoers.",
      "Verify whether an authorized change ticket exists for this timestamp.",
    ],
    recommendedAction:
      "Diff /etc/sudoers against baseline backup, inspect auditd logs for tty/uid attribution, and verify recent sudo sessions.",
  },
  {
    id: "alert-1004",
    ruleId: "WAZUH-5402",
    timestamp: "14:35:02 UTC",
    severity: "MEDIUM",
    agent: "kali-lab-vm (10.0.4.55)",
    title: "Repeated Sudo Authentication Failure",
    mitre: "T1548 · Privilege Escalation",
    rawLog: `Dec 14 14:35:02 kali-lab-vm sudo: pam_unix(sudo:auth): authentication failure; logname=intern uid=1001 tty=pts/1 user=intern`,
    triageNotes: [
      "3 failed sudo attempts by local user 'intern' on pts/1.",
      "No subsequent privilege escalation observed; likely user typo or unauthorized local probe.",
    ],
    recommendedAction:
      "Correlate with user activity timeline; confirm legitimate admin task before closing as benign.",
  },
];

// Standard IEEE 802.3 CRC32 lookup table
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function computeCrc32Hex(bytes: Uint8Array): string {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, "0");
}

function generateSecurePassword(length: number, includeSymbols: boolean): string {
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const digits = "23456789";
  const symbols = "!@#$%^&*_-+=";
  const pool = lower + upper + digits + (includeSymbols ? symbols : "");
  const randomBytes = new Uint32Array(length);
  crypto.getRandomValues(randomBytes);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += pool[randomBytes[i] % pool.length];
  }
  return out;
}

export function SecurityWorkbench() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("hash");

  const MAX_FILE_BYTES = 50 * 1024 * 1024;
  const [fileError, setFileError] = useState<string | null>(null);

  // Tab 1: Hash & Integrity Verifier state
  const [algo, setAlgo] = useState<HashAlgo>("SHA-256");
  const [hashInput, setHashInput] = useState("linux");
  const [fileInfo, setFileInfo] = useState<{ name: string; bytes: Uint8Array } | null>(null);
  const [computedHash, setComputedHash] = useState("");
  const [expectedHash, setExpectedHash] = useState(
    "caf90169eefa5f807d577486b9f795ab86ae2983c5c20806cff959117e90af18"
  );
  const [copiedHash, setCopiedHash] = useState(false);

  // Tab 2: Password Strength & Entropy state
  const [pwInput, setPwInput] = useState("L1nux#Hardening!2026");
  const [genLength, setGenLength] = useState(16);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copiedPw, setCopiedPw] = useState(false);

  // Tab 3: SOC Alert Triage state
  const [sevFilter, setSevFilter] = useState<AlertSeverity>("ALL");
  const [selectedAlertId, setSelectedAlertId] = useState<string>(SOC_ALERTS[0].id);
  const [triagedIds, setTriagedIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    const runDigest = async () => {
      const bytes = fileInfo ? fileInfo.bytes : new TextEncoder().encode(hashInput);
      if (algo === "CRC32") {
        if (!cancelled) setComputedHash(computeCrc32Hex(bytes));
        return;
      }
      try {
        const buffer = await crypto.subtle.digest(algo, bytes as BufferSource);
        const hex = Array.from(new Uint8Array(buffer))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        if (!cancelled) setComputedHash(hex);
      } catch {
        if (!cancelled) setComputedHash("Web Crypto unavailable");
      }
    };
    void runDigest();
    return () => {
      cancelled = true;
    };
  }, [algo, hashInput, fileInfo]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setFileError("File exceeds 50 MB client-side hashing limit.");
      event.target.value = "";
      return;
    }
    setFileError(null);
    const buffer = await file.arrayBuffer();
    setFileInfo({ name: `${file.name} (${file.size.toLocaleString()} bytes)`, bytes: new Uint8Array(buffer) });
  };

  const normalizedExpected = expectedHash.trim().toLowerCase();
  const hashMatchState = !normalizedExpected
    ? "idle"
    : normalizedExpected === computedHash.toLowerCase()
      ? "match"
      : "mismatch";

  // Password entropy calculation
  const entropyStats = useMemo(() => {
    const val = pwInput;
    const hasLower = /[a-z]/.test(val);
    const hasUpper = /[A-Z]/.test(val);
    const hasDigits = /\d/.test(val);
    const hasSymbols = /[^a-zA-Z0-9]/.test(val);
    let poolSize = 0;
    if (hasLower) poolSize += 26;
    if (hasUpper) poolSize += 26;
    if (hasDigits) poolSize += 10;
    if (hasSymbols) poolSize += 32;

    const bits = val.length > 0 && poolSize > 0 ? Math.round(val.length * Math.log2(poolSize)) : 0;
    const tier =
      bits >= 80
        ? { label: "Strong / Resistant", color: "text-[#00FF9D]", bar: "bg-[#00FF9D]", pct: 100 }
        : bits >= 55
          ? { label: "Moderate", color: "text-[#38BDF8]", bar: "bg-[#38BDF8]", pct: 68 }
          : bits > 0
            ? { label: "Weak / Vulnerable", color: "text-rose-400", bar: "bg-rose-500", pct: 32 }
            : { label: "Empty", color: "text-slate-500", bar: "bg-slate-700", pct: 0 };

    return { bits, poolSize, hasLower, hasUpper, hasDigits, hasSymbols, tier };
  }, [pwInput]);

  const filteredAlerts = useMemo(
    () =>
      sevFilter === "ALL"
        ? SOC_ALERTS
        : SOC_ALERTS.filter((alert) => alert.severity === sevFilter),
    [sevFilter]
  );

  const selectedAlert =
    filteredAlerts.find((a) => a.id === selectedAlertId) ?? filteredAlerts[0] ?? SOC_ALERTS[0];

  const toggleTriaged = (id: string) => {
    setTriagedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="workbench" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00FF9D]">
            Try It Live
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Interactive Security Workbench
          </h2>
        </div>
        <p className="max-w-lg text-[15px] leading-relaxed text-slate-300">
          Check file hashes, test password strength, or walk through sample Wazuh alerts right here in your browser. Everything stays on your device.
        </p>
      </motion.div>

      <Tilt3DCard
        maxTilt={0}
        preserveDepth={false}
        glowColor="rgba(0, 255, 157, 0.1)"
        className="rounded-3xl"
      >
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0D121A] shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#111722] px-4 py-3 sm:px-6">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Security workbench modules">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "hash"}
                onClick={() => setActiveTab("hash")}
                className={`relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === "hash"
                    ? "border-[#00FF9D]/60 text-[#00FF9D]"
                    : "border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white"
                }`}
              >
                {activeTab === "hash" && (
                  <motion.span
                    layoutId="workbench-tab-highlight"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-0 rounded-[11px] bg-[#00FF9D]/10"
                  />
                )}
                <Hash className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Hash &amp; Integrity Verifier</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "entropy"}
                onClick={() => setActiveTab("entropy")}
                className={`relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === "entropy"
                    ? "border-[#38BDF8]/60 text-[#38BDF8]"
                    : "border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white"
                }`}
              >
                {activeTab === "entropy" && (
                  <motion.span
                    layoutId="workbench-tab-highlight"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-0 rounded-[11px] bg-[#38BDF8]/10"
                  />
                )}
                <KeyRound className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">Entropy &amp; Key Generator</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "soc"}
                onClick={() => setActiveTab("soc")}
                className={`relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === "soc"
                    ? "border-purple-400/60 text-purple-300"
                    : "border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white"
                }`}
              >
                {activeTab === "soc" && (
                  <motion.span
                    layoutId="workbench-tab-highlight"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-0 rounded-[11px] bg-purple-500/10"
                  />
                )}
                <ShieldAlert className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">SOC Alert Triage Sim</span>
              </button>
            </div>

            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00FF9D]" />
              100% Client-Side Execution
            </span>
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
            {activeTab === "hash" && (
              <motion.div
                key="tab-hash"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="workbench-hash-input"
                      className="text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Input Payload (Text or Local File)
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-[#38BDF8] transition hover:border-[#38BDF8]/60">
                      <FileUp className="h-3.5 w-3.5" />
                      <span>Choose File</span>
                      <input type="file" onChange={handleFileChange} className="hidden" />
                    </label>
                  </div>

                  {fileError && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 font-mono text-xs text-rose-300">
                      {fileError}
                    </div>
                  )}

                  {fileInfo ? (
                    <div className="flex items-center justify-between rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-3 font-mono text-xs text-[#38BDF8]">
                      <span>File loaded: {fileInfo.name}</span>
                      <button
                        type="button"
                        onClick={() => setFileInfo(null)}
                        className="text-slate-300 underline hover:text-white"
                      >
                        Switch to text
                      </button>
                    </div>
                  ) : (
                    <textarea
                      id="workbench-hash-input"
                      rows={3}
                      maxLength={100000}
                      value={hashInput}
                      onChange={(e) => setHashInput(e.target.value)}
                      placeholder="Type text to compute checksum..."
                      className="w-full rounded-xl border border-slate-800 bg-[#090C12] p-3.5 font-mono text-xs text-slate-200 focus:border-[#00FF9D]/60 focus:outline-none"
                    />
                  )}

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Algorithm
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(["SHA-256", "SHA-512", "SHA-384", "SHA-1", "CRC32"] as HashAlgo[]).map(
                        (item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setAlgo(item)}
                            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                              algo === item
                                ? "border-[#00FF9D]/60 bg-[#00FF9D]/10 text-[#00FF9D]"
                                : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                            }`}
                          >
                            {item}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Computed {algo} Digest
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard.writeText(computedHash);
                          setCopiedHash(true);
                          setTimeout(() => setCopiedHash(false), 1500);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8] hover:underline"
                      >
                        {copiedHash ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{copiedHash ? "Copied" : "Copy digest"}</span>
                      </button>
                    </div>
                    <div className="mt-2 break-all rounded-xl border border-slate-800 bg-[#090C12] p-3.5 font-mono text-xs text-[#00FF9D]">
                      {computedHash}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="expected-hash-input"
                      className="font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Verify Against Expected Checksum
                    </label>
                    <input
                      id="expected-hash-input"
                      type="text"
                      maxLength={256}
                      value={expectedHash}
                      onChange={(e) => setExpectedHash(e.target.value)}
                      placeholder="Paste expected hash to verify integrity..."
                      className="mt-2 w-full rounded-xl border border-slate-800 bg-[#090C12] px-3.5 py-2.5 font-mono text-xs text-slate-200 focus:border-[#38BDF8]/60 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0A0E15] px-4 py-3">
                    <span className="font-mono text-xs text-slate-400">Integrity Verdict</span>
                    {hashMatchState === "match" && (
                      <motion.span
                        key="verdict-match"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#00FF9D]/40 bg-[#00FF9D]/10 px-3 py-1 font-mono text-xs font-semibold text-[#00FF9D]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        MATCH
                      </motion.span>
                    )}
                    {hashMatchState === "mismatch" && (
                      <motion.span
                        key="verdict-mismatch"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 px-3 py-1 font-mono text-xs font-semibold text-rose-400"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        MISMATCH
                      </motion.span>
                    )}
                    {hashMatchState === "idle" && (
                      <span className="font-mono text-xs text-slate-500">Awaiting target hash</span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "entropy" && (
              <motion.div
                key="tab-entropy"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="space-y-4 lg:col-span-6">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="entropy-pw-input"
                      className="font-mono text-xs uppercase tracking-wider text-slate-400"
                    >
                      Test Password or Generate Secret
                    </label>
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard.writeText(pwInput);
                        setCopiedPw(true);
                        setTimeout(() => setCopiedPw(false), 1500);
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#38BDF8] hover:underline"
                    >
                      {copiedPw ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedPw ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <input
                    id="entropy-pw-input"
                    type="text"
                    maxLength={256}
                    value={pwInput}
                    onChange={(e) => setPwInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-800 bg-[#090C12] px-4 py-3 font-mono text-sm text-white focus:border-[#38BDF8]/60 focus:outline-none"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/90 bg-[#0A0E15] p-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-slate-400">Length: {genLength}</span>
                      <input
                        type="range"
                        min={8}
                        max={24}
                        value={genLength}
                        onChange={(e) => setGenLength(Number(e.target.value))}
                        aria-label="Generated password length"
                        className="accent-[#00FF9D]"
                      />
                    </div>

                    <label className="flex items-center gap-2 font-mono text-xs text-slate-300">
                      <input
                        type="checkbox"
                        checked={includeSymbols}
                        onChange={(e) => setIncludeSymbols(e.target.checked)}
                        className="accent-[#00FF9D]"
                      />
                      <span>Symbols</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => setPwInput(generateSecurePassword(genLength, includeSymbols))}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 transition hover:bg-sky-300"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Generate</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-6">
                  <div className="rounded-xl border border-slate-800 bg-[#090C12] p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                        Estimated Entropy
                      </span>
                      <span className={`font-mono text-sm font-semibold ${entropyStats.tier.color}`}>
                        {entropyStats.bits} bits ({entropyStats.tier.label})
                      </span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full transition-all duration-300 ${entropyStats.tier.bar}`}
                        style={{ width: `${entropyStats.tier.pct}%` }}
                      />
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {[
                        { label: "a-z", active: entropyStats.hasLower },
                        { label: "A-Z", active: entropyStats.hasUpper },
                        { label: "0-9", active: entropyStats.hasDigits },
                        { label: "!@#$", active: entropyStats.hasSymbols },
                      ].map((cls) => (
                        <div
                          key={cls.label}
                          className={`rounded-lg border px-3 py-2 text-center font-mono text-xs ${
                            cls.active
                              ? "border-[#00FF9D]/40 bg-[#00FF9D]/10 text-[#00FF9D]"
                              : "border-slate-800 bg-slate-900/50 text-slate-600"
                          }`}
                        >
                          {cls.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "soc" && (
              <motion.div
                key="tab-soc"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Wazuh Alert Queue
                    </span>
                    <div className="flex gap-1.5">
                      {(["ALL", "CRITICAL", "HIGH", "MEDIUM"] as AlertSeverity[]).map((sev) => (
                        <button
                          key={sev}
                          type="button"
                          onClick={() => setSevFilter(sev)}
                          className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold transition ${
                            sevFilter === sev
                              ? "border-[#00FF9D]/60 bg-[#00FF9D]/10 text-[#00FF9D]"
                              : "border-slate-800 bg-slate-900 text-slate-300 hover:text-white"
                          }`}
                        >
                          {sev}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {filteredAlerts.map((alert) => {
                      const isSelected = selectedAlert.id === alert.id;
                      const isResolved = triagedIds.includes(alert.id);
                      return (
                        <button
                          key={alert.id}
                          type="button"
                          onClick={() => setSelectedAlertId(alert.id)}
                          className={`w-full rounded-xl border p-3.5 text-left transition ${
                            isSelected
                              ? "border-[#38BDF8]/60 bg-slate-900/90"
                              : "border-slate-800/80 bg-[#090C12] hover:border-slate-700"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span
                              className={
                                alert.severity === "CRITICAL"
                                  ? "text-rose-400"
                                  : alert.severity === "HIGH"
                                    ? "text-amber-400"
                                    : "text-[#38BDF8]"
                              }
                            >
                              {alert.severity} · {alert.ruleId}
                            </span>
                            <span className="text-slate-400">
                              {isResolved ? "TRIAGED" : alert.timestamp}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-semibold text-white">
                            {alert.title}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-slate-400">
                            {alert.agent}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <motion.div
                  key={selectedAlert.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 rounded-2xl border border-slate-800 bg-[#090C12] p-5 lg:col-span-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#38BDF8]">
                        <Terminal className="h-3.5 w-3.5" />
                        <span>{selectedAlert.mitre}</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-white">
                        {selectedAlert.title}
                      </h3>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => toggleTriaged(selectedAlert.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        triagedIds.includes(selectedAlert.id)
                          ? "border-[#00FF9D]/50 bg-[#00FF9D]/10 text-[#00FF9D]"
                          : "border-slate-700 bg-slate-900 text-slate-100 hover:border-[#00FF9D]/50"
                      }`}
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>
                        {triagedIds.includes(selectedAlert.id)
                          ? "Marked Triaged"
                          : "Mark Triaged"}
                      </span>
                    </motion.button>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Raw Telemetry Event
                    </span>
                    <pre className="mt-1.5 overflow-x-auto rounded-xl border border-slate-800 bg-[#06080D] p-3 font-mono text-xs leading-relaxed text-slate-200">
                      {selectedAlert.rawLog}
                    </pre>
                  </div>

                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Analyst Triage Findings
                    </span>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
                      {selectedAlert.triageNotes.map((note) => (
                        <li key={note}>- {note}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#00FF9D]/25 bg-[#00FF9D]/5 p-3.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#00FF9D]">
                      Recommended Response
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-slate-100">
                      {selectedAlert.recommendedAction}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </div>
      </Tilt3DCard>
    </section>
  );
}
