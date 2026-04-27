import { Link } from "@tanstack/react-router";
import {
  Linkedin,
  Github,
  Instagram,
  Youtube,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Zaracle", to: "/" },
      { label: "Our Team", to: "/resources" },
      { label: "Careers", to: "/resources" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "AI / ML Solutions", to: "/solutions" },
      { label: "Full Stack Development", to: "/solutions" },
      { label: "UI/UX Design", to: "/solutions" },
      { label: "R&D Solutions", to: "/solutions" },
      { label: "Marketing Strategy", to: "/solutions" },
      { label: "Sales Outreach", to: "/solutions" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Automation Platform", to: "/products" },
      { label: "AI Agents", to: "/products" },
      { label: "Workflow Builder", to: "/products" },
      { label: "Analytics Dashboard", to: "/products" },
      { label: "Integrations", to: "/products" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", to: "/resources" },
      { label: "Case Studies", to: "/resources" },
      { label: "Documentation", to: "/resources" },
      { label: "Support", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/resources" },
      { label: "Terms of Service", to: "/resources" },
      { label: "Cookie Policy", to: "/resources" },
      { label: "Compliance", to: "/enterprise" },
    ],
  },
] as const;

const socials = [
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "GitHub", href: "#", icon: Github },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "YouTube", href: "#", icon: Youtube },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-white">
      <style>
        {`
          @keyframes footerGlow {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          .footer-gradient-text {
            background: linear-gradient(90deg, #06b6d4, #2563eb, #7c3aed, #06b6d4);
            background-size: 300% 300%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: footerGlow 5s ease infinite;
          }
        `}
      </style>

      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <div className="mb-12 grid gap-6 rounded-3xl bg-secondary/40 p-7 shadow-sm md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">
              Zaracle Private Limited
            </p>

            <h3 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
              Build, automate, and scale with{" "}
              <span className="footer-gradient-text">intelligent teams</span>
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              From AI automation to full-stack development, design, marketing,
              and outreach — Zaracle helps businesses move faster with
              technology-first solutions.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1fr_1fr]">
          <div>
            <Logo />

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Zaracle Private Limited delivers AI, software, automation, and
              digital growth solutions for startups, enterprises, and modern
              businesses.
            </p>

            <div className="mt-5 space-y-2.5 text-sm text-muted-foreground">
              <a
                href="mailto:contact@zaracle.com"
                className="flex items-center gap-2.5 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4 text-primary" />
                contact@zaracle.com
              </a>

              <a
                href="tel:+919025390019"
                className="flex items-center gap-2.5 transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4 text-primary" />
                +91 90253 90019
              </a>

              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-primary" />
                India
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-accent hover:text-accent-foreground hover:shadow-md"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-foreground">
                {col.title}
              </h4>

              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span className="h-1 w-1 rounded-full bg-primary/40 opacity-0 transition-all group-hover:opacity-100" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t secondary-bg/90 ">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Zaracle Private Limited. All rights reserved.</p>

          <p className="max-w-xl md:text-right">
            All trademarks, logos, and brand names belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}