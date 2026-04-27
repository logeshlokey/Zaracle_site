import { Link } from "@tanstack/react-router";
import { PlayCircle, ArrowRight } from "lucide-react";
import demoVideo from "@/assets/dashboard-demo.mp4";

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      // style={{ background: "var(--gradient-hero)" }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:py-28">
        
        {/* LEFT CONTENT */}
        <div className="space-y-9">
  
  {/* HEADING (removed bold) */}
 <h1 style={{ fontFamily: "Bahnschrift, sans-serif" }}
 className="font-arvo text-4xl font-semibold leading-tight tracking-[0.02em] md:text-5xl lg:text-6xl">
  <span className="text-gradient-green">One</span> platform
  <br /> to streamline
  <br /> all workflows
</h1>

  <p className="font-arvo max-w-md text-lg leading-relaxed tracking-wide text-muted-foreground/90 mt-2">
  Zaracle builds and powers better workflows.
</p>

  {/* BUTTON + LINK */}
  <div className="flex flex-col items-start gap-3">
    
    {/* Added vertical margin */}
    <Link
      to="/signup"
      className="group inline-flex items-center gap-2 rounded-md bg-primary px-7 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary-hover my-3"
    >
      Try Zaracle for free
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>

    {/* moved to next line automatically (flex-col) */}
    <a
  href="#demo"
  className="inline-flex items-center gap-2 text-base font-medium text-blue-600 transition-colors hover:text-blue-700"
>
  <PlayCircle className="h-6 w-6 text-blue-600" />
  Discover Zaracle in 3 minutes
</a>

  </div>
</div>

        {/* RIGHT VIDEO */}
        <div className="relative flex justify-center">
  
  {/* VIDEO */}
  <video
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
    className="relative z-10 w-[140%] max-w-none rounded-lg object-cover block scale-[1.02]"
  >
    <source src={demoVideo} type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* VERY LIGHT SIDE FADE (not shadow) */}
  {/* <div className="pointer-events-none absolute inset-y-0 -left-10 w-24 bg-gradient-to-r from-background to-transparent" />
  <div className="pointer-events-none absolute inset-y-0 -right-10 w-24 bg-gradient-to-l from-background to-transparent" /> */}

</div>
      </div>
    </section>
  );
}