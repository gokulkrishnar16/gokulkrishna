import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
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
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#090A0F] text-slate-100 antialiased selection:bg-[#00FF9D]/20 selection:text-[#00FF9D]">
        {children}
      </body>
    </html>
  );
}
