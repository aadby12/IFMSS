import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminUser, getAuthUser } from "@/lib/admin-auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const admin = await getAdminUser();
  if (admin) redirect("/admin");

  const authed = await getAuthUser();
  if (authed?.email) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }

  const sp = await searchParams;
  const err = Array.isArray(sp.error) ? sp.error[0] : sp.error;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-brand">
          IFMSS
        </p>
        <h1 className="mt-2 text-center text-xl font-semibold text-foreground">
          Admin sign in
        </h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Use the account created in Supabase Authentication.
        </p>
        {err === "unauthorized" ? (
          <p
            className="mt-4 rounded-md bg-amber-50 px-3 py-2 text-center text-sm text-amber-900"
            role="alert"
          >
            This email is not allowed for admin access. Check{" "}
            <code className="rounded bg-amber-100 px-1">ADMIN_EMAILS</code> in
            your environment.
          </p>
        ) : null}
        <div className="mt-6">
          <LoginForm />
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="text-brand hover:underline">
            ← Back to site
          </Link>
        </p>
      </div>
    </div>
  );
}
