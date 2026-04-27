import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Workflow, Calendar, BarChart3, Sparkles, ArrowRight } from "lucide-react";
import dashboardImg from "@/assets/dashboard-hero.jpg";
import analyticsImg from "@/assets/analytics-mock.jpg";

const products = [
  { icon: Workflow, title: "Custom Workflows", desc: "Build any process — approvals, intake forms, automations and SLAs without code.", img: dashboardImg },
  { icon: Calendar, title: "Project Planning", desc: "Roadmaps, gantt charts and dependencies that update themselves as work moves.", img: analyticsImg },
  { icon: BarChart3, title: "Real-time Analytics", desc: "Dashboards that surface velocity, capacity and outcomes the moment they change.", img: analyticsImg },
  { icon: Sparkles, title: "Zaracle AI Agents", desc: "Drafting briefs, summarizing updates, surfacing risks — your new digital teammates.", img: dashboardImg },
];

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "Products — Zaracle" },
      { name: "description", content: "Explore Zaracle's full product suite: workflows, planning, analytics and AI agents." },
      { property: "og:title", content: "Zaracle Products" },
      { property: "og:description", content: "Workflows, planning, analytics and AI agents." },
    ],
  }),
});

function ProductsPage() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="border-b border-border bg-secondary/30 px-6 py-20 text-center">
        <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          Products
        </span>
        <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight md:text-6xl">
          Everything your team needs, <span className="text-gradient-green">in one place</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          From the first idea to the final shipped feature — Zaracle handles every step.
        </p>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl space-y-24">
          {products.map((p, i) => (
            <div key={p.title} className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <p.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">{p.title}</h2>
                <p className="mt-4 text-lg text-muted-foreground">{p.desc}</p>
                <Link to="/signup" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                  Try it free <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <img src={p.img} alt={p.title} loading="lazy" width={1024} height={768}
                className="w-full rounded-2xl border border-border" style={{ boxShadow: "var(--shadow-card)" }} />
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
