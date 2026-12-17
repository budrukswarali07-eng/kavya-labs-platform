import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { analyticsByRange } from "../../../lib/mockAdminData";

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized. Please sign in." });
  }
  if (session.user?.role !== "ADMIN") {
    return res.status(403).json({ error: "Forbidden. Admin access required." });
  }

  const range = req.query.range || "7D";
  const data = analyticsByRange[range] || analyticsByRange["7D"];

  return res.status(200).json({ range, ...data });
}
