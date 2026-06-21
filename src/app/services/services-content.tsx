"use client";

import {
  Bot,
  Workflow,
  Code2,
  Plug,
  MessageSquare,
  Database,
  HeadphonesIcon,
  Mail,
  Users,
  Brain,
  LayoutDashboard,
  Cloud,
} from "lucide-react";
import { PageHero, ServiceCard, CTASection } from "@/components/sections";

const serviceCategories = [
  {
    id: "ai-agents",
    title: "AI Agents",
    services: [
      {
        icon: Bot,
        title: "Custom AI Assistants",
        description:
          "Tailored AI assistants that understand your business, handle complex tasks, and integrate with your existing tools.",
        benefits: [
          "24/7 intelligent assistance",
          "Custom training on your data",
          "Multi-channel deployment",
        ],
      },
      {
        icon: MessageSquare,
        title: "AI Chatbots",
        description:
          "Engaging chatbots that qualify leads, answer questions, and guide customers through your sales funnel.",
        benefits: [
          "Natural conversations",
          "Lead qualification",
          "CRM integration",
        ],
      },
      {
        icon: Database,
        title: "Knowledge Base Bots",
        description:
          "AI-powered search across your documentation, SOPs, and knowledge bases for instant accurate answers.",
        benefits: [
          "RAG-powered search",
          "Source citations",
          "Always up-to-date",
        ],
      },
      {
        icon: HeadphonesIcon,
        title: "Customer Support Agents",
        description:
          "AI agents that resolve tickets, escalate when needed, and maintain your brand voice across all channels.",
        benefits: [
          "90% faster response",
          "Smart escalation",
          "Multi-language support",
        ],
      },
    ],
  },
  {
    id: "automation",
    title: "Business Automation",
    services: [
      {
        icon: Workflow,
        title: "Workflow Automation",
        description:
          "Automate repetitive business processes from data entry to approval workflows with intelligent triggers.",
        benefits: [
          "No-code & custom flows",
          "Error reduction",
          "Real-time monitoring",
        ],
      },
      {
        icon: Users,
        title: "CRM Automation",
        description:
          "Automate lead scoring, follow-ups, data enrichment, and pipeline management in your CRM.",
        benefits: [
          "Auto lead scoring",
          "Smart follow-ups",
          "Data enrichment",
        ],
      },
      {
        icon: Mail,
        title: "Email Automation",
        description:
          "Personalized email sequences powered by AI that adapt based on recipient behavior and engagement.",
        benefits: [
          "AI personalization",
          "Behavior triggers",
          "A/B testing",
        ],
      },
      {
        icon: Users,
        title: "Lead Management",
        description:
          "End-to-end lead capture, qualification, routing, and nurturing automation for maximum conversion.",
        benefits: [
          "Auto qualification",
          "Smart routing",
          "Nurture sequences",
        ],
      },
    ],
  },
  {
    id: "development",
    title: "AI Development",
    services: [
      {
        icon: Brain,
        title: "RAG Systems",
        description:
          "Retrieval-Augmented Generation systems that combine your private data with LLM intelligence.",
        benefits: [
          "Private data search",
          "Accurate responses",
          "Enterprise security",
        ],
      },
      {
        icon: Code2,
        title: "LLM Applications",
        description:
          "Custom applications built on GPT-4, Claude, and Gemini tailored to your specific use cases.",
        benefits: [
          "Multi-model support",
          "Custom fine-tuning",
          "API integration",
        ],
      },
      {
        icon: Cloud,
        title: "AI SaaS Development",
        description:
          "Full-stack AI SaaS products from concept to deployment with scalable architecture.",
        benefits: [
          "MVP to scale",
          "Subscription billing",
          "Multi-tenant architecture",
        ],
      },
      {
        icon: LayoutDashboard,
        title: "AI Dashboards",
        description:
          "Real-time analytics dashboards for monitoring AI performance, costs, and business impact.",
        benefits: [
          "Real-time metrics",
          "Cost tracking",
          "Performance insights",
        ],
      },
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    services: [
      {
        icon: Plug,
        title: "AI Platform Integrations",
        description:
          "Seamless integration with OpenAI, Claude, Gemini, and other leading AI platforms.",
        benefits: ["OpenAI", "Claude", "Gemini"],
      },
      {
        icon: Workflow,
        title: "Automation Platforms",
        description:
          "Connect n8n, Zapier, and Make to create powerful automated workflows across your stack.",
        benefits: ["n8n", "Zapier", "Make"],
      },
      {
        icon: Users,
        title: "CRM & Sales Tools",
        description:
          "Deep integrations with HubSpot, Salesforce, and other CRM platforms for unified data.",
        benefits: ["HubSpot", "Salesforce", "Pipedrive"],
      },
      {
        icon: Cloud,
        title: "Custom API Integrations",
        description:
          "Build custom connectors for any API, database, or internal system your business uses.",
        benefits: [
          "REST & GraphQL",
          "Webhooks",
          "Custom connectors",
        ],
      },
    ],
  },
];

export default function ServicesContent() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="AI & Automation Services"
        subtitle="Comprehensive solutions to automate, optimize, and scale every aspect of your business with intelligent AI."
      />
      {serviceCategories.map((category) => (
        <section key={category.id} id={category.id} className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8">{category.title}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {category.services.map((service, i) => (
                <ServiceCard key={service.title} {...service} delay={i * 0.1} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <CTASection />
    </>
  );
}
