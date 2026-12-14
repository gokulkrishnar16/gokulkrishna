export interface ProjectLink {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface ProjectItem {
  id: string;
  caseNumber: string;
  title: string;
  subtitle: string;
  tier: "flagship" | "lab";
  status: string;
  accent: "emerald" | "cyan" | "purple";
  summary: string;
  tags: string[];
  highlights: string[];
  securityNotes: string[];
  metrics: { label: string; value: string }[];
  links: ProjectLink[];
}

export interface SkillItem {
  name: string;
  category: "tools" | "domains" | "os" | "dev";
  detail: string;
  accent: "emerald" | "cyan" | "purple" | "orange";
}

export interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  type: "internship" | "training" | "education";
  bullets: string[];
}

export const PROFILE = {
  name: "Gokul Krishna R",
  handle: "gokulkrishnar16",
  role: "SOC Analyst & Linux Security Tool Builder",
  headline: "Defensive security, incident triage, and offline-first forensics tools.",
  bio: "Entry-level SOC Analyst and security tool developer based in Aluva, Kochi, India. I build privacy-first integrity, cryptography, and metadata forensics utilities while practicing vulnerability assessment, log monitoring, and secure coding across Linux environments.",
  psychologyNote:
    "My B.Sc. in Psychology adds an analytical, human-factor lens to incident investigation, social engineering defense, and alert triage.",
  location: "Aluva, Kochi, Kerala, India",
  availability: "Open to SOC Analyst & Cybersecurity roles",
  email: "gokulkrishnar20011@outlook.com",
  github: "https://github.com/gokulkrishnar16",
  linkedin: "https://www.linkedin.com/in/gokul-krishna-r-06a45136a/",
  linktree: "https://linktr.ee/gokulkrishnar",
  quote: {
    text: "Security is not a product, but a process.",
    author: "Bruce Schneier",
  },
  focusAreas: [
    "Defensive Security, Log Analysis & Incident Triage",
    "Linux File Integrity & Metadata Forensics Utilities",
    "Vulnerability Assessment, Recon & Secure Coding",
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "linux-hash-finder",
    caseNumber: "TOOL-01",
    title: "Linux Hash Finder",
    subtitle: "Cross-Platform File Integrity & Hash Analysis Suite",
    tier: "flagship",
    status: "v1.x RELEASE",
    accent: "emerald",
    summary:
      "Desktop security and forensics suite built with Python and PySide6 for Linux, Windows, and WSL2. Designed for 100% offline checksum verification, directory hash hunting, duplicate detection, and hash identification.",
    tags: ["Python 3.10+", "PySide6", "Desktop GUI", "MIT License", "Offline-First"],
    highlights: [
      "Supports 12 cryptographic and checksum algorithms: MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512, SHA3-256, SHA3-512, BLAKE2b, BLAKE2s, CRC32, and NTLM.",
      "Bundles 4 core tools: File/text checksum verifier, target-hash directory search, 3-stage duplicate finder, and unknown hash identifier with wordlist lookup.",
      "Engineered with zero telemetry, constant-time digest verification (hmac.compare_digest), safe OS Trash cleanup, and symlink-cycle protection.",
    ],
    securityNotes: [
      "Constant-time comparison via hmac.compare_digest prevents timing side-channel discrepancies during verification.",
      "Symlink-cycle guard protects recursive directory walks from infinite traversal loops.",
      "Runs completely air-gapped with zero outbound network requests or telemetry.",
    ],
    metrics: [
      { label: "Algorithms", value: "12" },
      { label: "Core Modules", value: "4" },
      { label: "Telemetry", value: "0%" },
    ],
    links: [
      {
        label: "GitHub Repo",
        href: "https://github.com/gokulkrishnar16/linux-hash-finder",
        variant: "secondary",
      },
      {
        label: "Download Releases",
        href: "https://github.com/gokulkrishnar16/linux-hash-finder/releases",
        variant: "primary",
      },
    ],
  },
  {
    id: "passforge",
    caseNumber: "TOOL-02",
    title: "PassForge",
    subtitle: "Client-Side Password Generator & Local Vault",
    tier: "flagship",
    status: "LIVE APP",
    accent: "cyan",
    summary:
      "Browser-based credential generator and local password history vault powered by the native Web Crypto API, eliminating server-side exposure.",
    tags: ["HTML5", "CSS3", "JavaScript ES6", "Web Crypto API", "SHA-256"],
    highlights: [
      "Generates customizable credentials (8-20 characters) across selectable character classes with a real-time password strength indicator.",
      "Protects saved password history locally using Web Crypto SHA-256 hashing paired with browser localStorage.",
      "Includes dark/light theme switching and adjustable typography controls for accessibility.",
    ],
    securityNotes: [
      "Relies on browser Web Crypto primitives rather than external third-party APIs.",
      "Zero backend storage: credentials and master-password hashes never leave the client device.",
      "Client-side input validation enforces policy constraints against weak combinations.",
    ],
    metrics: [
      { label: "Crypto Engine", value: "Web Crypto" },
      { label: "Key Length", value: "8-20 chars" },
      { label: "Backend Calls", value: "None" },
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://gokulkrishnar16.github.io/PassForge/",
        variant: "primary",
      },
      {
        label: "Source Code",
        href: "https://github.com/gokulkrishnar16/PassForge",
        variant: "secondary",
      },
    ],
  },
  {
    id: "exposure-log",
    caseNumber: "TOOL-03",
    title: "Exposure Log",
    subtitle: "In-Browser EXIF & Geolocation Forensics",
    tier: "flagship",
    status: "LIVE APP",
    accent: "purple",
    summary:
      "Privacy-first digital forensics web app that inspects what hidden metadata a photograph leaks before it is shared publicly.",
    tags: ["HTML5", "JavaScript ES6", "EXIF.js", "Digital Forensics", "100% Local"],
    highlights: [
      "Extracts embedded camera model, capture timestamps, ISO, aperture, shutter speed, and file dimensions.",
      "Parses embedded GPS coordinates and altitude with interactive Maps location visualization.",
      "Executes 100% inside the browser with zero image uploads for instant privacy auditing.",
    ],
    securityNotes: [
      "Files are parsed strictly in-memory via client-side JavaScript without uploading sensitive photos to a server.",
      "Helps users and OSINT learners verify metadata exposure (device fingerprinting and physical location leaks).",
    ],
    metrics: [
      { label: "Execution", value: "In-Browser" },
      { label: "Uploads", value: "Zero" },
      { label: "Focus", value: "EXIF & GPS" },
    ],
    links: [
      {
        label: "Live Demo",
        href: "https://gokulkrishnar16.github.io/exposure-log/",
        variant: "primary",
      },
      {
        label: "Source Code",
        href: "https://github.com/gokulkrishnar16/exposure-log",
        variant: "secondary",
      },
    ],
  },
  {
    id: "wazuh-siem-lab",
    caseNumber: "CASE-01",
    title: "Personal SIEM & Log Monitoring Lab",
    subtitle: "Wazuh SIEM Home Lab & Linux Telemetry",
    tier: "lab",
    status: "HOME LAB",
    accent: "emerald",
    summary:
      "Self-built defensive security lab integrating Linux virtual machines with Wazuh SIEM to practice log ingestion, rule matching, and SOC alert triage.",
    tags: ["Wazuh", "Linux VMs", "Log Analysis", "SOC Workflows"],
    highlights: [
      "Deployed Wazuh SIEM components alongside Linux endpoints inside a controlled virtual lab.",
      "Configured host log collection, integrity monitoring, and security alert dashboards.",
      "Practiced threat detection correlation and triage workflows mirroring Tier-1 SOC operations.",
    ],
    securityNotes: [
      "Simulated suspicious authentication events and system changes to observe Wazuh alert severity levels and rule triggers.",
    ],
    metrics: [
      { label: "Platform", value: "Wazuh SIEM" },
      { label: "Endpoints", value: "Linux VMs" },
      { label: "Scope", value: "Blue Team" },
    ],
    links: [],
  },
  {
    id: "secure-coding-review",
    caseNumber: "CASE-02",
    title: "Secure Coding Review",
    subtitle: "CodeAlpha Internship · Python SAST Remediation",
    tier: "lab",
    status: "AUDITED",
    accent: "cyan",
    summary:
      "Security audit of a vulnerable Python backend (vulnerable_code.py) refactored into a hardened production pattern (secure_code.py) validated with Bandit.",
    tags: ["Python", "Bandit SAST", "SQLi Prevention", "Secrets Management"],
    highlights: [
      "Eliminated hardcoded credentials by migrating secrets to environment variables.",
      "Remediated SQL injection vectors by replacing string-concatenated queries with parameterized statements.",
      "Replaced raw exception traces with internal logging and generic user-facing errors, then validated with Bandit.",
    ],
    securityNotes: [
      "Before/after comparison preserved in GitHub so reviewers can trace each vulnerability fix line by line.",
    ],
    metrics: [
      { label: "Scanner", value: "Bandit SAST" },
      { label: "Language", value: "Python" },
      { label: "Vulns Fixed", value: "3 Classes" },
    ],
    links: [
      {
        label: "View Repository",
        href: "https://github.com/gokulkrishnar16/CodeAlpha_Secure_Coding_Review",
        variant: "secondary",
      },
    ],
  },
  {
    id: "phishing-awareness-training",
    caseNumber: "CASE-03",
    title: "Phishing Awareness Training",
    subtitle: "CodeAlpha Internship · Social Engineering Defense",
    tier: "lab",
    status: "DELIVERED",
    accent: "purple",
    summary:
      "Structured security awareness deck and interactive quiz covering the full phishing lifecycle, attack vectors, and human-layer defense.",
    tags: ["Security Awareness", "Social Engineering", "Phishing Lifecycle", "Quiz"],
    highlights: [
      "Breaks down email phishing, smishing, vishing, and spear phishing with real-world indicators.",
      "Demonstrates practical header/URL inspection techniques and incident reporting steps.",
      "Includes an interactive assessment quiz to reinforce detection habits.",
    ],
    securityNotes: [
      "Bridges technical indicators (spoofed domains, urgency cues) with behavioral psychology concepts.",
    ],
    metrics: [
      { label: "Vectors", value: "4 Types" },
      { label: "Format", value: "Deck + Quiz" },
      { label: "Focus", value: "Human Layer" },
    ],
    links: [
      {
        label: "View Repository",
        href: "https://github.com/gokulkrishnar16/CodeAlapha_Phishing_Awareness_Training",
        variant: "secondary",
      },
    ],
  },
];

