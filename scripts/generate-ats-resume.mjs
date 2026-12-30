import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const outDir = path.resolve("public");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "Gokul_Krishna_R_Resume.pdf");

const doc = new PDFDocument({
  size: "LETTER",
  margins: { top: 34, bottom: 30, left: 42, right: 42 },
  info: {
    Title: "Gokul Krishna R - SOC Analyst & Cybersecurity Resume",
    Author: "Gokul Krishna R",
    Subject: "ATS-Friendly Cybersecurity & SOC Analyst Resume",
    Keywords:
      "SOC Analyst, Cybersecurity, Wazuh SIEM, Nmap, Burp Suite, Wireshark, Python, Linux, Forensics, TryHackMe",
  },
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

const COLOR_TEXT = "#0F172A";
const COLOR_MUTED = "#475569";
const COLOR_RULE = "#CBD5E1";
const COLOR_LINK = "#1D4ED8";

const PAGE_WIDTH = doc.page.width - doc.page.margins.left - doc.page.margins.right;

function sectionHeader(title) {
  doc.moveDown(0.5);
  doc.font("Helvetica-Bold").fontSize(10.2).fillColor(COLOR_TEXT).text(title.toUpperCase());
  const y = doc.y + 2;
  doc
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.margins.left + PAGE_WIDTH, y)
    .lineWidth(0.8)
    .strokeColor(COLOR_RULE)
    .stroke();
  doc.moveDown(0.35);
}

function addBullet(text) {
  doc
    .font("Helvetica")
    .fontSize(9.2)
    .fillColor(COLOR_TEXT)
    .text(`- ${text}`, {
      indent: 6,
      lineGap: 1.5,
    });
}

function addRoleHeader(title, org, dates) {
  const rowY = doc.y;
  doc
    .font("Helvetica-Bold")
    .fontSize(9.8)
    .fillColor(COLOR_TEXT)
    .text(title, doc.page.margins.left, rowY, { continued: true });
  doc
    .font("Helvetica")
    .fontSize(9.2)
    .fillColor(COLOR_MUTED)
    .text(`  |  ${org}`, { continued: false });
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(COLOR_MUTED)
    .text(dates, doc.page.margins.left, rowY + 0.5, {
      align: "right",
      width: PAGE_WIDTH,
    });
  doc.moveDown(0.15);
}

function addInlineLinks(items, fontSize = 9.1) {
  items.forEach((item, idx) => {
    const isLast = idx === items.length - 1;
    doc
      .font("Helvetica")
      .fontSize(fontSize)
      .fillColor(item.href ? COLOR_LINK : COLOR_MUTED)
      .text(item.label, {
        continued: !isLast,
        link: item.href || undefined,
        underline: Boolean(item.href),
      });
    if (!isLast) {
      doc
        .font("Helvetica")
        .fontSize(fontSize)
        .fillColor(COLOR_MUTED)
        .text("  |  ", {
          continued: true,
          link: undefined,
          underline: false,
        });
    }
  });
}

// Header
doc.font("Helvetica-Bold").fontSize(18).fillColor(COLOR_TEXT).text("GOKUL KRISHNA R");
doc
  .font("Helvetica")
  .fontSize(10.2)
  .fillColor(COLOR_MUTED)
  .text("Entry-Level SOC Analyst | Cybersecurity & Linux Security Tool Builder");
doc.moveDown(0.25);

addInlineLinks(
  [
    { label: "Aluva, Kochi, Kerala, India" },
    { label: "gokulkrishnar20011@outlook.com", href: "mailto:gokulkrishnar20011@outlook.com" },
    { label: "Portfolio", href: "https://gokulkrishnar.vercel.app" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gokul-krishna-r-06a45136a/" },
    { label: "GitHub", href: "https://github.com/gokulkrishnar16" },
    { label: "TryHackMe", href: "https://tryhackme.com/p/GokulKrishnaR" },
    { label: "Linktree", href: "https://linktr.ee/gokulkrishnar" },
  ],
  9.0
);
doc.moveDown(0.25);

// Professional Summary
sectionHeader("Professional Summary");
doc
  .font("Helvetica")
  .fontSize(9.3)
  .fillColor(COLOR_TEXT)
  .text(
    "Entry-level SOC Analyst and security tool developer based in Aluva, Kochi, India. Hands-on experience in Wazuh SIEM log monitoring, vulnerability assessment, network reconnaissance, Python SAST remediation (Bandit), and building offline-first integrity and metadata forensics utilities. B.Sc. in Psychology strengthens analytical triage and human-layer social engineering defense.",
    { lineGap: 1.6 }
  );

// Technical Skills
sectionHeader("Technical Skills");
const skillRows = [
  [
    "Security & Monitoring Tools: ",
    "Wazuh SIEM, Nmap, Burp Suite, Wireshark, Metasploit, Hydra, John the Ripper, Bandit (SAST)",
  ],
  [
    "Security Domains: ",
    "SIEM Log Analysis, Incident Triage, Vulnerability Assessment, Network Recon, Web App Testing, SQLi Prevention, Digital Forensics, Access Control",
  ],
  [
    "Operating Systems & Stack: ",
    "Kali Linux, Ubuntu, Linux (CLI / WSL2), Windows, Python 3.10+, PySide6, JavaScript (ES6), Web Crypto API, HTML5, CSS3",
  ],
];
for (const [label, list] of skillRows) {
  doc
    .font("Helvetica-Bold")
    .fontSize(9.2)
    .fillColor(COLOR_TEXT)
    .text(label, { continued: true, lineGap: 1.4 });
  doc.font("Helvetica").fontSize(9.2).fillColor(COLOR_TEXT).text(list, { lineGap: 1.4 });
}

// Experience
sectionHeader("Experience");
const experiences = [
  {
    title: "Cyber Security Intern",
    org: "CodeAlpha (Remote, India)",
    dates: "June 2026 - July 2026",
    bullets: [
      "Audited vulnerable_code.py and shipped secure_code.py, fixing hardcoded secrets with os.environ.get(), SQL injection with parameterized queries, and error leaks with logging; validated with Bandit SAST.",
      "Delivered a Phishing Awareness Training deck covering email phishing, smishing, vishing, spear phishing, and an interactive quiz.",
    ],
  },
  {
    title: "Remote Cybersecurity Intern",
    org: "Codec Technologies India (Remote)",
    dates: "May 2026 - Present",
    bullets: [
      "Executed vulnerability assessment, reconnaissance, and defensive security operations across Linux environments.",
      "Practiced SOC alert triage, log analysis, and incident investigation workflows.",
    ],
  },
];

for (const exp of experiences) {
  addRoleHeader(exp.title, exp.org, exp.dates);
  for (const b of exp.bullets) addBullet(b);
  doc.moveDown(0.24);
}

// Projects
sectionHeader("Projects");
const projects = [
  {
    title: "Linux Hash Finder (v1.2.0)",
    tech: "Python 3.10+, PySide6, MIT License",
    links: [
      { label: "GitHub Repository", href: "https://github.com/gokulkrishnar16/linux-hash-finder" },
      { label: "Releases (v1.2.0)", href: "https://github.com/gokulkrishnar16/linux-hash-finder/releases" },
    ],
    bullets: [
      "Cross-platform integrity, 3-stage duplicate finder, target-hash search, and hash identification suite (12 algorithms + HMAC) with constant-time verification, symlink-cycle protection, CSV sanitization, and 8 UI languages.",
    ],
  },
  {
    title: "PassForge",
    tech: "HTML5, CSS3, JavaScript ES6, Web Crypto API",
    links: [
      { label: "Live App", href: "https://gokulkrishnar16.github.io/PassForge/" },
      { label: "GitHub Repository", href: "https://github.com/gokulkrishnar16/PassForge" },
    ],
    bullets: [
      "Client-side password generator (8-20 chars) and local credential vault protected by Web Crypto SHA-256 master-password hashing and zero backend transmission.",
    ],
  },
  {
    title: "Exposure Log",
    tech: "HTML5, JavaScript ES6, EXIF.js",
    links: [
      { label: "Live App", href: "https://gokulkrishnar16.github.io/exposure-log/" },
      { label: "GitHub Repository", href: "https://github.com/gokulkrishnar16/exposure-log" },
    ],
    bullets: [
      "100% in-browser image metadata forensics app extracting camera details, timestamps, and GPS coordinates with Maps visualization and zero server uploads.",
    ],
  },
  {
    title: "Personal Wazuh SIEM Lab & CodeAlpha Security Deliverables",
    tech: "Wazuh SIEM, Linux VMs, Python, Bandit",
    links: [
      {
        label: "Secure Coding Repo",
        href: "https://github.com/gokulkrishnar16/CodeAlpha_Secure_Coding_Review",
      },
      {
        label: "Phishing Training Repo",
        href: "https://github.com/gokulkrishnar16/CodeAlapha_Phishing_Awareness_Training",
      },
    ],
    bullets: [
      "Built a Wazuh SIEM home lab on Linux VMs for log ingestion, FIM monitoring, and Tier-1 alert triage alongside CodeAlpha SAST and phishing defense deliverables.",
    ],
  },
];

for (const proj of projects) {
  doc.font("Helvetica-Bold").fontSize(9.6).fillColor(COLOR_TEXT).text(proj.title, { continued: true });
  doc.font("Helvetica").fontSize(8.9).fillColor(COLOR_MUTED).text(`  (${proj.tech})`);
  if (proj.links.length > 0) {
    addInlineLinks(proj.links, 8.8);
  }
  for (const b of proj.bullets) addBullet(b);
  doc.moveDown(0.22);
}

// Certifications & Training
sectionHeader("Certifications & Training");
const certs = [
  "Cyber Security Training: Offenso Hackers Academy (Jul 2025 - Apr 2026) - Nmap, Wireshark, Burp Suite, Hydra, John the Ripper, and Metasploit labs; \"Think Like A Hacker\" technical workshop.",
  "Pre Security Learning Path: TryHackMe - Completed networking, web fundamentals, Linux, and Windows foundations.",
  "Open Source Security Maintainer: Authored 3 offline-first security & forensics utilities on GitHub (Linux Hash Finder, PassForge, Exposure Log).",
];
for (const cert of certs) {
  addBullet(cert);
}

// Education
sectionHeader("Education");
addRoleHeader("B.Sc. in Psychology", "M G University, Kottayam", "August 2019 - May 2022");
addBullet(
  "Completed coursework building structured analytical thinking and behavioral observation applied to SOC triage and social engineering defense."
);

doc.end();

stream.on("finish", () => {
  console.log(`Generated ATS PDF: ${outPath}`);
});
