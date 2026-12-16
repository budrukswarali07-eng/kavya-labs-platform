import { useState } from "react";

const SAMPLE_WORKFLOWS = [
  {
    id: "ops",
    label: "Support Triage",
    prompt: "Route incoming enterprise tickets & draft grounded SLA replies",
    latency: "310 ms",
    accuracy: "99.2% grounded",
    output:
      "Classified P1 API Latency alert -> Assigned to Core Infra Pod -> Drafted response with live status page link.",
  },
  {
    id: "fin",
    label: "Invoice Audit",
    prompt: "Extract GST line items & flag vendor PO mismatches automatically",
    latency: "420 ms",
    accuracy: "99.6% extraction",
    output:
      "Verified 42 line items against PO #BLR-809 -> Flagged ₹14,500 duplicate freight surcharge for approval.",
  },
  {
    id: "sales",
    label: "Pipeline Briefs",
    prompt: "Synthesize discovery call transcripts into CRM deal summaries",
    latency: "280 ms",
    accuracy: "100% cited",
    output:
      "Identified 3 decision-makers, Q1 security compliance blocker, and generated tailored follow-up checklist.",
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState(SAMPLE_WORKFLOWS[0]);

  return (
    <section id="hero" className="relative overflow-hidden border-b border-slate-800/80 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl"
      >
        <div className="relative left-1/2 aspect-[1155/678] w-[42rem] -translate-x-1/2 bg-gradient-to-tr from-indigo-600/30 to-cyan-400/20 opacity-40 sm:w-[72rem]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Built in Bengaluru • Enterprise AI Workflow Engine
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Turn messy enterprise operations into{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                autonomous AI workflows.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Kavya Labs equips fast-moving Indian and global teams with
              auditable, low-latency AI agents that connect directly to your
              internal documents, APIs, and approval pipelines—with full human
              oversight.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#demo-cta"
                className="rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
              >
                Book Live Demo
              </a>
              <a
                href="#features"
                className="rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Explore Capabilities →
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-800/80 pt-8 sm:max-w-lg">
              <div>
                <p className="text-2xl font-bold text-white sm:text-3xl">10x</p>
                <p className="mt-1 text-xs text-slate-400">
                  Faster ops resolution
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  &lt;350ms
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Median inference latency
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  SOC2
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Zero-retention isolation
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-medium text-slate-400">
                    kavya-agent-runtime v1.0
                  </span>
                </div>
                <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                  Live Sandbox
                </span>
              </div>

              <div className="mt-4 flex gap-2">
                {SAMPLE_WORKFLOWS.map((wf) => {
                  const selected = wf.id === activeTab.id;
                  return (
                    <button
                      key={wf.id}
                      type="button"
                      onClick={() => setActiveTab(wf)}
                      className={`flex-1 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                        selected
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-800/80 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {wf.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Workflow Instruction
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {activeTab.prompt}
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                      Kavya Engine Output
                    </p>
                    <span className="text-[11px] text-slate-400">
                      {activeTab.latency} • {activeTab.accuracy}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                    {activeTab.output}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
