import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For individuals getting started.",
    features: ["Up to 5 users", "Unlimited tasks", "Board & list views", "Basic integrations"],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Business",
    price: "$24",
    period: "user / month",
    description: "For growing teams that need more.",
    features: ["Everything in Free", "Custom workflows", "Time tracking", "Advanced analytics", "Priority support"],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For organizations at scale.",
    features: ["Everything in Business", "SSO & SCIM", "Audit logs", "Dedicated CSM", "99.9% SLA"],
    cta: "Contact sales",
    highlighted: false,
  },
];

export function PricingTeaser() {
  return (
    <section className="border-y border-border bg-secondary/30 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            Simple pricing
          </span>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Pick the plan that fits
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free. Upgrade when you're ready. Cancel anytime.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border bg-card p-8 transition-all ${
                plan.highlighted
                  ? "border-primary shadow-soft md:-translate-y-4"
                  : "border-border hover:border-primary/40"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-bold tracking-tight">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="my-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`block rounded-md px-5 py-3 text-center text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                    : "border border-border bg-background hover:border-primary hover:text-primary"
                }`}
              >
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
