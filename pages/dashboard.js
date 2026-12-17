import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { signOut } from "next-auth/react";
import { authOptions } from "./api/auth/[...nextauth]";

export default function Dashboard({ user }) {
  const isAdmin = user?.role === "ADMIN";
  const firstName = user?.name ? user.name.split(" ")[0] : "User";

  return (
    <div className="min-h-screen bg-[#070B14] text-white">
      <header className="border-b border-white/10 bg-[#070B14]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              KL
            </div>
            <span className="text-lg font-semibold tracking-tight text-white">
              Kavya Labs
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Authenticated via Google OAuth
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
              Welcome, {firstName}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Your protected Milestone 2 workspace is active. Role:{" "}
              <span className="font-semibold text-indigo-300">{user?.role || "USER"}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isAdmin && (
              <Link
                href="/admin"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Admin Dashboard
              </Link>
            )}
            <Link
              href="/"
              className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              View Landing Page
            </Link>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
            <p className="text-xs font-medium text-slate-400">Active Session</p>
            <p className="mt-3 text-xl font-semibold text-white">JWT Strategy (24h)</p>
            <p className="mt-2 text-xs text-slate-500">Provider: Google OAuth 2.0</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
            <p className="text-xs font-medium text-slate-400">Account Email</p>
            <p className="mt-3 truncate text-xl font-semibold text-white">
              {user?.email}
            </p>
            <p className="mt-2 text-xs text-emerald-400">Verified by Google</p>
          </div>

          {isAdmin ? (
            <Link
              href="/admin"
              className="group block rounded-2xl border border-indigo-500/30 bg-slate-900/50 p-6 transition hover:border-indigo-400 hover:bg-slate-900/80"
            >
              <p className="text-xs font-medium text-indigo-300">Week 3 Milestone</p>
              <p className="mt-3 flex items-center justify-between text-xl font-semibold text-white">
                Admin Dashboard
                <span className="text-sm text-indigo-400 transition group-hover:translate-x-1">
                  →
                </span>
              </p>
              <p className="mt-2 text-xs text-slate-400">
                User management &amp; analytics (Week 3)
              </p>
            </Link>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6">
              <p className="text-xs font-medium text-slate-400">Next Milestone</p>
              <p className="mt-3 text-xl font-semibold text-white">Admin Dashboard</p>
              <p className="mt-2 text-xs text-slate-500">
                Admin access required
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) {
    return {
      redirect: {
        destination: "/auth/signin?callbackUrl=/dashboard",
        permanent: false,
      },
    };
  }

  return {
    props: {
      user: session.user,
    },
  };
}
