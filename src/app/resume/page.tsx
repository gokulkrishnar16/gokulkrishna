import type { Metadata } from "next";
import { ResumeView } from "@/components/ResumeView";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${PROFILE.name} | Resume`,
  description: `Printable SOC Analyst & Security Tool Builder resume for ${PROFILE.name}.`,
};

export default function ResumePage() {
  return <ResumeView />;
}
