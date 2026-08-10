"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { type Role } from "@/lib/api";

export function RequireRole({
  role,
  children,
}: {
  role: Role | "any";
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (role !== "any" && user.role !== role) {
      router.replace(user.role === "admin" ? "/admin" : "/dashboard");
    }
  }, [loading, user, role, router]);

  if (loading || !user || (role !== "any" && user.role !== role)) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="size-6 animate-spin rounded-full border-2 border-line border-t-ink" />
      </div>
    );
  }

  return <>{children}</>;
}
