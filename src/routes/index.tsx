import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { SocialProof } from "@/components/landing/SocialProof";
import { ProductDemo } from "@/components/landing/ProductDemo";
import { IntelligenceFlows } from "@/components/landing/IntelligenceFlows";
import { Features } from "@/components/landing/Features";
import { UseCasesSection } from "@/components/landing/UseCasesSection";
import { AgentsSection } from "@/components/landing/AgentsSection";
import { Testimonials } from "@/components/landing/Testimonials";
import { IntegrationsSection } from "@/components/landing/IntegrationsSection";
import { PricingTeaser } from "@/components/landing/PricingTeaser";
import { FAQ } from "@/components/landing/FAQ";
import { CTASection } from "@/components/landing/CTASection";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Zaracle — One platform to streamline all workflows" },
      {
        name: "description",
        content:
          "AI-powered project management for human-led teams. Plan, execute and deliver work faster with Zaracle — trusted by 30,000+ organizations.",
      },
      { property: "og:title", content: "Zaracle — Streamline all workflows" },
      { property: "og:description", content: "AI-powered features for human-led projects." },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      {/* <AnnouncementBar /> */}
      <Navbar />
      <Hero />
      <SocialProof />
      <AgentsSection /> 
      {/* Do X more */}
      <IntelligenceFlows />
      <ProductDemo />
      <Features />
      <UseCasesSection />
      <Testimonials />
      <IntegrationsSection />
      {/* <PricingTeaser /> */}
      <CTASection />
      <FAQ />
      <Footer />
    </main>
  );
}
