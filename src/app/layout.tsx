import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} | ${PROFILE.role}`,
  description:
    "Portfolio of Gokul Krishna R: Entry-level SOC Analyst and security tool builder specializing in defensive security, Linux file integrity, and client-side forensics utilities.",
  keywords: [
    "Gokul Krishna R",
    "gokulkrishnar16",
    "SOC Analyst",
    "Cybersecurity Portfolio",
    "Linux Hash Finder",
    "PassForge",
    "Exposure Log",
    "Wazuh SIEM",
  ],
  openGraph: {
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: PROFILE.headline,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | ${PROFILE.role}`,
    description: PROFILE.headline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#090A0F] text-slate-200 selection:bg-[#00FF9D]/20 selection:text-[#00FF9D]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
