import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  Globe,
  Menu,
  X,
  Workflow,
  Puzzle,
  Bot,
  ShieldCheck,
  LayoutTemplate,
  Code2,
  Briefcase,
  Palette,
  Cpu,
  Handshake,
  BookOpen,
  GraduationCap,
  Users,
  FileText,
  Laptop,
  Layers,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Logo } from "./Logo";

type MenuKey = "products" | "solutions" | "resources";

const productPlatform = [
  {
    icon: Workflow,
    title: "Platform overview",
    desc: "Zaracle’s unified automation platform.",
  },
  {
    icon: Puzzle,
    title: "Integrations",
    desc: "Connect tools in one workspace.",
  },
  {
    icon: Bot,
    title: "AI Agents",
    desc: "Automate repetitive business workflows.",
  },
  {
    icon: ShieldCheck,
    title: "Security & governance",
    desc: "Protect data with modern controls.",
  },
  {
    icon: LayoutTemplate,
    title: "Templates",
    desc: "Launch faster with ready workflows.",
  },
];

const productFeatures = [
  {
    title: "Dashboards",
    desc: "Track performance in real time.",
  },
  {
    title: "Automation",
    desc: "Remove manual work with smart rules.",
  },
  {
    title: "Workflow Builder",
    desc: "Design processes visually.",
  },
  {
    title: "Analytics & Reports",
    desc: "Turn activity into clear insights.",
  },
  {
    title: "AI Monitoring",
    desc: "Detect issues before they scale.",
  },
];

const solutionColumns = [
  {
    heading: "Teams",
    links: [
      "AI / ML Team",
      "Full Stack Team",
      "Design Team",
      "R&D Team",
      "Marketing Team",
      "Sales & Outreach Team",
    ],
  },
  {
    heading: "Workflows",
    links: [
      "Project automation",
      "Campaign management",
      "Client delivery",
      "Product development",
      "Data monitoring",
      "Lead generation",
    ],
  },
  {
    heading: "Industries",
    links: [
      "Startups",
      "Technology",
      "Agencies",
      "Education",
      "Professional services",
      "Enterprise teams",
    ],
  },
];

