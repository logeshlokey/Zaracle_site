import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Radar,
  CalendarClock,
  Zap,
  BarChart3,
  GraduationCap,
} from "lucide-react";

type TabKey = "detect" | "plan" | "execute" | "analyze" | "learn";

interface TabContent {
  label: string;
  icon: typeof Radar;
  eyebrow: string;
  heading: string;
  paragraph: string;
  bullets: string[];
  video: string;
}

const TABS: Record<TabKey, TabContent> = {
  detect: {
    label: "Detect & Monitor",
    icon: Radar,
    eyebrow: "DETECT INTELLIGENCE",
    heading: "Spot anomalies before they become incidents",
    paragraph:
      "Continuous signal capture across your stack. Zaracle watches every event, surfaces drift instantly, and routes context to the right team.",
    bullets: ["Continuous Signal Capture", "Anomaly Detection", "Context-Aware Routing"],
    video: "/videos/detects.mp4",
  },
  plan: {
    label: "Plan & Automate",
    icon: CalendarClock,
    eyebrow: "PLAN INTELLIGENCE",
    heading: "Design workflows that run themselves",
    paragraph:
      "Visual planners and AI suggestions help you map dependencies, schedule jobs, and automate repetitive work.",
    bullets: ["Visual Workflow Builder", "AI-Suggested Schedules", "Dependency Mapping"],
    video: "/videos/plans.mp4",
  },
  execute: {
    label: "Execute Smartly",
    icon: Zap,
    eyebrow: "EXECUTE INTELLIGENCE",
    heading: "Accelerate decisions with intelligent automation",
    paragraph:
      "Monitor events in real time, detect errors instantly, and resolve issues automatically.",
    bullets: ["Real-time Monitoring", "AI Error Detection", "Smart Alerts"],
    video: "/videos/idea.mp4",
  },
  analyze: {
    label: "Analyze & Report",
    icon: BarChart3,
    eyebrow: "ANALYZE INTELLIGENCE",
    heading: "Turn raw data into clear insights",
    paragraph:
      "Generate reports, dashboards, and insights automatically with AI-powered analytics.",
    bullets: ["Custom Dashboards", "AI Insights", "Exportable Reports"],
    video: "/videos/reports.mp4",
  },
  learn: {
    label: "Learn & Improve",
    icon: GraduationCap,
    eyebrow: "LEARN INTELLIGENCE",
    heading: "Continuously improve every workflow",
    paragraph:
      "Analyze outcomes, refine processes, and improve performance over time.",
    bullets: ["Outcome Reviews", "Model Improvements", "Continuous Optimization"],
    video: "/videos/adapt.mp4",
  },
};

const TAB_ORDER: TabKey[] = ["detect", "plan", "execute", "analyze", "learn"];

export function IntelligenceFlows() {
  const [active, setActive] = useState<TabKey>("detect");
  const content = TABS[active];
  const [isMuted, setIsMuted] = useState(true);

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4">
        
        {/* HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Zaracle is where{" "}
            <span className="text-gradient-cyan">Work flows</span>
          </h2>

          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Automate workflows, detect issues, and scale intelligent monitoring effortlessly.
          </p>
        </div>

        {/* TABS */}
        <div className="mt-12 border-b border-border">
  <div className="w-full">
    
    {/* FULL WIDTH - NO SCROLL */}
    <div className="flex items-center justify-between gap-4">
      
      {TAB_ORDER.map((key) => {
        const tab = TABS[key];
        const Icon = tab.icon;
        const isActive = key === active;

        return (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`relative flex flex-1 items-center justify-center gap-2 px-4 py-5 text-base font-semibold transition-all ${
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span>{tab.label}</span>

            {isActive && (
              <motion.span
                layoutId="underline"
                className="absolute -bottom-px left-0 right-0 h-[3px] bg-accent"
              />
            )}
          </button>
        );
      })}

    </div>
  </div>
</div>

        {/* CONTENT */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          
          {/* LEFT TEXT */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-xs uppercase tracking-widest text-accent">
                {content.eyebrow}
              </p>

              <h3 className="mt-4 text-3xl font-bold md:text-4xl">
                {content.heading}
              </h3>

              <p className="mt-4 text-muted-foreground">
                {content.paragraph}
              </p>

              <ul className="mt-6 space-y-3">
                {content.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT VIDEO */}
         <AnimatePresence mode="wait">
  <motion.div
    key={content.video}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="relative flex justify-center"
  >
    {/* Glow */}
    <div className="absolute -inset-6 -z-10 rounded-2xl bg-gradient-to-br from-accent/20 via-primary/10 to-transparent blur-2xl" />

    <video
      autoPlay
      loop
      muted={isMuted}
      playsInline
      onClick={() => setIsMuted(false)}
      className="w-full max-w-[520px] h-[320px] rounded-xl object-cover cursor-pointer"
    >
      <source src={content.video} type="video/mp4" />
    </video>

    {/* Sound Button */}
    {isMuted && (
      <button
        onClick={() => setIsMuted(false)}
        className="absolute bottom-4 right-4 rounded-full bg-black/60 px-4 py-2 text-sm text-white backdrop-blur hover:bg-black/80 transition"
      >
        🔊 Enable sound
      </button>
    )}
  </motion.div>
</AnimatePresence>

        </div>
      </div>
    </section>
  );
}