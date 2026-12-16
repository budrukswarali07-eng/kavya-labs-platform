# BRD Analysis, Clarification & Project Scope — Kavya Labs (Level 01)

## 1. Three-Pass BRD Analysis
- **Pass 1 (Intent):** Rohan Mehta (Founder, Kavya Labs — Bengaluru AI startup) needs a clean, credible web platform delivered incrementally over three weekly milestones ahead of an investor demo.
- **Pass 2 (Deliverables):**
  - **Week 1:** Public Landing Page (`Navbar`, `Hero`, `Features`, `How It Works / Roadmap`, `Demo CTA`, `Footer`) deployed on Vercel.
  - **Week 2:** User Authentication (`NextAuth.js` + `Google OAuth` sign-in and protected user routes).
  - **Week 3:** Admin Dashboard (User management table, role controls, and platform analytics).
- **Pass 3 (Gaps & Ambiguities Identified):**
  1. *Missing Specifics:* Exact product copy, feature set, and branding palette for Kavya Labs.
  2. *Assumed Stack:* Multi-week progression requires a framework supporting both static/SSR landing pages and server-side OAuth/API routes (resolved by selecting **Next.js 14 + Tailwind CSS** from Day 1).
  3. *Undefined Edge Cases:* Mobile navigation collapse, empty/invalid email submissions on the demo request form, and graceful unauthenticated fallback states prior to Week 2 OAuth wiring.
  4. *Scope Creep Boundaries:* Live LLM inference backend, billing/Stripe subscriptions, and multi-tenant database provisioning are explicitly deferred out of Week 1 scope.

## 2. Clarification Summary & Working Assumptions
- **Confirmed Understanding:** Build a responsive, investor-ready landing page for Kavya Labs in Week 1 that establishes brand credibility and prepares the codebase for Week 2 NextAuth + Google OAuth and Week 3 Admin Dashboard.
- **Closed-Ended Questions Surfaced:**
  1. Should the Week 1 landing page capture demo/waitlist leads via a validated frontend form before Google OAuth is enabled in Week 2? *(Assumed: Yes, client-side validated demo request form.)*
  2. Should the visual design target a dark, modern developer/AI SaaS aesthetic with mobile responsiveness? *(Assumed: Yes, mobile-first responsive dark theme.)*
  3. Will Weeks 2 and 3 build incrementally inside this same Next.js repository? *(Assumed: Yes, modular component architecture.)*

## 3. Milestone Plan (Applying the Three-Times Rule)
Optimistic UI build time (~4 hours) multiplied by 3x (~12 hours across Week 1) broken into demo-able checkpoints:
- **Checkpoint 1 (Day 2):** Next.js + Tailwind scaffold, responsive `Navbar`, and `Hero` section with interactive workflow preview.
- **Checkpoint 2 (Day 4):** `Features` grid, `How It Works` architecture section, 3-week release roadmap, and validated `DemoCTA` form.
- **Checkpoint 3 (Day 6):** `Footer`, SEO metadata, mobile viewport QA, `README.md` + handoff docs, and Vercel production deployment.

## 4. Explicit Out-of-Scope (Week 1)
- Google OAuth / NextAuth session persistence *(scheduled for Week 2)*
- Admin user management & analytics tables *(scheduled for Week 3)*
- Payment gateway / billing integration
- External CRM or third-party email marketing webhook integration
