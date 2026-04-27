import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Zaracle replaced four tools and cut our planning time in half. The AI agents feel like extra teammates.",
    author: "Sarah Chen",
    role: "Head of Operations, Northwind",
    image: "https://i.pravatar.cc/120?img=47",
  },
  {
    quote:
      "We finally have a single source of truth across marketing, design and engineering. Our launches are shipping 3x faster.",
    author: "Marcus Reed",
    role: "VP Marketing, Globex",
    image: "https://i.pravatar.cc/120?img=12",
  },
  {
    quote:
      "The dashboards are gorgeous and the automations actually work. Onboarding our 200-person team took a single afternoon.",
    author: "Priya Patel",
    role: "PMO Lead, Initech",
    image: "https://i.pravatar.cc/120?img=32",
  },
];

export function Testimonials() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            Loved by teams
          </span>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Don't take our word for it
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.author}
              className="group flex flex-col rounded-2xl bg-secondary/30 p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-2xl"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <blockquote className="flex-1 text-base leading-relaxed">
                "{t.quote}"
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 pt-6">
                <img
                  src={t.image}
                  alt={t.author}
                  className="h-12 w-12 rounded-full object-cover shadow-md ring-2 ring-white transition-all duration-500 group-hover:scale-110 group-hover:ring-primary/30"
                />

                <div>
                  <div className="text-sm font-bold">{t.author}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}