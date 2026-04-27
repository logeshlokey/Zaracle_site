const stats = [
  { value: "10x", label: "More work delivered", description: "Teams ship projects faster with AI-assisted planning." },
  { value: "60%", label: "Less status meetings", description: "Real-time dashboards keep everyone aligned automatically." },
  { value: "30K+", label: "Organizations trust us", description: "From scrappy startups to Fortune 500 enterprises." },
];

export function StatsSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
          Do <span className="text-gradient-green">10x more.</span> Burn out less.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Stop wasting your best people on tasks that AI can do in seconds. Here's how Zaracle helps teams reclaim their time.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-6xl font-bold text-gradient-green md:text-7xl">{stat.value}</div>
            <h3 className="mt-3 text-lg font-bold">{stat.label}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
