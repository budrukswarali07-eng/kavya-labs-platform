import { useState } from "react";

const ROLE_STYLES = {
  ADMIN: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
  USER: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  VIEWER: "bg-slate-500/20 text-slate-300 border-slate-500/40",
};

export default function UserTable({ users, setUsers }) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [savingId, setSavingId] = useState(null);
  const [feedback, setFeedback] = useState("");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "ALL" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleUpdate = async (id, payload) => {
    setSavingId(id);
    setFeedback("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");

      setUsers((prev) => prev.map((u) => (u.id === id ? data.user : u)));
      setFeedback(`Updated ${data.user.name} successfully.`);
    } catch (err) {
      setFeedback(`Error: ${err.message}`);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <section
      id="user-management"
      className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur"
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">User Management</h2>
          <p className="text-sm text-slate-400">
            Manage workspace roles and account status.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or email..."
            className="rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
          >
            <option value="ALL">All Roles</option>
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
            <option value="VIEWER">VIEWER</option>
          </select>
        </div>
      </div>

      {feedback && (
        <div className="mb-4 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-200">
          {feedback}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm text-slate-300">
          <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="py-3 pr-4">User</th>
              <th className="py-3 pr-4">Role</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Last Active</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-white/[0.02]">
                <td className="py-4 pr-4">
                  <div className="font-medium text-white">{user.name}</div>
                  <div className="text-xs text-slate-400">{user.email}</div>
                </td>
                <td className="py-4 pr-4">
                  <select
                    disabled={savingId === user.id}
                    value={user.role}
                    onChange={(e) => handleUpdate(user.id, { role: e.target.value })}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold focus:outline-none ${ROLE_STYLES[user.role]}`}
                  >
                    <option value="ADMIN" className="bg-slate-900 text-white">ADMIN</option>
                    <option value="USER" className="bg-slate-900 text-white">USER</option>
                    <option value="VIEWER" className="bg-slate-900 text-white">VIEWER</option>
                  </select>
                </td>
                <td className="py-4 pr-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.status === "Active"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-rose-500/15 text-rose-300"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="py-4 pr-4 text-slate-400">{user.lastActive}</td>
                <td className="py-4 text-right">
                  <button
                    disabled={savingId === user.id}
                    onClick={() =>
                      handleUpdate(user.id, {
                        status: user.status === "Active" ? "Suspended" : "Active",
                      })
                    }
                    className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10 disabled:opacity-50"
                  >
                    {savingId === user.id
                      ? "Saving..."
                      : user.status === "Active"
                      ? "Suspend"
                      : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
