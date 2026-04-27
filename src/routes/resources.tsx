import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BookOpen, GraduationCap, Users, FileText, ArrowRight } from "lucide-react";

const resources = [
  { icon: BookOpen, title: "Blog", desc: "Latest stories on productivity, AI and modern work.", count: "240 articles" },
  { icon: GraduationCap, title: "Academy", desc: "Free courses to master Zaracle and project management.", count: "32 courses" },
  { icon: Users, title: "Community", desc: "Connect with thousands of teams using Zaracle daily.", count: "12k members" },
  { icon: FileText, title: "Templates", desc: "Ready-made workflows for every team and use case.", count: "180 templates" },
];

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () => ({
    meta: [
      { title: "Resources — Zaracle" },
      { name: "description", content: "Blog, Academy, Community and Templates from the Zaracle team." },
      { property: "og:title", content: "Zaracle Resources" },
      { property: "og:description", content: "Learn, connect and grow with the Zaracle community." },
    ],
  }),
});

function ResourcesPage() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="border-b border-border bg-secondary/30 px-6 py-20 text-center">
        <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          Resources
        </span>
        <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight md:text-6xl">
          Learn, <span className="text-gradient-green">grow, connect</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Everything you need to get the most out of Zaracle and modern work.
        </p>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {resources.map((r) => (
            <article key={r.title} className="group flex items-start gap-5 rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
              <span className="inline-flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-accent text-primary group-hover:scale-110 transition-transform">
                <r.icon className="h-7 w-7" />
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">{r.title}</h2>
                  <span className="text-xs font-semibold text-muted-foreground">{r.count}</span>
                </div>
                <p className="mt-2 text-muted-foreground">{r.desc}</p>
                <a href="#" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                  Browse <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
