import type { Metadata } from "next";
import { Target, Eye, Users, Award } from "lucide-react";
import { PageHero, CTASection } from "@/components/sections";
import { FadeIn } from "@/components/fade-in";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Hunter.AI — building the future with AI. Our mission, vision, and why businesses choose us.",
};

const whyChooseUs = [
  {
    icon: Award,
    title: "Proven Track Record",
    description: "200+ successful AI deployments with measurable business impact.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    description: "Expert AI engineers, strategists, and support staff on every project.",
  },
  {
    icon: Target,
    title: "Results-Focused",
    description: "We measure success by your ROI, not just deliverables.",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    description: "Clear timelines, regular updates, and no hidden costs.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        title="Building The Future With AI"
        subtitle="We're a team of AI engineers, automation specialists, and business strategists passionate about transforming how businesses operate."
      />

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <FadeIn>
              <div className="flex items-center gap-3 mb-4">
                <Target className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Our Mission</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To democratize AI automation for businesses of all sizes. We believe every
                company deserves access to intelligent tools that eliminate repetitive work,
                accelerate growth, and create exceptional customer experiences.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Our Vision</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                A world where AI handles the mundane so humans can focus on what matters
                most — creativity, strategy, and meaningful connections. We&apos;re building
                the infrastructure to make that vision a reality for every business.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {whyChooseUs.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <Card className="text-center h-full glass-card border-0">
                  <CardContent className="pt-8">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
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
