import type { Metadata } from "next";
import ServicesContent from "./services-content";

export const metadata: Metadata = {
  title: "AI Automation Services",
  description:
    "Professional AI agents, business automation, AI development, and integrations. Custom AI solutions for modern businesses.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
