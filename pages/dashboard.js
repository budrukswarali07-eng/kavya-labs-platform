import { getServerSession } from 'next-auth/next';
import { signOut, useSession } from 'next-auth/react';
import Head from 'next/head';
import Link from 'next/link';
import { authOptions } from './api/auth/[...nextauth]';

export default function DashboardPage({ initialUser }) {
  const { data: session } = useSession();
  const user = session?.user || initialUser;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Head>
        <title>Workspace Dashboard — Kavya Labs</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold">KL</span>
            Kavya Labs
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-white">{user?.name || 'Authenticated User'}</p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/' })}
              className="rounded-lg border border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-rose-500/60 hover:text-rose-200"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/30">
              Authenticated via Google OAuth
            </span>
            <h1 className="mt-3 text-3xl font-bold text-white">
              Welcome, {user?.name?.split(' ')[0] || 'Developer'}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Your protected Milestone 2 workspace is active. Role: <span className="font-mono text-indigo-300">{user?.role || 'member'}</span>
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-900"
          >
            View Landing Page
          </Link>
        </div>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-sm font-medium text-slate-400">Active Session</h2>
            <p className="mt-2 text-lg font-semibold text-white">JWT Strategy (24h)</p>
            <p className="mt-1 text-xs text-slate-500">Provider: Google OAuth 2.0</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-sm font-medium text-slate-400">Account Email</h2>
            <p className="mt-2 truncate text-lg font-semibold text-white">{user?.email}</p>
            <p className="mt-1 text-xs text-emerald-400">Verified by Google</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-sm font-medium text-slate-400">Next Milestone</h2>
            <p className="mt-2 text-lg font-semibold text-white">Admin Dashboard</p>
            <p className="mt-1 text-xs text-slate-500">User management &amp; analytics (Week 3)</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) {
    return {
      redirect: {
        destination: '/auth/signin?callbackUrl=/dashboard',
        permanent: false,
      },
    };
  }

  return {
    props: {
      initialUser: {
        name: session.user?.name || null,
        email: session.user?.email || null,
        image: session.user?.image || null,
        role: session.user?.role || 'member',
      },
    },
  };
}
