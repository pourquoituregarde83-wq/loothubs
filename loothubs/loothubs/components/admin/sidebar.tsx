"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutGrid, FolderTree, Package, LogOut, Globe, KeyRound } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/auth-provider";

const nav = [
  { href: "/admin", label: "Vue d'ensemble", icon: LayoutGrid },
  { href: "/admin/categories", label: "Catégories", icon: FolderTree },
  { href: "/admin/products", label: "Produits", icon: Package },
  { href: "/admin/keys", label: "Clés", icon: KeyRound },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <aside className="hidden h-screen w-[248px] shrink-0 flex-col border-r border-line bg-paper md:flex md:sticky md:top-0">
      <div className="flex h-16 items-center gap-2 px-6">
        <Link href="/">
          <Logo />
        </Link>
        <span className="rounded-full bg-mist px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-ink-soft">
          Admin
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-4 pt-4">
        {nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors duration-300",
                active ? "text-ink" : "text-muted hover:text-ink"
              )}
            >
              {active && (
                <motion.span
                  layoutId="admin-active"
                  className="absolute inset-0 -z-10 rounded-xl bg-mist"
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <item.icon className="size-[18px]" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-1 border-t border-line px-4 py-4">
        <Link
          href="/shop"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-muted transition-colors duration-300 hover:text-ink"
        >
          <Globe className="size-[18px]" strokeWidth={1.75} />
          Voir la boutique
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-muted transition-colors duration-300 hover:text-ink"
        >
          <LogOut className="size-[18px]" strokeWidth={1.75} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
