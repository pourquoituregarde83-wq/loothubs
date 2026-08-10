import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col bg-paper">
      <header className="flex h-20 items-center px-6 md:px-10">
        <Link href="/" aria-label="LootHubs — accueil">
          <Logo />
        </Link>
      </header>
      <div className="flex flex-1 items-center justify-center px-6 pb-20">{children}</div>
    </main>
  );
}
