"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/fade-in";
import { AINetworkBackground, ParticleBackground } from "@/components/background-effects";
import { LucideIcon } from "lucide-react";

export function PageHero({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <section className="relative pt-12 pb-20 overflow-hidden">
      <AINetworkBackground />
      <ParticleBackground />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn className="max-w-3xl mx-auto text-center">
          {badge && (
            <Badge variant="popular" className="mb-6">
              {badge}
            </Badge>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  benefits,
  href,
  delay = 0,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
  href?: string;
  delay?: number;
}) {
  return (
    <FadeIn delay={delay}>
      <Card className="group h-full glass-card hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1">
        <CardHeader>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Icon className="h-6 w-6" />
          </div>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 mb-6">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary shrink-0" />
                {benefit}
              </li>
            ))}
          </ul>
          <Button variant="outline" asChild className="w-full group-hover:border-primary group-hover:text-primary">
            <Link href={href || "/contact"}>
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </FadeIn>
  );
}

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join hundreds of companies already saving time and scaling with AI automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Book Free Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function FAQSection() {
  const faqs = [
    {
      question: "What AI solutions do you offer?",
      answer:
        "We offer custom AI agents, chatbots, workflow automation, RAG systems, LLM applications, CRM integrations, and end-to-end AI SaaS development tailored to your business needs.",
    },
    {
      question: "How long does implementation take?",
      answer:
        "Basic chatbot and automation projects typically take 2-4 weeks. Custom AI agents and enterprise solutions range from 4-12 weeks depending on complexity. We provide a detailed timeline during your free consultation.",
    },
    {
      question: "Do you provide support?",
      answer:
        "Yes! All plans include ongoing support. Starter plans include monthly support, Growth plans include priority support, and Enterprise clients get a dedicated AI team with 24/7 availability.",
    },
    {
      question: "What industries do you serve?",
      answer:
        "We serve e-commerce, SaaS, healthcare, real estate, finance, education, logistics, and manufacturing. Our solutions are customized for each industry's unique requirements and compliance needs.",
    },
  ];

  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about our AI automation services.
          </p>
        </FadeIn>
        <FadeIn delay={0.2} className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={faq.question}
                className="group glass-card rounded-xl p-6 cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <summary className="font-semibold text-lg list-none flex items-center justify-between">
                  {faq.question}
                  <span className="text-primary group-open:rotate-45 transition-transform text-2xl">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-muted-foreground">{faq.answer}</p>
              </motion.details>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
