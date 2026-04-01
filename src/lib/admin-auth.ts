import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function isEmailAllowed(email: string): boolean {
  const raw = process.env.ADMIN_EMAILS?.trim();
  if (!raw) return true;
  const allowed = raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(email.toLowerCase());
}

export async function getAuthUser(): Promise<User | null> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) return null;
  return user;
}

/**
 * User may use the admin dashboard (allowed email, or any email if ADMIN_EMAILS unset).
 */
export async function getAdminUser(): Promise<User | null> {
  const user = await getAuthUser();
  if (!user?.email) return null;
  if (!isEmailAllowed(user.email)) return null;
  return user;
}

/**
 * Use in admin dashboard layout: redirects guests; signs out and redirects if email not allowlisted.
 */
export async function requireDashboardAdmin(): Promise<User> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user?.email) redirect("/admin/login");

  if (!isEmailAllowed(user.email)) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }

  return user;
}
