const rows = [
  [
    { name: "Microsoft", logo: "https://cdn.simpleicons.org/microsoft" },
    { name: "Google", logo: "https://cdn.simpleicons.org/google" },
    { name: "Adobe", logo: "https://cdn.simpleicons.org/adobe" },
    { name: "Salesforce", logo: "https://cdn.simpleicons.org/salesforce" },
    { name: "Zoom", logo: "https://cdn.simpleicons.org/zoom" },
    { name: "Tableau", logo: "https://cdn.simpleicons.org/tableau" },
    { name: "MS Teams", logo: "https://cdn.simpleicons.org/microsoftteams" },
    { name: "Slack", logo: "https://cdn.simpleicons.org/slack" },
  ],
  [
    { name: "Outlook", logo: "https://cdn.simpleicons.org/microsoftoutlook" },
    { name: "Google Drive", logo: "https://cdn.simpleicons.org/googledrive" },
    { name: "OneDrive", logo: "https://cdn.simpleicons.org/microsoftonedrive" },
    { name: "GitHub", logo: "https://cdn.simpleicons.org/github" },
    { name: "Gmail", logo: "https://cdn.simpleicons.org/gmail" },
    { name: "Calendar", logo: "https://cdn.simpleicons.org/googlecalendar" },
    { name: "Dropbox", logo: "https://cdn.simpleicons.org/dropbox" },
    { name: "MS Excel", logo: "https://cdn.simpleicons.org/microsoftexcel" },
  ],
  [
    { name: "Asana", logo: "https://cdn.simpleicons.org/asana" },
    { name: "Okta", logo: "https://cdn.simpleicons.org/okta" },
    { name: "HubSpot", logo: "https://cdn.simpleicons.org/hubspot" },
    { name: "Jira", logo: "https://cdn.simpleicons.org/jira" },
    { name: "Oracle", logo: "https://cdn.simpleicons.org/oracle" },
    { name: "GitLab", logo: "https://cdn.simpleicons.org/gitlab" },
    { name: "Notion", logo: "https://cdn.simpleicons.org/notion" },
    { name: "Figma", logo: "https://cdn.simpleicons.org/figma" },
  ],
];

function Pill({ name, logo }: { name: string; logo: string }) {
  return (
    <button
      type="button"
      className="group inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-secondary px-5 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
        <img
          src={logo}
          alt={name}
          className="h-4 w-4 object-contain"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            const parent = e.currentTarget.parentElement;
            if (parent) {
              parent.innerHTML = `<span style="font-size:11px;font-weight:700;">${name[0]}</span>`;
            }
          }}
        />
      </span>

      <span className="whitespace-nowrap text-sm font-semibold text-foreground md:text-base">
        {name}
      </span>
    </button>
  );
}

function MovingRow({
  row,
  reverse = false,
}: {
  row: { name: string; logo: string }[];
  reverse?: boolean;
}) {
  const duplicated = [...row, ...row, ...row];

  return (
    <div className="relative flex overflow-hidden">
      <div
        className={`flex min-w-max gap-3 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {duplicated.map((item, index) => (
          <Pill key={`${item.name}-${index}`} {...item} />
        ))}
      </div>
    </div>
  );
}

export function IntegrationsSection() {
  return (
    <section className="overflow-hidden bg-background px-6 py-24">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.333%); }
          }

          @keyframes marquee-reverse {
            0% { transform: translateX(-33.333%); }
            100% { transform: translateX(0); }
          }

          .animate-marquee {
            animation: marquee 28s linear infinite;
          }

          .animate-marquee-reverse {
            animation: marquee-reverse 28s linear infinite;
          }

          .animate-marquee:hover,
          .animate-marquee-reverse:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Integrate apps with just a few clicks
          </h2>

          <p className="mt-5 text-lg text-muted-foreground">
            Stop wasting time switching between apps. Zaracle Integrate enables
            you to create custom integrations, sync your data fast, and fully
            automate your workflows.
          </p>
        </div>

        <div className="relative space-y-4">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />

          {rows.map((row, index) => (
            <MovingRow key={index} row={row} reverse={index % 2 === 1} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-accent-foreground shadow-[var(--shadow-soft)] transition-all hover:bg-[var(--accent-hover)]"
          >
            Browse all 400+ integrations →
          </a>
        </div>
      </div>
    </section>
  );
}