import {
  Brain,
  Code,
  Palette,
  FlaskConical,
  Megaphone,
  Handshake,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI / ML Team",
    description:
      "We build intelligent automation, ML models, prediction systems, and AI-powered workflows for real business problems.",
  },
  {
    icon: Code,
    title: "Full Stack Team",
    description:
      "Modern websites, dashboards, SaaS platforms, APIs, and scalable applications from frontend to backend.",
  },
  {
    icon: Palette,
    title: "Design Team",
    description:
      "Premium UI/UX, brand identity, landing pages, posters, and clean visual systems that make products stand out.",
  },
  {
    icon: FlaskConical,
    title: "R&D Team",
    description:
      "We explore new technologies, prototype ideas, validate concepts, and turn innovation into usable products.",
  },
  {
    icon: Megaphone,
    title: "Marketing Team",
    description:
      "Growth campaigns, content strategy, social media creatives, brand positioning, and digital presence building.",
  },
  {
    icon: Handshake,
    title: "Sales & Outreach Team",
    description:
      "Client outreach, lead generation, partnership building, follow-ups, and conversion-focused business growth.",
  },
];

export function Features() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full bg-accent px-5 py-2 text-xs font-semibold uppercase tracking-wider text-accent-foreground shadow-sm">
            Why Zaracle
          </span>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Our Specialized Teams
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            From AI automation to product design and business growth, Zaracle brings
            every expert team together to build, launch, and scale your ideas.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl bg-secondary/30 p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-2xl"
            >
              <div className="absolute -right-12 -top-12 h-28 w-28 rounded-full bg-accent/20 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-accent/30" />

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-500 group-hover:w-full" />

              <div className="relative z-10">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary shadow-md transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:rounded-2xl">
                  <Icon className="h-5 w-5 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                </div>

                <h3 className="mb-3 text-xl font-bold transition-colors duration-300 group-hover:text-primary">
                  {title}
                </h3>

                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>

                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-all duration-300 hover:gap-2 hover:text-accent"
                >
                  Know more
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}