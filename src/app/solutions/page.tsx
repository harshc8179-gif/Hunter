import type { Metadata } from "next";
import {
  TrendingUp,
  Megaphone,
  HeadphonesIcon,
  ShoppingCart,
  Target,
  Mail,
  Share2,
  FileText,
  MessageCircle,
  Ticket,
  Search,
  Package,
  Store,
  BarChart3,
} from "lucide-react";
import { PageHero, CTASection } from "@/components/sections";
import { FadeIn } from "@/components/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Solutions for Business",
  description:
    "Sales automation, marketing automation, customer support AI, and e-commerce automation solutions.",
};

interface SolutionItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface SolutionCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: SolutionItem[];
}

const solutions: SolutionCategory[] = [
  {
    id: "sales",
    title: "Sales Automation",
    description: "Accelerate your sales pipeline with AI-powered lead generation and qualification.",
    icon: TrendingUp,
    items: [
      {
        icon: Target,
        title: "Lead Generation",
        description: "AI-powered prospecting that finds and engages qualified leads automatically.",
      },
      {
        icon: BarChart3,
        title: "Lead Qualification",
        description: "Intelligent scoring and routing to prioritize your hottest opportunities.",
      },
      {
        icon: Mail,
        title: "Follow-ups",
        description: "Automated, personalized follow-up sequences that never miss a touchpoint.",
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing Automation",
    description: "Scale your marketing efforts with AI-driven content and campaign automation.",
    icon: Megaphone,
    items: [
      {
        icon: Share2,
        title: "Social Media Automation",
        description: "Schedule, generate, and optimize social content across all platforms.",
      },
      {
        icon: FileText,
        title: "Content Generation",
        description: "AI-generated blog posts, emails, and ad copy that matches your brand voice.",
      },
      {
        icon: Mail,
        title: "Email Campaigns",
        description: "Hyper-personalized email campaigns with AI-driven segmentation and timing.",
      },
    ],
  },
  {
    id: "support",
    title: "Customer Support",
    description: "Deliver exceptional support experiences with AI-powered assistance.",
    icon: HeadphonesIcon,
    items: [
      {
        icon: MessageCircle,
        title: "AI Chatbots",
        description: "Instant, accurate responses to customer inquiries across all channels.",
      },
      {
        icon: Ticket,
        title: "Ticket Routing",
        description: "Smart ticket classification and routing to the right team member instantly.",
      },
      {
        icon: Search,
        title: "Knowledge Search",
        description: "AI-powered search across your help docs for instant agent assistance.",
      },
    ],
  },
  {
    id: "ecommerce",
    title: "E-commerce Automation",
    description: "Optimize your online store operations with intelligent automation.",
    icon: ShoppingCart,
    items: [
      {
        icon: Package,
        title: "Amazon Automation",
        description: "Automate listing optimization, inventory alerts, and review management.",
      },
      {
        icon: Store,
        title: "Shopify Automation",
        description: "Streamline order processing, customer communication, and inventory sync.",
      },
      {
        icon: BarChart3,
        title: "Inventory Monitoring",
        description: "Real-time inventory tracking with automated reorder and alert systems.",
      },
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Solutions"
        title="AI Solutions for Every Challenge"
        subtitle="Purpose-built automation solutions for sales, marketing, support, and e-commerce teams."
      />
      {solutions.map((solution, catIndex) => (
        <section key={solution.id} id={solution.id} className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <solution.icon className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold">{solution.title}</h2>
                  <p className="text-muted-foreground">{solution.description}</p>
                </div>
              </div>
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-6">
              {solution.items.map((item, i) => (
                <FadeIn key={item.title} delay={catIndex * 0.1 + i * 0.1}>
                  <Card className="h-full glass-card hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-2">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CTASection />
    </>
  );
}
