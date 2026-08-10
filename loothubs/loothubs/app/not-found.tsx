import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Link href="/" className="mb-10">
        <Logo />
      </Link>
      <p className="font-mono text-[13px] text-muted">Erreur 404</p>
      <h1 className="mt-3 text-[30px] font-semibold tracking-[-0.02em] text-ink md:text-[36px]">
        Cette page n'existe pas
      </h1>
      <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-muted">
        La page que vous cherchez a peut-être été déplacée ou n'a jamais existé.
      </p>
      <Button href="/" className="mt-8" icon={<ArrowLeft className="size-4" />} iconPosition="left">
        Retour à l'accueil
      </Button>
    </main>
  );
}
