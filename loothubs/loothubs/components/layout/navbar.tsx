"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ShoppingBag, LayoutGrid, LogOut, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/shop", label: "Boutique" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? "bg-paper/80 backdrop-blur-md border-b border-line" : "bg-paper/0 border-b border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="LootHubs — accueil">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-2 text-[14px] font-medium rounded-full transition-colors duration-300 ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-mist"
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {loading ? (
            <div className="h-9 w-32 animate-pulse rounded-full bg-mist" />
          ) : user ? (
            <>
              <Button
                href={user.role === "admin" ? "/admin" : "/dashboard"}
                variant="secondary"
                size="sm"
                icon={user.role === "admin" ? <ShieldCheck className="size-4" /> : <LayoutGrid className="size-4" />}
              >
                {user.role === "admin" ? "Admin" : "Tableau de bord"}
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout} icon={<LogOut className="size-4" />}>
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Button href="/shop" variant="secondary" size="sm" icon={<ShoppingBag className="size-4" />}>
                Boutique
              </Button>
              <Button href="/login" size="sm">
                Se connecter
              </Button>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex size-10 items-center justify-center rounded-full hover:bg-mist transition-colors duration-300"
          aria-label="Ouvrir le menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-b border-line bg-paper"
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-ink-soft hover:bg-mist hover:text-ink transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4">
                {user ? (
                  <>
                    <Button href={user.role === "admin" ? "/admin" : "/dashboard"} variant="secondary">
                      {user.role === "admin" ? "Admin" : "Tableau de bord"}
                    </Button>
                    <Button variant="ghost" onClick={handleLogout} icon={<LogOut className="size-4" />}>
                      Déconnexion
                    </Button>
                  </>
                ) : (
                  <>
                    <Button href="/login">Se connecter</Button>
                  </>
                )}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
