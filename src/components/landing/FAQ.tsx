const certificates = [
  {
    title: "G2 Top 50 PM Tool",
    image: "/logos/g2-top50-resized.avif",
  },
  {
    title: "TrustRadius Buyer’s Choice",
    image: "/logos/trustradius-buyers-resized.avif",
  },
  {
    title: "Capterra Best Value 2026",
    image: "/logos/capterra-resized.avif",
  },
];

export function FAQ() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-16 text-center md:grid-cols-3">
          {certificates.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center justify-end"
            >
              <div className="flex h-56 items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-52 w-auto object-contain transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                />
              </div>

              <h3 className="mt-8 text-lg font-semibold text-foreground md:text-xl">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}