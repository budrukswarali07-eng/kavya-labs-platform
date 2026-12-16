# Kavya Labs — Enterprise AI Workflow Platform (Level 01 • Week 1)

Public landing page and foundational Next.js architecture for **Kavya Labs** (Bengaluru AI Startup), built as Milestone 1 of a 3-week incremental product build ahead of the investor demo.

- **Live Deployment URL:** `https://your-project.vercel.app` *(update after Vercel deploy)*
- **GitHub Repository URL:** `https://github.com/budrukswarali07-eng/kavya-labs-platform`

## Tech Stack
- **Framework:** Next.js 14 (Pages Router)
- **Styling:** Tailwind CSS 3
- **Deployment:** Vercel
- **Planned Extensions:** NextAuth.js + Google OAuth (Week 2), Admin Dashboard & Analytics (Week 3)

## Features Implemented (Week 1)
- **Responsive Navbar (`components/Navbar.jsx`):** Sticky header with mobile menu toggle and Week 2 `Sign In` hook.
- **Hero & Interactive Sandbox (`components/Hero.jsx`):** Value proposition, key latency/security metrics, and interactive workflow switcher.
- **Capabilities Grid (`components/Features.jsx`):** 6 core enterprise AI capabilities with clear badges.
- **Architecture & 3-Week Roadmap (`components/HowItWorks.jsx`):** 3-step onboarding flow and investor demo milestone tracker.
- **Validated Demo Request CTA (`components/DemoCTA.jsx`):** Accessible client-side validation for name and work email edge cases.
- **Footer (`components/Footer.jsx`):** Bengaluru office details, navigation links, and copyright.

## Consulting & Scoping Documentation
- [`docs/BRD_CLARIFICATION_AND_SCOPE.md`](docs/BRD_CLARIFICATION_AND_SCOPE.md) — Three-pass BRD analysis, ambiguities/assumptions, Three-Times Rule milestones, and Out-of-Scope list.
- [`docs/HANDOFF_WEEK_1.md`](docs/HANDOFF_WEEK_1.md) — Milestone 1 handoff summary, edge cases handled, and reflection.

## Local Setup
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.
