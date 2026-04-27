import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="px-6 py-24">
      <div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-foreground p-12 text-center md:p-20"
        style={{ boxShadow: "var(--shadow-card)" }}
      >
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          <h2 className="text-4xl font-bold tracking-tight text-background md:text-5xl">
            Streamline your work today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-background/70">
            Join thousands of teams using Zaracle to plan, build and deliver faster.
          </p>
          <Link
            to="/signup"
            className="group mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-soft transition-all hover:bg-primary-hover hover:shadow-lg"
          >
            Start your free trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
