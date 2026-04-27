import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Check } from "lucide-react";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({ meta: [{ title: "Sign up — Zaracle" }, { name: "description", content: "Start your free Zaracle trial. No credit card required." }] }),
});

const perks = ["14-day free trial", "No credit card required", "Cancel anytime"];

function SignupPage() {
  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="grid min-h-[80vh] lg:grid-cols-2">
        <div className="flex items-center justify-center px-6 py-16 lg:px-16" style={{ background: "var(--gradient-hero)" }}>
          <div className="max-w-md">
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Start your <span className="text-gradient-green">free trial</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Join 30,000+ teams using Zaracle to ship faster, with less burnout.
            </p>
            <ul className="mt-8 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2 text-base">
                  <Check className="h-5 w-5 text-primary" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex items-center justify-center px-6 py-16 lg:px-16">
          <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-md">
            <h2 className="text-2xl font-bold">Create your account</h2>
            <div className="mt-6 space-y-4">
              {[
                { label: "Work email", type: "email", placeholder: "you@company.com" },
                { label: "Full name", type: "text", placeholder: "Jane Doe" },
                { label: "Password", type: "password", placeholder: "At least 8 characters" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none" />
                </div>
              ))}
            </div>
            <button className="mt-6 w-full rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary-hover">
              Create account
            </button>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
            </p>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
