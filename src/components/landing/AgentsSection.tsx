import { ArrowRight } from "lucide-react";
import aiAgentsImg from "@/assets/ai-agents-hero.jpg";
import copilotImg from "@/assets/copilot-hero.jpg";
import productivityImg from "@/assets/team-product.jpg";
import insightsImg from "@/assets/team-services.jpg";
import mcpImg from "@/assets/team-pmo.jpg";

type Card = {
  title: string;
  description: string;
  cta: string;
  image: string;
  alt: string;
  size: "lg" | "sm";
};

const cards: Card[] = [
  {
    title: "AI agents",
    description:
      "Zaracle agents are delivering outstanding results in production and in real customer workflows with real operational outcomes.",
    cta: "Explore AI agents",
    image: aiAgentsImg,
    alt: "Top-down view of person at desk with floating AI app icons",
    size: "lg",
  },
  {
    title: "Zaracle Copilot",
    description:
      "Zaracle Copilot is an AI assistant built into your projects that answers questions, summarizes work, and keeps your team moving without the back-and-forth.",
    cta: "Discover Copilot",
    image: copilotImg,
    alt: "Woman working on laptop with floating analytics chart",
    size: "lg",
  },
  {
    title: "Productivity features",
    description:
      "Dramatically increase output with built-in features that reduce clicks and creation time.",
    cta: "Learn more",
    image: productivityImg,
    alt: "Two colleagues reviewing a tablet together",
    size: "sm",
  },
  {
    title: "AI insights",
    description:
      "Save hours of digging to find what you need. Zaracle AI insights turn raw work data into clear, actionable intelligence.",
    cta: "Unlock new insights",
    image: insightsImg,
    alt: "Professional woman working confidently on laptop",
    size: "sm",
  },
  {
    title: "MCP Server",
    description:
      "Connect Zaracle to your AI assistants and ramp productivity safely with a single seamless experience.",
    cta: "Connect your AI",
    image: mcpImg,
    alt: "Project manager with notebook and laptop in modern office",
    size: "sm",
  },
];

function FeatureCard({ card }: { card: Card }) {
  const isLarge = card.size === "lg";
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-secondary p-8 transition-all duration-300 hover:shadow-[var(--shadow-card)] md:p-10">
      <div className={isLarge ? "grid gap-8 md:grid-cols-2 md:items-center" : "flex h-full flex-col"}>
        <div className={isLarge ? "" : "flex-1"}>
          <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            {card.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {card.description}
          </p>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent transition-all hover:gap-3 hover:text-[var(--accent-hover)]"
          >
            {card.cta}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className={isLarge ? "" : "mt-6"}>
          <img
            src={card.image}
            alt={card.alt}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </div>
    </article>
  );
}

export function AgentsSection() {
  const large = cards.filter((c) => c.size === "lg");
  const small = cards.filter((c) => c.size === "sm");

  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 style={{ fontFamily: "Bahnschrift, sans-serif" }} 
          className="text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            Do <span className="text-gradient-cyan">10x more.</span> Burn out less.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Stop wasting your best people on tasks that Zaracle AI can do in seconds. Here's how.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {large.map((card) => (
            <FeatureCard key={card.title} card={card} />
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {small.map((card) => (
            <FeatureCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
