import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopbar } from "@/components/dashboard/topbar";
import { RequireRole } from "@/components/auth/require-role";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-paper">
      <DashboardSidebar />
      <div className="flex flex-1 flex-col">
        <DashboardTopbar />
        <main className="flex-1 px-5 py-8 md:px-10 md:py-12">
          <RequireRole role="any">{children}</RequireRole>
        </main>
      </div>
    </div>
  );
}
