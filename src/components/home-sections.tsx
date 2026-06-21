"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bot,
  Workflow,
  Code2,
  Plug,
  ArrowRight,
  Star,
  TrendingUp,
  Clock,
  Users,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/fade-in";
import { AnimatedCounter } from "@/components/animated-counter";
import { AINetworkBackground, ParticleBackground } from "@/components/background-effects";
import { ServiceCard, FAQSection, CTASection } from "@/components/sections";
import { TrustFloatingBar } from "@/components/trust-floating-bar";

const stats = [
  { value: 80, suffix: "%", label: "Reduced Manual Work" },
  { value: 45, suffix: "%", label: "Increased Conversion" },
  { value: 120, suffix: "+", label: "Hours Saved Monthly" },
  { value: 90, suffix: "%", label: "Faster Response Time" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    company: "TechFlow India",
    role: "CEO",
    content:
      "Hunter.AI transformed our customer support. Our AI agent handles 70% of inquiries automatically, and our team can focus on complex issues.",
    rating: 5,
    avatar: "/testimonials/priya-sharma.jpg",
  },
  {
    name: "Arjun Mehta",
    company: "RetailMax India",
    role: "Operations Director",
    content:
      "The workflow automation they built saved us 120+ hours per month. ROI was visible within the first quarter. Absolutely game-changing.",
    rating: 5,
    avatar: "/testimonials/arjun-mehta.jpg",
  },
  {
    name: "Emily Rodriguez",
    company: "HealthFirst",
    role: "CTO",
    content:
      "Their RAG system for our knowledge base is incredible. Staff find answers in seconds instead of digging through documents for hours.",
    rating: 5,
    avatar: "/testimonials/emily-rodriguez.jpg",
  },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-6.5rem)] flex items-center overflow-hidden">
      <AINetworkBackground />
      <ParticleBackground />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="popular" className="mb-6">
              AI & Automation Agency
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              AI Solutions That{" "}
              <span className="text-gradient">Work While You Sleep</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              We help businesses automate repetitive tasks, generate leads, improve
              customer support, and scale operations using cutting-edge AI and
              automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href="/contact">
                  Book Free Consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, i) => (
              <div key={stat.label} className="glass-card rounded-2xl p-6">
                <div className="text-3xl sm:text-4xl font-bold text-primary">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={2 + i * 0.2}
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ServicesPreview() {
  const services = [
    {
      icon: Bot,
      title: "AI Agents",
      description: "Custom AI assistants that handle tasks 24/7 with human-like intelligence.",
      benefits: ["Custom AI Assistants", "AI Chatbots", "Knowledge Base Bots"],
    },
    {
      icon: Workflow,
      title: "Business Automation",
      description: "Streamline operations with intelligent workflow automation.",
      benefits: ["Workflow Automation", "CRM Automation", "Email Automation"],
    },
    {
      icon: Code2,
      title: "AI Development",
      description: "Build powerful AI applications tailored to your business.",
      benefits: ["RAG Systems", "LLM Applications", "AI SaaS Development"],
    },
    {
      icon: Plug,
      title: "Integrations",
      description: "Connect your tools with seamless AI-powered integrations.",
      benefits: ["OpenAI & Claude", "n8n & Zapier", "HubSpot & Salesforce"],
    },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AI and automation solutions designed to transform how
            your business operates.
          </p>
        </FadeIn>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} delay={i * 0.1} href="/services" />
          ))}
        </div>
        <FadeIn className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/services">
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const reasons = [
    {
      icon: TrendingUp,
      title: "Proven ROI",
      description: "Average 300% return on investment within the first 6 months.",
    },
    {
      icon: Clock,
      title: "Fast Implementation",
      description: "Go live in weeks, not months. We move at startup speed.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "AI engineers, automation specialists, and strategists on every project.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 compliant practices with data privacy at the core.",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Hunter.AI</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We combine cutting-edge technology with business expertise to deliver
            results that matter.
          </p>
        </FadeIn>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <FadeIn key={reason.title} delay={i * 0.1}>
              <Card className="text-center h-full glass-card border-0">
                <CardContent className="pt-8 pb-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
                    <reason.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See what our clients say about transforming their businesses with AI.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <FadeIn key={testimonial.name} delay={i * 0.15}>
              <Card className="h-full glass-card">
                <CardContent className="pt-8">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full object-cover ring-2 ring-border shrink-0"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePageContent() {
  return (
    <>
      <HeroSection />
      <TrustFloatingBar />
      <ServicesPreview />
      <WhyChooseUs />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
