import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireDashboardAdmin } from "@/lib/admin-auth";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireDashboardAdmin();
  const email = user.email ?? user.id;

  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      <AdminSidebar email={email} />
      <div className="flex min-h-0 flex-1 flex-col">
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
