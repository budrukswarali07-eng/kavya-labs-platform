# Kavya Labs — Enterprise AI Workflow Platform (Level 01 • Week 2)

Public landing page and Google OAuth authentication system for **Kavya Labs** (Bengaluru AI Startup), built as Milestone 2 of a 3-week incremental product build ahead of the investor demo.

- **Live Deployment URL:** https://kavya-labs-platform.vercel.app
- **GitHub Repository URL:** https://github.com/budrukswarali07-eng/kavya-labs-platform

## Tech Stack
- **Framework:** Next.js 14 (Pages Router)
- **Authentication:** NextAuth.js v4 + Google OAuth 2.0 (JWT session strategy)
- **Styling:** Tailwind CSS 3
- **Deployment:** Vercel

## Features Implemented
### Week 1 — Landing Page
- Responsive Navbar, Hero & CTA (`#hero`), Capabilities Grid (`#features`), 3-Week Architecture (`#how-it-works`), Validated Demo CTA (`#demo-cta`), and Footer (`#footer`).

### Week 2 — User Authentication
- **NextAuth API Route (`pages/api/auth/[...nextauth].js`):** Google OAuth provider with JWT callbacks attaching `role` and `provider` metadata.
- **Custom Sign In Page (`pages/auth/signin.js`):** Responsive Google Sign-In UI with friendly OAuth error handling.
- **Protected Workspace (`pages/dashboard.js`):** Server-side session check via `getServerSession`, redirecting unauthenticated visitors to `/auth/signin`.
- **Session-Aware Navbar (`components/Navbar.jsx`):** Live `Sign In with Google`, `Dashboard`, and `Sign Out` controls across desktop and mobile menus.

## Environment Variables Setup
Copy `.env.example` to `.env.local` for local development and configure the same keys in **Vercel → Project Settings → Environment Variables**:

```bash
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_SECRET=your_generated_secret
NEXTAUTH_URL=https://kavya-labs-platform.vercel.app
```

Add this **Authorized Redirect URI** in Google Cloud Console:
`https://kavya-labs-platform.vercel.app/api/auth/callback/google`

## Local Setup
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.
