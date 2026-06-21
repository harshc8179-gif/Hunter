import type { Metadata } from "next";
import {
  ShoppingCart,
  Cloud,
  Heart,
  Building2,
  Landmark,
  GraduationCap,
  Truck,
  Factory,
} from "lucide-react";
import { PageHero, CTASection } from "@/components/sections";
import { FadeIn } from "@/components/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "AI automation solutions for e-commerce, SaaS, healthcare, real estate, finance, education, logistics, and manufacturing.",
};

const industries: {
  icon: LucideIcon;
  title: string;
  description: string;
  useCases: string[];
}[] = [
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Automate inventory, customer support, and marketing for online stores.",
    useCases: ["Order processing", "Review management", "Cart recovery"],
  },
  {
    icon: Cloud,
    title: "SaaS",
    description: "Scale customer success, onboarding, and support with AI agents.",
    useCases: ["User onboarding", "Churn prediction", "Support automation"],
  },
  {
    icon: Heart,
    title: "Healthcare",
    description: "HIPAA-aware AI for patient communication and knowledge management.",
    useCases: ["Patient scheduling", "Knowledge search", "Claims processing"],
  },
  {
    icon: Building2,
    title: "Real Estate",
    description: "Automate lead follow-ups, property matching, and client communication.",
    useCases: ["Lead nurturing", "Property matching", "Document automation"],
  },
  {
    icon: Landmark,
    title: "Finance",
    description: "Intelligent automation for compliance, reporting, and client services.",
    useCases: ["Report generation", "Compliance checks", "Client onboarding"],
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "AI tutors, automated grading, and personalized learning paths.",
    useCases: ["AI tutoring", "Auto grading", "Student support"],
  },
  {
    icon: Truck,
    title: "Logistics",
    description: "Optimize routing, tracking, and supply chain communication.",
    useCases: ["Route optimization", "Shipment tracking", "Inventory alerts"],
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Predictive maintenance, quality control, and process automation.",
    useCases: ["Quality control", "Maintenance alerts", "Process optimization"],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        badge="Industries"
        title="AI Solutions for Every Industry"
        subtitle="We bring deep industry expertise to every AI automation project, ensuring solutions that fit your unique needs."
      />

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, i) => (
              <FadeIn key={industry.title} delay={i * 0.08}>
                <Card className="h-full glass-card hover:shadow-xl hover:-translate-y-1 transition-all group">
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-2 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <industry.icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{industry.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {industry.description}
                    </p>
                    <ul className="space-y-1">
                      {industry.useCases.map((useCase) => (
                        <li
                          key={useCase}
                          className="text-xs text-muted-foreground flex items-center gap-2"
                        >
                          <span className="h-1 w-1 rounded-full bg-primary" />
                          {useCase}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
