import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminTopbar } from "@/components/admin/topbar";
import { RequireRole } from "@/components/auth/require-role";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-paper">
      <AdminSidebar />
      <div className="flex flex-1 flex-col">
        <AdminTopbar />
        <main className="flex-1 px-5 py-8 md:px-10 md:py-12">
          <RequireRole role="admin">{children}</RequireRole>
        </main>
      </div>
    </div>
  );
}
