const FEATURES = [
  {
    title: "Grounded Knowledge Retrieval",
    description:
      "Connect PDFs, SOPs, and internal wikis with citation-backed answers so every AI decision links directly to verified source text.",
    badge: "RAG Core",
  },
  {
    title: "Role-Based Access & OAuth",
    description:
      "Enterprise Google OAuth and granular workspace permissions ensure team members only query data authorized for their role.",
    badge: "Week 2 Ready",
  },
  {
    title: "Human-in-the-Loop Approvals",
    description:
      "Configure confidence thresholds that automatically pause high-stakes actions for one-click manager review before execution.",
    badge: "Governance",
  },
  {
    title: "Real-Time Admin Telemetry",
    description:
      "Track token usage, active seats, response latency, and audit trails from a unified administrative control plane.",
    badge: "Week 3 Ready",
  },
  {
    title: "Multi-Model Routing",
    description:
      "Automatically balance cost and reasoning depth across frontier LLMs with instant failover and zero vendor lock-in.",
    badge: "Reliability",
  },
  {
    title: "India-First Data Residency",
    description:
      "Deploy isolated tenant environments in Mumbai (ap-south-1) with encryption at rest and strict zero-training guarantees.",
    badge: "Compliance",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="border-b border-slate-800/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Platform Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineered for reliable production AI
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Everything required to take an AI workflow from founder prototype to
            audited enterprise deployment.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-indigo-500/40 hover:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 ring-1 ring-inset ring-indigo-500/25">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.8"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                  {feature.badge}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-white group-hover:text-indigo-300">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
