import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHero, CTASection } from "@/components/sections";
import { FadeIn } from "@/components/fade-in";
import { AnimatedCounter } from "@/components/animated-counter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "See how Hunter.AI helped businesses reduce manual work by 80%, increase conversions by 45%, and save 120+ hours monthly.",
};

const caseStudies = [
  {
    title: "TechFlow SaaS — Customer Support Automation",
    industry: "SaaS",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=500&fit=crop",
    description:
      "Implemented an AI support agent that handles 70% of customer inquiries automatically, reducing response time from hours to seconds.",
    metrics: [
      { value: 80, suffix: "%", label: "Reduced Manual Work" },
      { value: 90, suffix: "%", label: "Faster Response" },
    ],
  },
  {
    title: "RetailMax — Sales Pipeline Automation",
    industry: "E-commerce",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    description:
      "Built an end-to-end lead generation and qualification system that increased conversion rates and saved the sales team 120+ hours monthly.",
    metrics: [
      { value: 45, suffix: "%", label: "Increased Conversion" },
      { value: 120, suffix: "+", label: "Hours Saved/Month" },
    ],
  },
  {
    title: "HealthFirst — Knowledge Base AI",
    industry: "Healthcare",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
    description:
      "Deployed a RAG-powered knowledge search system that helps medical staff find critical information in seconds instead of minutes.",
    metrics: [
      { value: 75, suffix: "%", label: "Faster Info Retrieval" },
      { value: 60, suffix: "%", label: "Reduced Training Time" },
    ],
  },
  {
    title: "PropTech Solutions — Real Estate Automation",
    industry: "Real Estate",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop",
    description:
      "Automated lead follow-ups, property matching, and client communication for a real estate agency managing 500+ listings.",
    metrics: [
      { value: 55, suffix: "%", label: "More Qualified Leads" },
      { value: 100, suffix: "+", label: "Hours Saved/Month" },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        badge="Case Studies"
        title="Real Results, Real Impact"
        subtitle="Discover how we've helped businesses across industries achieve measurable results with AI automation."
      />

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((study, i) => (
              <FadeIn key={study.title} delay={i * 0.1}>
                <Card className="overflow-hidden glass-card group hover:shadow-2xl transition-all">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-4 left-4">{study.industry}</Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                      {study.title}
                      <ArrowUpRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h3>
                    <p className="text-muted-foreground mb-6">{study.description}</p>
                    <div className="grid grid-cols-2 gap-4">
                      {study.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl bg-primary/5 p-4 text-center"
                        >
                          <div className="text-2xl font-bold text-primary">
                            <AnimatedCounter
                              value={metric.value}
                              suffix={metric.suffix}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Impact at a Glance</h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: 80, suffix: "%", label: "Reduced Manual Work" },
              { value: 45, suffix: "%", label: "Increased Conversion" },
              { value: 120, suffix: "+", label: "Hours Saved Monthly" },
              { value: 90, suffix: "%", label: "Improved Response Time" },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="text-center glass-card rounded-2xl p-8">
                  <div className="text-4xl font-bold text-primary">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