export const SKILLS: SkillItem[] = [
  // Security Tools
  { name: "Wazuh SIEM", category: "tools", detail: "Log collection & alert triage", accent: "emerald" },
  { name: "Nmap", category: "tools", detail: "Network recon & port enumeration", accent: "emerald" },
  { name: "Burp Suite", category: "tools", detail: "Web traffic interception & testing", accent: "orange" },
  { name: "Wireshark", category: "tools", detail: "Packet capture & protocol inspection", accent: "cyan" },
  { name: "Metasploit", category: "tools", detail: "Exploit validation in lab environments", accent: "cyan" },
  { name: "Hydra", category: "tools", detail: "Authentication & credential testing", accent: "emerald" },
  { name: "John the Ripper", category: "tools", detail: "Password strength & hash auditing", accent: "purple" },
  { name: "Bandit", category: "tools", detail: "Python static application security testing", accent: "cyan" },

  // Core Domains
  { name: "Vulnerability Assessment", category: "domains", detail: "Identifying & prioritizing exposure", accent: "emerald" },
  { name: "SIEM & Log Monitoring", category: "domains", detail: "Alert analysis & SOC triage", accent: "emerald" },
  { name: "Network Reconnaissance", category: "domains", detail: "Host discovery & service mapping", accent: "cyan" },
  { name: "Web App Testing", category: "domains", detail: "SQLi, auth flaws & input validation", accent: "cyan" },
  { name: "Digital Forensics", category: "domains", detail: "File hashing & EXIF metadata inspection", accent: "purple" },
  { name: "Password Auditing", category: "domains", detail: "Hash identification & entropy policies", accent: "purple" },
  { name: "Access Control & Auth", category: "domains", detail: "Hardening credentials & privilege paths", accent: "emerald" },
  { name: "CTF Challenges", category: "domains", detail: "Hands-on offensive & defensive puzzles", accent: "cyan" },

  // OS & Platforms
  { name: "Kali Linux", category: "os", detail: "Primary security testing environment", accent: "cyan" },
  { name: "Ubuntu", category: "os", detail: "Server hardening & lab workloads", accent: "orange" },
  { name: "Linux (General / WSL2)", category: "os", detail: "CLI administration & file integrity", accent: "emerald" },
  { name: "Windows", category: "os", detail: "Cross-platform testing & endpoint awareness", accent: "cyan" },

  // Code & Crypto
  { name: "Python 3.10+", category: "dev", detail: "Security utilities & SAST remediation", accent: "cyan" },
  { name: "PySide6", category: "dev", detail: "Cross-platform desktop security GUIs", accent: "emerald" },
  { name: "JavaScript (ES6)", category: "dev", detail: "Client-side forensics & web apps", accent: "cyan" },
  { name: "Web Crypto API", category: "dev", detail: "In-browser SHA-256 & local vaulting", accent: "purple" },
  { name: "HTML5 & CSS3", category: "dev", detail: "Accessible responsive security interfaces", accent: "orange" },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "Jun 2026 - Jul 2026",
    title: "Cyber Security Intern",
    org: "CodeAlpha · Remote, India",
    type: "internship",
    bullets: [
      "Audited a vulnerable Python backend and shipped a refactored secure version fixing hardcoded credentials, SQL injection, and error information disclosure.",
      "Validated remediations using Bandit static application security testing (SAST).",
      "Created a Phishing Awareness Training presentation covering attack lifecycles, social engineering vectors, and an interactive quiz.",
    ],
  },
  {
    period: "May 2026 - Present",
    title: "Remote Cybersecurity Intern",
    org: "Codec Technologies India · Remote",
    type: "internship",
    bullets: [
      "Executing practical security assessment, vulnerability analysis, and reconnaissance assignments in Linux environments.",
      "Strengthening operational workflows across SOC monitoring, incident triage, and defensive security practices.",
    ],
  },
  {
    period: "Jul 2025 - Apr 2026",
    title: "Cyber Security Training",
    org: "Offenso Hackers Academy",
    type: "training",
    bullets: [
      "Hands-on labs with Nmap, Wireshark, Burp Suite, Hydra, John the Ripper, and Metasploit.",
      "Completed the TryHackMe Pre Security Learning Path.",
      'Attended "Think Like A Hacker" and "Steganography vs Cryptography: The Battle of Secret Keepers" webinars.',
    ],
  },
  {
    period: "Aug 2019 - May 2022",
    title: "B.Sc. in Psychology",
    org: "M G University, Kottayam",
    type: "education",
    bullets: [
      "Completed coursework building structured analytical thinking, behavioral observation, and human-factor reasoning applied to social engineering defense and incident analysis.",
    ],
  },
];

export const CERTIFICATIONS_AND_HIGHLIGHTS = [
  "Completed Pre Security Learning Path on TryHackMe",
  'Attended "Think Like A Hacker" webinar at Offenso Hackers Academy',
  'Attended "Steganography vs Cryptography" webinar at Offenso Hackers Academy',
  "Maintainer of 3 open-source offline-first security & forensics utilities on GitHub",
];
