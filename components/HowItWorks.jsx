const STEPS = [
  {
    step: "01",
    title: "Connect Your Knowledge & Tools",
    detail:
      "Ingest internal SOPs, PDFs, and REST webhooks into an isolated workspace index in under five minutes.",
  },
  {
    step: "02",
    title: "Define Guardrails & Auth Policies",
    detail:
      "Authenticate users via Google OAuth and assign role-based permissions for query, approval, and admin scopes.",
  },
  {
    step: "03",
    title: "Monitor & Scale in Production",
    detail:
      "Inspect live analytics, user activity, and citation accuracy from the Kavya Labs administrative dashboard.",
  },
];

const ROADMAP = [
  {
    week: "Week 1 • Live Now",
    title: "Public Landing Experience",
    status: "Shipped",
    items: "Responsive Hero, Interactive Sandbox, Feature Grid, Lead Capture",
  },
  {
    week: "Week 2 • Next",
    title: "User Authentication",
    status: "Planned",
    items: "NextAuth.js integration, Google OAuth sign-in, protected routes",
  },
  {
    week: "Week 3 • Investor Demo",
    title: "Admin Dashboard",
    status: "Planned",
    items: "User management table, role controls, usage & latency analytics",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-b border-slate-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Architecture & Delivery Plan
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From raw data to governed AI in three steps
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <span className="text-xs font-bold tracking-widest text-indigo-400">
                STEP {item.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div
          id="roadmap"
          className="mt-16 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-white">
                Investor Demo Release Milestones
              </h3>
              <p className="text-sm text-slate-400">
                Incremental weekly shipping cadence for Kavya Labs v1.0
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-300">
              Milestone 1 of 3 Complete
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ROADMAP.map((m) => (
              <div
                key={m.week}
                className="rounded-xl border border-slate-800 bg-slate-950/80 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-400">
                    {m.week}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                      m.status === "Shipped"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
                <p className="mt-2 font-semibold text-white">{m.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {m.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
