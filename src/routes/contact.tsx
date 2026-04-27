import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Mail, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Sales — Zaracle" },
      { name: "description", content: "Get in touch with the Zaracle team. We typically reply within one business day." },
      { property: "og:title", content: "Contact Zaracle" },
      { property: "og:description", content: "Talk to sales, support or partnerships." },
    ],
  }),
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              Contact
            </span>
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
              Let's <span className="text-gradient-green">talk</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Tell us about your team and we'll show you how Zaracle can help. Sales typically replies within one business day.
            </p>
            <div className="mt-10 space-y-5">
              {[
                { icon: Mail, label: "Email", value: "sales@zaracle.com" },
                { icon: Phone, label: "Phone", value: "+1 (555) 010-2030" },
                { icon: MapPin, label: "Office", value: "San Francisco · Berlin · Singapore" },
              ].map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{c.label}</div>
                    <div className="text-base font-semibold">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="rounded-2xl border border-border bg-card p-8"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary text-2xl">✓</div>
                <h3 className="text-2xl font-bold">Thanks — we'll be in touch</h3>
                <p className="mt-2 text-muted-foreground">A member of our sales team will reach out shortly.</p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold">Get in touch</h2>
                <p className="mt-1 text-sm text-muted-foreground">All fields required.</p>
                <div className="mt-6 space-y-4">
                  {[
                    { label: "Full name", type: "text", placeholder: "Jane Doe" },
                    { label: "Work email", type: "email", placeholder: "jane@company.com" },
                    { label: "Company", type: "text", placeholder: "Acme Inc." },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{f.label}</label>
                      <input required type={f.type} placeholder={f.placeholder}
                        className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none" />
                    </div>
                  ))}
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">How can we help?</label>
                    <textarea required rows={4} placeholder="Tell us about your team and goals…"
                      className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none" />
                  </div>
                </div>
                <button type="submit" className="mt-6 w-full rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary-hover">
                  Send message
                </button>
              </>
            )}
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
