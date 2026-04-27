const logos = [
  "/logos/siemens.svg",
  "/logos/schneider-electric.svg",
  "/logos/oglivy.svg",
  "/logos/tmobile.svg",
  "/logos/nvidia.svg",
  "/logos/abb.svg",
  "/logos/jlr.svg",
  "/logos/lyft.svg",
];

export function SocialProof() {
  return (
    <section className="py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        
        <p className="mb-10 text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by 30,000+ organizations worldwide
        </p>

        <div className="relative w-full overflow-hidden">
          
          <div className="flex w-max animate-scroll gap-12 items-center">
            
            {[...logos, ...logos].map((logo, i) => (
              <img
  key={i}
  src={logo}
  alt="company logo"
  className="h-12 w-auto object-contain opacity-70 hover:opacity-100 transition duration-300"
/>
            ))}

          </div>

          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-background to-transparent" />

        </div>
      </div>
    </section>
  );
}