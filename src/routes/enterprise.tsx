import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Shield, Lock, Globe, Users, ArrowRight } from "lucide-react";
import teamImg from "@/assets/team-collaboration.jpg";

const features = [
  { icon: Shield, title: "SOC 2 Type II", desc: "Audited annually with rigorous security controls." },
  { icon: Lock, title: "SSO & SCIM", desc: "Okta, Azure AD, Google Workspace and any SAML provider." },
  { icon: Globe, title: "Regional hosting", desc: "Data residency in US, EU and APAC regions." },
  { icon: Users, title: "Dedicated CSM", desc: "A real human partner from onboarding through scale." },
];

export const Route = createFileRoute("/enterprise")({
  component: EnterprisePage,
  head: () => ({
    meta: [
      { title: "Enterprise — Zaracle" },
      { name: "description", content: "Enterprise-grade security, compliance and scale. Built for the world's largest teams." },
      { property: "og:title", content: "Zaracle for Enterprise" },
      { property: "og:description", content: "SOC 2, SSO, dedicated CSM and 99.9% SLA." },
      { property: "og:image", content: teamImg },
    ],
  }),
});

function EnterprisePage() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="border-b border-border px-6 py-20" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              Enterprise
            </span>
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
              Built for <span className="text-gradient-green">scale</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Trusted by Fortune 500 teams to run mission-critical work — with the security, compliance and support enterprises demand.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-soft hover:bg-primary-hover">
                Talk to sales <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/pricing" className="inline-flex items-center rounded-md border border-border bg-card px-7 py-4 text-base font-semibold hover:border-primary hover:text-primary">
                See plans
              </Link>
            </div>
          </div>
          <img src={teamImg} alt="Enterprise team collaborating" loading="lazy" width={1280} height={896}
            className="w-full rounded-2xl" style={{ boxShadow: "var(--shadow-card)" }} />
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center text-4xl font-bold tracking-tight md:text-5xl">
            Enterprise-grade <span className="text-gradient-green">everything</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <article key={f.title} className="rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
