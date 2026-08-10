import { type Metadata } from "next";
import { Container, Section, Eyebrow } from "@/components/ui/section";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { Button } from "@/components/ui/button";
import { faqs } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Les réponses aux questions les plus posées sur LootHubs.",
};

export default function FaqPage() {
  return (
    <Section className="pt-14 md:pt-16">
      <Container>
        <div className="mx-auto max-w-[560px] text-center">
          <Eyebrow className="justify-center">FAQ</Eyebrow>
          <h1 className="mt-4 text-[34px] font-semibold tracking-[-0.02em] md:text-[42px]">
            Questions fréquentes
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Vous ne trouvez pas votre réponse ? Notre équipe est disponible.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-[720px]">
          <FaqAccordion items={faqs} />
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-[14px] text-muted">Toujours besoin d'aide ?</p>
          <Button href="/contact" icon={<ArrowRight className="size-4" />}>
            Contacter le support
          </Button>
        </div>
      </Container>
    </Section>
  );
}
