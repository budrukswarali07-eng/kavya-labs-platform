import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { initialUsers } from "../../../lib/mockAdminData";

let usersStore = [...initialUsers];

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized. Please sign in." });
  }
  if (session.user?.role !== "ADMIN") {
    return res.status(403).json({ error: "Forbidden. Admin access required." });
  }

  if (req.method === "GET") {
    return res.status(200).json({ users: usersStore });
  }

  if (req.method === "PATCH") {
    const { id, role, status } = req.body || {};
    const validRoles = ["ADMIN", "USER", "VIEWER"];
    const validStatuses = ["Active", "Suspended"];

    if (!id) {
      return res.status(400).json({ error: "User id is required." });
    }
    if (role && !validRoles.includes(role)) {
      return res.status(400).json({ error: "Invalid role." });
    }
    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status." });
    }

    const index = usersStore.findIndex((u) => u.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "User not found." });
    }

    usersStore[index] = {
      ...usersStore[index],
      ...(role ? { role } : {}),
      ...(status ? { status } : {}),
    };

    return res.status(200).json({ user: usersStore[index] });
  }

  res.setHeader("Allow", ["GET", "PATCH"]);
  return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
}
