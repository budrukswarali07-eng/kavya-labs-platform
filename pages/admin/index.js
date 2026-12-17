import { useEffect, useState } from "react";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]";
import UserTable from "../../components/admin/UserTable";

export default function AdminDashboard({ user, isAuthorized }) {
  const [range, setRange] = useState("7D");
  const [analytics, setAnalytics] = useState({ kpis: [], series: [] });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthorized) return;
    let active = true;
    setLoading(true);

    Promise.all([
      fetch(`/api/admin/analytics?range=${range}`).then((r) => r.json()),
      fetch("/api/admin/users").then((r) => r.json()),
    ])
      .then(([analyticsData, usersData]) => {
        if (!active) return;
        setAnalytics(analyticsData);
        setUsers(usersData.users || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [range, isAuthorized]);

  if (!isAuthorized) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
        <div className="max-w-md rounded-2xl border border-rose-500/30 bg-slate-900 p-8">
          <h1 className="text-2xl font-bold text-rose-400">403 — Access Denied</h1>
          <p className="mt-3 text-sm text-slate-300">
            Signed in as <span className="font-medium text-white">{user?.email}</span>, which does not have Admin permissions.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-lg font-bold tracking-tight text-white">
              Kavya Labs
            </Link>
            <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
              Admin
            </span>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/dashboard" className="text-slate-300 hover:text-white">
              Dashboard
            </Link>
            <a href="#analytics" className="text-slate-300 hover:text-white">
              Analytics
            </a>
            <a href="#user-management" className="text-slate-300 hover:text-white">
              Users
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        <section id="admin-overview" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">
              Signed in as {user.name} ({user.email}) · Role: {user.role}
            </p>
          </div>
          <div className="flex gap-2">
            {["7D", "30D", "90D"].map((item) => (
              <button
                key={item}
                onClick={() => setRange(item)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  range === item
                    ? "bg-indigo-600 text-white"
                    : "border border-white/10 text-slate-300 hover:bg-white/5"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section id="analytics" className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(analytics.kpis || []).map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {kpi.label}
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-white">{kpi.value}</span>
                  <span className="text-xs font-semibold text-emerald-400">
                    {kpi.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
            <h2 className="mb-4 text-lg font-semibold">Workflow Execution Trend ({range})</h2>
            <div className="flex h-48 items-end gap-4">
              {(analytics.series || []).map((point) => (
                <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full max-w-[56px] rounded-t-lg bg-gradient-to-t from-indigo-600 to-cyan-400 transition-all"
                    style={{ height: `${point.value}%` }}
                  />
                  <span className="text-xs text-slate-400">{point.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {loading ? (
          <p className="text-sm text-slate-400">Loading users...</p>
        ) : (
          <UserTable users={users} setUsers={setUsers} />
        )}
      </main>
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) {
    return {
      redirect: {
        destination: "/auth/signin?callbackUrl=/admin",
        permanent: false,
      },
    };
  }

  return {
    props: {
      user: session.user,
      isAuthorized: session.user?.role === "ADMIN",
    },
  };
}
