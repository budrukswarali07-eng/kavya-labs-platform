export default function Footer() {
  return (
    <footer id="footer" className="border-t border-slate-800/80 bg-slate-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-bold text-slate-950">
                KL
              </div>
              <span className="text-base font-bold text-white">Kavya Labs</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Enterprise AI workflow infrastructure built in HSR Layout,
              Bengaluru. Grounded, auditable, and engineered for speed.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Product
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>
                <a href="#features" className="hover:text-white">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white">
                  Architecture
                </a>
              </li>
              <li>
                <a href="#roadmap" className="hover:text-white">
                  Release Roadmap
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>Bengaluru, Karnataka, India</li>
              <li>
                <a
                  href="mailto:founders@kavyalabs.ai"
                  className="hover:text-white"
                >
                  founders@kavyalabs.ai
                </a>
              </li>
              <li>
                <a href="#demo-cta" className="hover:text-white">
                  Investor Relations
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Kavya Labs Technologies Pvt. Ltd. All rights reserved.</p>
          <p>Milestone 1 • Landing Page Release</p>
        </div>
      </div>
    </footer>
  );
}
