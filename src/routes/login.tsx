import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({ meta: [{ title: "Log in — Zaracle" }, { name: "description", content: "Log in to your Zaracle workspace." }] }),
});

function LoginPage() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="flex items-center justify-center px-6 py-20" style={{ background: "var(--gradient-hero)", minHeight: "70vh" }}>
        <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-md rounded-2xl border border-border bg-card p-8" style={{ boxShadow: "var(--shadow-card)" }}>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Log in to your Zaracle workspace.</p>
          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</label>
              <input type="email" placeholder="you@company.com" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</label>
              <input type="password" placeholder="••••••••" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            </div>
          </div>
          <button className="mt-6 w-full rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary-hover">
            Log in
          </button>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here? <Link to="/signup" className="font-semibold text-primary hover:underline">Create an account</Link>
          </p>
        </form>
      </section>
      <Footer />
    </main>
  );
}
