import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Megaphone, Code2, Briefcase, Building2, ArrowRight } from "lucide-react";

const solutions = [
  { icon: Megaphone, title: "Marketing teams", desc: "Brief, plan and ship campaigns from one shared workspace." },
  { icon: Code2, title: "Engineering teams", desc: "Sync with GitHub and Jira, ship sprints with predictable velocity." },
  { icon: Briefcase, title: "Operations teams", desc: "Standardize the work that runs your business with automations." },
  { icon: Building2, title: "Agencies", desc: "Manage clients, projects and budgets across every engagement." },
];

export const Route = createFileRoute("/solutions")({
  component: SolutionsPage,
  head: () => ({
    meta: [
      { title: "Solutions — Zaracle" },
      { name: "description", content: "Solutions tailored to marketing, engineering, operations and agencies." },
      { property: "og:title", content: "Zaracle Solutions" },
      { property: "og:description", content: "Built for every team — marketing, engineering, operations, agencies." },
    ],
  }),
});

function SolutionsPage() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="border-b border-border bg-secondary/30 px-6 py-20 text-center">
        <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          Solutions
        </span>
        <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight md:text-6xl">
          Built for <span className="text-gradient-green">every team</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Whatever your team does — Zaracle adapts to fit.
        </p>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {solutions.map((s) => (
            <article key={s.title} className="group rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary group-hover:scale-110 transition-transform">
                <s.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold">{s.title}</h2>
              <p className="mt-3 text-muted-foreground">{s.desc}</p>
              <Link to="/signup" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
