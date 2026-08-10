import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/section";
import { ArrowUpRight } from "lucide-react";

const columns = [
  {
    title: "Produit",
    links: [
      { label: "Boutique", href: "/shop" },
      { label: "Tableau de bord", href: "/dashboard" },
      { label: "Nouveautés", href: "/shop" },
    ],
  },
  {
    title: "Compte",
    links: [
      { label: "Connexion", href: "/login" },
      { label: "Commandes", href: "/orders" },
      { label: "Profil", href: "/profile" },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Légal",
    links: [
      { label: "Conditions d'utilisation", href: "/terms" },
      { label: "Confidentialité", href: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2 md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-muted">
              Des systèmes et interfaces pensés pour durer, réunis en un seul endroit.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[13px] font-semibold text-ink">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-muted transition-colors duration-300 hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-8 md:flex-row md:items-center">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} LootHubs. Tous droits réservés.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft transition-colors duration-300 hover:text-ink"
          >
            Nous contacter
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
