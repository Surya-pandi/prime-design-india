import { createAdminClient } from "./supabase/admin";
import { createClient as createServerClient } from "./supabase/server";

export async function getAdminSession() {
  try {
    const supabase = await createServerClient();
    const {
      data: { user },
      error
    } = await supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    const admin = createAdminClient();
    const { data: membership } = await admin
      .from("admin_users")
      .select("user_id, email")
      .eq("user_id", user.id)
      .maybeSingle();

    return membership ? { user, membership, admin } : null;
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    return {
      error: Response.json({ error: "Admin authentication required." }, { status: 401 })
    };
  }

  return session;
}
