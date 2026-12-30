export interface ProjectLink {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface ProjectScreenshot {
  label: string;
  src: string;
}

export interface ProjectCodeDiff {
  beforeLabel: string;
  afterLabel: string;
  beforeCode: string;
  afterCode: string;
  fixes: string[];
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
  screenshots?: ProjectScreenshot[];
  codeDiff?: ProjectCodeDiff;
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

export interface CertificateItem {
  id: string;
  badge: string;
  title: string;
  issuer: string;
  issueDate: string;
  period?: string;
  credentialId?: string;
  signatories?: string;
  accent: "emerald" | "cyan" | "purple";
  summary: string;
  skills: string[];
  pdfPath: string;
  downloadName: string;
}

export const PROFILE = {
  name: "Gokul Krishna R",
  handle: "gokulkrishnar16",
  role: "SOC Analyst & Linux Security Tool Builder",
  headline: "Defensive security, incident triage, and offline-first forensics tools.",
  portfolioIntro:
    "Hi, I'm Gokul. I studied Psychology before moving into cybersecurity, which got me hooked on how attackers exploit human habits and how defenders spot them in the logs.",
  portfolioStory:
    "Most days I'm in a Linux terminal practicing SOC investigations, working through TryHackMe rooms, or building small offline tools for file hashing, password storage, and photo metadata checks.",
  bio: "Entry-level SOC Analyst and security tool developer based in Aluva, Kochi, India. I build privacy-first integrity, cryptography, and metadata forensics utilities while practicing vulnerability assessment, log monitoring, and secure coding across Linux environments.",
  resumeSummary:
    "Entry-level SOC Analyst and security tool developer based in Aluva, Kochi, India. Hands-on experience in Wazuh SIEM log monitoring, vulnerability assessment, network reconnaissance, Python SAST remediation (Bandit), and building offline-first integrity and metadata forensics utilities. B.Sc. in Psychology strengthens analytical triage and human-layer social engineering defense.",
  psychologyNote:
    "My B.Sc. in Psychology adds an analytical, human-factor lens to incident investigation, social engineering defense, and alert triage.",
  location: "Aluva, Kochi, Kerala, India",
  availability: "Open to SOC Analyst & Cybersecurity roles",
  email: "gokulkrishnar20011@outlook.com",
  github: "https://github.com/gokulkrishnar16",
  linkedin: "https://www.linkedin.com/in/gokul-krishna-r-06a45136a/",
  tryhackme: "https://tryhackme.com/p/GokulKrishnaR",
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
    status: "v1.2.0 RELEASE",
    accent: "emerald",
    summary:
      "Desktop security and forensics suite built with Python and PySide6 for Linux, Windows, and WSL2. Designed for 100% offline checksum verification, directory hash hunting, duplicate detection, and hash identification.",
    tags: ["Python 3.10+", "PySide6", "Desktop GUI", "MIT License", "Offline-First"],
    highlights: [
      "Supports 12 algorithms (MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512, SHA3-256, SHA3-512, BLAKE2b, BLAKE2s, CRC32, NTLM) plus HMAC-* verification.",
      "Bundles 4 core tools: File/text checksum verifier, target-hash directory search, 3-stage duplicate finder, and unknown hash identifier with wordlist lookup.",
      "Ships standalone v1.2.0 executables for Windows & Linux with SHA256SUMS.txt, SLSA build provenance, and 8 UI languages including RTL Arabic.",
    ],
    securityNotes: [
      "Constant-time comparison via hmac.compare_digest prevents timing side-channel discrepancies during verification.",
      "CSV exports neutralize spreadsheet formula-injection prefixes (=, +, -, @) and directory scans guard against symlink cycles.",
      "Duplicate cleanup moves files safely to the OS Trash / Recycle Bin without dereferencing symlinks.",
    ],
    metrics: [
      { label: "Release", value: "v1.2.0" },
      { label: "Core Modules", value: "4" },
      { label: "Languages", value: "8 UI" },
    ],
    screenshots: [
      {
        label: "Hash Calculator",
        src: "https://raw.githubusercontent.com/gokulkrishnar16/linux-hash-finder/main/docs/screenshots/calculator.png",
      },
      {
        label: "Find by Hash",
        src: "https://raw.githubusercontent.com/gokulkrishnar16/linux-hash-finder/main/docs/screenshots/search.png",
      },
      {
        label: "Duplicate Finder",
        src: "https://raw.githubusercontent.com/gokulkrishnar16/linux-hash-finder/main/docs/screenshots/duplicates.png",
      },
      {
        label: "Hash Identifier",
        src: "https://raw.githubusercontent.com/gokulkrishnar16/linux-hash-finder/main/docs/screenshots/identifier.png",
      },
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
    codeDiff: {
      beforeLabel: "vulnerable_code.py",
      afterLabel: "secure_code.py",
      beforeCode: `import sqlite3

SECRET_KEY = "codealpha_internship_super_secret_key"

def fetch_user_profile(username, user_id):
    try:
        conn = sqlite3.connect('app_database.db')
        cursor = conn.cursor()
        query = f"SELECT * FROM users WHERE id = {user_id} AND name = '{username}'"
        cursor.execute(query)
        return cursor.fetchall()
    except Exception as error:
        return f"Database failed with error: {str(error)}"`,
      afterCode: `import os, sqlite3, logging

SECRET_KEY = os.environ.get("APP_SECRET_KEY")
logger = logging.getLogger(__name__)

def fetch_user_profile_secure(username, user_id):
    try:
        safe_id = int(user_id)
    except (ValueError, TypeError):
        return "Invalid input format provided.", 400
    try:
        conn = sqlite3.connect('app_database.db')
        cursor = conn.cursor()
        query = "SELECT * FROM users WHERE id = ? AND name = ?"
        cursor.execute(query, (safe_id, username))
        return cursor.fetchall()
    except sqlite3.Error as database_error:
        logger.error(f"Database error details: {database_error}")
        return "A database error occurred. Please try again later.", 500`,
      fixes: [
        "Moved hardcoded SECRET_KEY into os.environ.get(\"APP_SECRET_KEY\").",
        "Added strict integer validation and parameterized SQLite placeholders (?).",
        "Replaced raw stack/DB exception text with internal logging and generic HTTP 500 response.",
      ],
    },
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
      "Hands-on labs with Nmap, Wireshark, Burp Suite, Hydra, John the Ripper, and Metasploit covering network, web, Active Directory, and SIEM workflows.",
      'Attended "Think Like A Hacker" technical workshop at Offenso Hackers Academy.',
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

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "offenso-ocsp",
    badge: "CERTIFICATION · OCSP",
    title: "Offenso Certified Security Professional",
    issuer: "Offenso Hackers Academy",
    issueDate: "11/04/2026",
    credentialId: "OHAOCSA0135",
    signatories: "Abhijith UK (CLO) · Farhan Bin Fazil (CEO)",
    accent: "emerald",
    summary:
      "Completed all course and practical assessment requirements covering Network, Web Application, Wireless, Android, Active Directory Penetration Testing, Microsoft, SIEM, SOC, and Reporting.",
    skills: [
      "Network & Web Pentesting",
      "Active Directory",
      "Wireless & Android",
      "SIEM & SOC",
      "Reporting",
    ],
    pdfPath: "/certificates/offenso-ocsp-OHAOCSA0135.pdf",
    downloadName: "Gokul_Krishna_R_OCSP_OHAOCSA0135.pdf",
  },
  {
    id: "codealpha-internship",
    badge: "INTERNSHIP COMPLETION",
    title: "Cyber Security Virtual Internship Program",
    issuer: "CodeAlpha (MSME Recognized)",
    issueDate: "21/07/2026",
    period: "20 Jun 2026 - 20 Jul 2026",
    credentialId: "CA/DF1/154416",
    signatories: "Swati Sri (CEO & Founder)",
    accent: "cyan",
    summary:
      "Completed the CodeAlpha Virtual Internship Program in Cyber Security, delivering Python SAST code remediation and phishing awareness training.",
    skills: [
      "Secure Coding Review",
      "Bandit SAST",
      "SQLi & Secrets Fix",
      "Phishing Defense",
    ],
    pdfPath: "/certificates/codealpha-cybersecurity-internship.pdf",
    downloadName: "Gokul_Krishna_R_CodeAlpha_Certificate.pdf",
  },
  {
    id: "tryhackme-pre-security",
    badge: "LEARNING PATH · THM",
    title: "Pre Security Learning Path",
    issuer: "TryHackMe",
    issueDate: "16/02/2026",
    period: "7 hours 38 minutes",
    credentialId: "THM-RSSFLK0LNG",
    signatories: "Ben Spring (CEO) · Ashu Savani (CTO)",
    accent: "emerald",
    summary:
      "Completed TryHackMe's Pre Security Learning Path covering networking fundamentals, how the web works, Linux basics, and Windows fundamentals.",
    skills: ["Networking Fundamentals", "Web Basics", "Linux Fundamentals", "Windows Basics"],
    pdfPath: "/certificates/tryhackme-pre-security-THM-RSSFLK0LNG.pdf",
    downloadName: "Gokul_Krishna_R_TryHackMe_Pre_Security_THM-RSSFLK0LNG.pdf",
  },
  {
    id: "kerala-police-cyber-first-responder",
    badge: "CYBER DIVISION · CLiCK",
    title: "Cyber First Responder",
    issuer: "Kerala Police",
    issueDate: "Verified",
    credentialId: "87713000033726379",
    signatories: "ADGP Cyber Operations · DGP & State Police Chief",
    accent: "cyan",
    summary:
      "Recognized as a Cyber First Responder under Kerala Police's Community-Led Initiative for Cyber Resilient Keralam (CLiCK), affirming awareness and responsible digital safety practices.",
    skills: ["Cyber Safety", "Cyber Hygiene", "First Responder Awareness", "Digital Responsibility"],
    pdfPath: "/certificates/kerala-police-cyber-first-responder.pdf",
    downloadName: "Gokul_Krishna_R_Kerala_Police_Cyber_First_Responder.pdf",
  },
];

export const CERTIFICATIONS_AND_HIGHLIGHTS = [
  "Completed Pre Security Learning Path on TryHackMe (Networking, Web Basics, Linux & Windows fundamentals)",
  "Maintainer of 3 open-source offline-first security and forensics utilities on GitHub (Linux Hash Finder, PassForge, Exposure Log)",
];