const resourceColumns = [
  {
    heading: "Learn",
    links: ["Resource hub", "Blog", "Guides", "Webinars", "AI tutorials"],
  },
  {
    heading: "Community",
    links: ["Customer stories", "Zaracle community", "Partners", "Developers"],
  },
  {
    heading: "Support",
    links: ["Help Center", "Documentation", "Templates", "Contact support"],
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);

  const toggleMenu = (key: MenuKey) => {
    setActiveMenu(activeMenu === key ? null : key);
  };

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-2">
        <div className="flex items-center gap-12">
          <Logo />

          <ul className="hidden items-center gap-8 lg:flex">
            {(["products", "solutions", "resources"] as MenuKey[]).map((key) => (
              <li key={key}>
                <button
                  onClick={() => toggleMenu(key)}
                  className={`relative flex items-center gap-2 py-3 text-[17px] font-semibold transition-colors ${
                    activeMenu === key
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {key === "products"
                    ? "Products"
                    : key === "solutions"
                    ? "Solutions"
                    : "Resources"}

                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      activeMenu === key ? "rotate-180" : ""
                    }`}
                  />

                  {activeMenu === key && (
                    <span className="absolute -bottom-[9px] left-0 right-0 h-[3px] bg-accent" />
                  )}
                </button>
              </li>
            ))}

            <li>
              <Link
                to="/pricing"
                onClick={() => setActiveMenu(null)}
                className="text-[17px] font-semibold text-foreground transition-colors hover:text-primary"
              >
                Pricing
              </Link>
            </li>

            <li>
              <Link
                to="/enterprise"
                onClick={() => setActiveMenu(null)}
                className="text-[17px] font-semibold text-foreground transition-colors hover:text-primary"
              >
                Enterprise
              </Link>
            </li>
          </ul>
        </div>

        <div className="hidden items-center gap-7 lg:flex">
          <Link
            to="/contact"
            className="text-[17px] font-semibold text-foreground transition-colors hover:text-primary"
          >
            Contact Sales
          </Link>

          <button className="flex items-center gap-2 text-[17px] font-semibold text-foreground transition-colors hover:text-primary">
            <Globe className="h-5 w-5" />
            EN
          </button>

          <Link
            to="/login"
            className="text-[17px] font-semibold text-foreground transition-colors hover:text-primary"
          >
            Log in
          </Link>

          <Link
            to="/signup"
            className="rounded-lg bg-accent px-6 py-2.5 text-[16px] font-bold text-accent-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Try Zaracle for free
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      {activeMenu === "products" && (
        <MegaWrapper>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1.15fr_1.15fr]">
            <div className="rounded-3xl bg-secondary/50 p-6">
              <h3 className="text-2xl font-bold text-foreground">
                Get more with Zaracle AI
              </h3>

              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Zaracle’s AI lineup is built to help teams automate, monitor,
                and scale business operations faster.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Bot,
                    title: "AI overview",
                    desc: "Discover intelligent automation.",
                  },
                  {
                    icon: Cpu,
                    title: "AI agents",
                    desc: "Execute workflows autonomously.",
                  },
                  {
                    icon: Bot,
                    title: "Zaracle Copilot",
                    desc: "Ask questions, get instant answers.",
                  },
                  {
                    icon: Layers,
                    title: "AI features",
                    desc: "Reduce manual work with smart tools.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <Link
                    key={title}
                    to="/products"
                    onClick={closeMenus}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent bg-accent/10 text-primary transition-all group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </span>

                    <span>
                      <span className="block text-lg font-bold text-foreground group-hover:text-primary">
                        {title}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {desc}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <MegaTitle>Platform</MegaTitle>

              <div className="mt-6 space-y-5">
                {productPlatform.map(({ icon: Icon, title, desc }) => (
                  <Link
                    key={title}
                    to="/products"
                    onClick={closeMenus}
                    className="group flex gap-4"
                  >
                    <Icon className="mt-1 h-6 w-6 text-foreground group-hover:text-primary" />
                    <span>
                      <span className="block text-lg font-bold text-foreground group-hover:text-primary">
                        {title}
                      </span>
                      <span className="text-base text-muted-foreground">
                        {desc}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <MegaTitle>Features</MegaTitle>

              <div className="mt-6 space-y-5">
                {productFeatures.map((item) => (
                  <Link
                    key={item.title}
                    to="/products"
                    onClick={closeMenus}
                    className="group block"
                  >
                    <span className="block text-lg font-bold text-foreground group-hover:text-primary">
                      {item.title}
                    </span>
                    <span className="text-base text-muted-foreground">
                      {item.desc}
                    </span>
                  </Link>
                ))}

                <Link
                  to="/products"
                  onClick={closeMenus}
                  className="inline-flex items-center gap-2 text-base font-bold text-primary"
                >
                  See all features
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </MegaWrapper>
      )}

      {activeMenu === "solutions" && (
        <MegaWrapper>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1fr_0.9fr]">
            {solutionColumns.map((col) => (
              <div key={col.heading}>
                <MegaTitle>{col.heading}</MegaTitle>

                <div className="mt-6 space-y-4">
                  {col.links.map((item) => (
                    <Link
                      key={item}
                      to="/solutions"
                      onClick={closeMenus}
                      className="block text-lg font-bold text-foreground transition-colors hover:text-primary"
                    >
                      {item}
                    </Link>
                  ))}

                  <Link
                    to="/solutions"
                    onClick={closeMenus}
                    className="inline-flex items-center gap-2 text-base font-bold text-primary"
                  >
                    See all {col.heading.toLowerCase()}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}

            <div className="space-y-4">
              <SideCard
                icon={Laptop}
                title="Want to learn more about Zaracle?"
                link="Book a demo"
              />
              <SideCard
                icon={LayoutTemplate}
                title="Need ready-to-go solutions?"
                link="Try our templates"
              />
              <SideCard
                icon={Heart}
                title="Want to read customer stories?"
                link="Read case studies"
              />
            </div>
          </div>
        </MegaWrapper>
      )}

      {activeMenu === "resources" && (
        <MegaWrapper>
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr_1fr_0.95fr]">
            {resourceColumns.map((col) => (
              <div key={col.heading}>
                <MegaTitle>{col.heading}</MegaTitle>

                <div className="mt-6 space-y-4">
                  {col.links.map((item) => (
                    <Link
                      key={item}
                      to="/resources"
                      onClick={closeMenus}
                      className="block text-lg font-bold text-foreground transition-colors hover:text-primary"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="overflow-hidden rounded-3xl bg-secondary/50">
              <div className="p-6">
                <h3 className="text-xl font-bold leading-tight text-foreground">
                  Discover the latest Zaracle updates, releases, and automation
                  ideas.
                </h3>

                <Link
                  to="/resources"
                  onClick={closeMenus}
                  className="mt-5 inline-flex items-center gap-2 text-base font-bold text-primary"
                >
                  See what’s new
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="relative h-36 overflow-hidden bg-gradient-to-br from-accent/25 via-sky-100 to-secondary">
                <div className="absolute left-6 top-6 h-20 w-28 rounded-2xl bg-white shadow-lg" />
                <div className="absolute left-12 top-12 h-20 w-32 rounded-2xl border border-accent/30 bg-white/80 shadow-xl" />
                <div className="absolute right-8 top-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent text-white shadow-lg">
                  <BookOpen className="h-9 w-9" />
                </div>
              </div>
            </div>
          </div>
        </MegaWrapper>
      )}

      {mobileOpen && (
        <div className="border-t border-border bg-white lg:hidden">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {["Products", "Solutions", "Resources", "Pricing", "Enterprise"].map(
              (item) => (
                <li key={item}>
                  <Link
                    to={
                      item === "Pricing"
                        ? "/pricing"
                        : item === "Enterprise"
                        ? "/enterprise"
                        : item === "Products"
                        ? "/products"
                        : item === "Solutions"
                        ? "/solutions"
                        : "/resources"
                    }
                    onClick={closeMenus}
                    className="block py-3 text-lg font-semibold hover:text-primary"
                  >
                    {item}
                  </Link>
                </li>
              )
            )}

            <li>
              <Link
                to="/contact"
                onClick={closeMenus}
                className="block py-3 text-lg font-semibold hover:text-primary"
              >
                Contact Sales
              </Link>
            </li>

            <li>
              <Link
                to="/login"
                onClick={closeMenus}
                className="block py-3 text-lg font-semibold hover:text-primary"
              >
                Log in
              </Link>
            </li>

            <li className="pt-3">
              <Link
                to="/signup"
                onClick={closeMenus}
                className="block rounded-lg bg-accent px-5 py-3 text-center text-base font-bold text-accent-foreground"
              >
                Try Zaracle for free
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function MegaWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-x-0 top-full hidden border-b border-border bg-white shadow-xl lg:block">
      <div className="mx-auto max-w-[1400px] px-8 py-8">
        {children}

        <div className="mt-8 flex items-center gap-6 border-t border-border pt-6">
          <Link
            to="/signup"
            className="rounded-lg bg-accent px-7 py-3 text-base font-bold text-accent-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Try Zaracle for free
          </Link>

          <Link
            to="/contact"
            className="rounded-lg border border-foreground px-7 py-3 text-base font-bold text-foreground transition-all hover:bg-foreground hover:text-white"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </div>
  );
}

function MegaTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-sm font-bold uppercase tracking-[0.25em] text-slate-500">
      {children}
    </h4>
  );
}

function SideCard({
  icon: Icon,
  title,
  link,
}: {
  icon: typeof Laptop;
  title: string;
  link: string;
}) {
  return (
    <Link
      to="/contact"
      className="group flex gap-4 rounded-2xl bg-secondary/60 p-4 transition-all hover:-translate-y-1 hover:bg-secondary hover:shadow-lg"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-primary">
        <Icon className="h-6 w-6" />
      </span>

      <span>
        <span className="block text-lg font-bold leading-tight text-foreground">
          {title}
        </span>

        <span className="mt-2 inline-flex items-center gap-2 text-base font-bold text-primary">
          {link}
          <ArrowRight className="h-4 w-4" />
        </span>
      </span>
    </Link>
  );
}