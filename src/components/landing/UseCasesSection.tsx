import { useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import opsImg from "@/assets/team-operations.jpg";
import productImg from "@/assets/team-product.jpg";
import marketingImg from "@/assets/team-marketing.jpg";
import servicesImg from "@/assets/team-services.jpg";
import pmoImg from "@/assets/team-pmo.jpg";

const useCases = [
  {
    title: "Operations",
    description:
      "Zaracle enables marketing, business, and product operations teams to accelerate approvals and collaborate seamlessly with other teams.",
    image:opsImg,
    alt: "Operations",
  },
  {
    title: "Product Management",
    description:
      "Centralize work and communication with custom workflows and structured planning.",
    image: productImg,
    alt: "Product",
  },
  {
    title: "Marketing and Creative",
    description:
      "Manage campaigns, assets, and creative workflows in one place.",
    image: marketingImg,
    alt: "Marketing",
  },
  {
    title: "Professional Services",
    description:
      "Track clients, budgets, and projects with full visibility.",
    image: servicesImg,
    alt: "Services",
  },
  {
    title: "Project Management Office",
    description:
      "Align strategy with execution and standardize delivery workflows.",
    image: pmoImg,
    alt: "PMO",
  },
];

export function UseCasesSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;

    const cardWidth = el.firstElementChild?.clientWidth ?? 320;
    el.scrollBy({ left: dir * (cardWidth + 24), behavior: "smooth" });
  };

  // 🎬 Scroll-driven horizontal animation
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const scroller = scrollerRef.current;
      if (!section || !scroller) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      if (rect.top < vh && rect.bottom > 0) {
        const progress = Math.min(
          1,
          Math.max(0, (vh - rect.top) / (vh + rect.height))
        );

        const maxScroll = scroller.scrollWidth - scroller.clientWidth;
        scroller.scrollLeft = progress * maxScroll;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            For teams of all shapes and sizes
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Teams of 20 or 20,000 thrive with Zaracle because it's adaptable to any industry.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={scrollerRef}
            className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {useCases.map((u) => (
              <article
                key={u.title}
                className="group flex w-[300px] flex-shrink-0 snap-start flex-col rounded-3xl bg-secondary/40 p-7 transition-all duration-300 hover:shadow-[var(--shadow-card)] md:w-[340px]"
              >
                <h3 className="text-2xl font-bold text-foreground">
                  {u.title}
                </h3>

                <p className="mt-4 flex-1 text-sm text-muted-foreground">
                  {u.description}
                </p>

                <div className="mt-6 overflow-hidden rounded-2xl">
                  <img
                    src={u.image}
                    alt={u.alt}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </article>
            ))}
          </div>

          {/* 🎯 Left Arrow (center-left) */}
          <button
            onClick={() => scrollBy(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 backdrop-blur border border-border shadow hover:scale-105"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          {/* 🎯 Right Arrow (center-right) */}
          <button
            onClick={() => scrollBy(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 backdrop-blur border border-border shadow hover:scale-105"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6 flex justify-center">
  <a
    href="#"
    className="group inline-flex items-center gap-2 text-lg font-semibold text-blue-500 hover:text-blue-700 transition"
  >
    See all teams
    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
  </a>
</div>
      </div>
    </section>
  );
}