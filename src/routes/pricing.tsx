import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PricingTeaser } from "@/components/landing/PricingTeaser";
import { FAQ } from "@/components/landing/FAQ";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({
    meta: [
      { title: "Pricing — Zaracle" },
      { name: "description", content: "Simple, transparent pricing for teams of every size. Start free, upgrade when you're ready." },
      { property: "og:title", content: "Zaracle Pricing" },
      { property: "og:description", content: "Free, Business and Enterprise plans." },
    ],
  }),
});

function PricingPage() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="border-b border-border px-6 py-20 text-center" style={{ background: "var(--gradient-hero)" }}>
        <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          Pricing
        </span>
        <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight md:text-6xl">
          Simple, <span className="text-gradient-green">transparent pricing</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Start free. Scale when you need to. Cancel anytime.
        </p>
      </section>
      <PricingTeaser />
      <FAQ />
      <Footer />
    </main>
  );
}
