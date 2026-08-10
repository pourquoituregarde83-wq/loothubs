import { Container, Section, Eyebrow } from "@/components/ui/section";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function FaqSection() {
  return (
    <Section className="border-t border-line">
      <Container>
        <div className="grid gap-10 md:grid-cols-[320px_1fr] md:gap-16">
          <div>
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 className="text-balance mt-4 text-[32px] font-semibold tracking-[-0.02em] md:text-[36px]">
              Tout ce qu'il faut savoir
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              D'autres questions ?
            </p>
            <Link
              href="/faq"
              className="mt-2 inline-flex items-center gap-1 text-[14px] font-medium text-ink transition-opacity duration-300 hover:opacity-70"
            >
              Voir la FAQ complète
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <FaqAccordion items={undefined} />
        </div>
      </Container>
    </Section>
  );
}

export function CtaBand() {
  return (
    <Section className="border-t border-line pb-28 md:pb-36">
      <Container>
        <div className="reticle relative overflow-hidden rounded-3xl border border-line bg-ink px-8 py-16 text-center text-paper md:py-20">
          <h2 className="text-balance mx-auto max-w-[24ch] text-[30px] font-semibold tracking-[-0.02em] md:text-[38px]">
            Commencez à construire dès aujourd'hui
          </h2>
          <p className="mx-auto mt-4 max-w-[42ch] text-[15px] leading-relaxed text-paper/60">
            Créez votre compte en moins d'une minute et accédez à l'ensemble du catalogue.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/login" variant="secondary" size="lg" className="bg-paper text-ink hover:bg-mist">
              Se connecter
            </Button>
            <Button href="/shop" variant="ghost" size="lg" className="text-paper hover:bg-white/10">
              Voir la boutique
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
