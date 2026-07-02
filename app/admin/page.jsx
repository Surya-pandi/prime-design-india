import { redirect } from "next/navigation";
import AdminPanel from "../../components/admin/AdminPanel";
import { getAdminSession } from "../../lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return <AdminPanel email={session.user.email} />;
}
