"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, LayoutGrid, Package, User, ShoppingBag, LogOut } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/auth-provider";

const nav = [
  { href: "/dashboard", label: "Vue d'ensemble", icon: LayoutGrid },
  { href: "/orders", label: "Commandes", icon: Package },
  { href: "/profile", label: "Profil", icon: User },
  { href: "/shop", label: "Boutique", icon: ShoppingBag },
];

export function DashboardTopbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md md:hidden">
      <div className="flex h-16 items-center justify-between px-5">
        <Link href="/">
          <Logo />
        </Link>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-full transition-colors duration-300 hover:bg-mist"
          aria-label="Ouvrir le menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {nav.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition-colors duration-300",
                      active ? "bg-mist text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    <item.icon className="size-[18px]" strokeWidth={1.75} />
                    {item.label}
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium text-muted transition-colors duration-300 hover:text-ink"
              >
                <LogOut className="size-[18px]" strokeWidth={1.75} />
                Déconnexion
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
