# Milestone 2 Handoff — User Authentication (NextAuth + Google OAuth)

## Summary
Implemented production-ready Google OAuth 2.0 authentication on top of the Week 1 Kavya Labs Next.js 14 landing page using **NextAuth.js v4** with JWT sessions and server-side route protection.

## Files Added / Updated
- `pages/api/auth/[...nextauth].js` — Configures `GoogleProvider`, JWT session strategy (24-hour max age), role/provider callbacks, and custom sign-in/error routes.
- `pages/_app.js` — Wraps the application in `SessionProvider`.
- `pages/auth/signin.js` — Custom responsive Sign In page with Google OAuth button, contextual error messages, and authenticated redirect.
- `pages/dashboard.js` — Server-side protected workspace route using `getServerSession`; unauthenticated users redirect to `/auth/signin?callbackUrl=/dashboard`.
- `components/Navbar.jsx` — Upgraded from Week 1's disabled preview button to live `Sign In with Google`, `Dashboard`, and `Sign Out` controls synced to session state.
- `.env.example` — Documents required environment variables (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`).

## Environment Variables Required (Vercel & Local)
| Variable | Description |
| :--- | :--- |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 Client ID from Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | OAuth 2.0 Client Secret from Google Cloud Console |
| `NEXTAUTH_SECRET` | Random secret generated via `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `https://kavya-labs-platform.vercel.app` (prod) or `http://localhost:3000` (local) |

## Verification Checklist
- [ ] `npm install next-auth` installed cleanly.
- [ ] `npm run build` succeeds with zero errors.
- [ ] Unauthenticated visit to `/dashboard` redirects to `/auth/signin?callbackUrl=/dashboard`.
- [ ] Google Cloud OAuth Authorized Redirect URI includes `https://kavya-labs-platform.vercel.app/api/auth/callback/google`.
- [ ] All environment variables configured in Vercel Project Settings.
