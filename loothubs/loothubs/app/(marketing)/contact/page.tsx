import { type Metadata } from "next";
import { Container, Section, Eyebrow } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/marketing/contact-form";
import { Mail, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez l'équipe LootHubs pour toute question.",
};

const info = [
  { icon: Mail, label: "E-mail", value: "support@loothubs.com" },
  { icon: Clock, label: "Délai de réponse", value: "Sous 24 heures" },
  { icon: MessageCircle, label: "Support", value: "Par ticket, inclus avec chaque produit" },
];

export default function ContactPage() {
  return (
    <Section className="pt-14 md:pt-16">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-4 text-[34px] font-semibold tracking-[-0.02em] md:text-[42px]">
              Parlons de votre projet
            </h1>
            <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-muted">
              Une question sur un produit, une licence ou un partenariat ? Écrivez-nous.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              {info.map((i) => (
                <Card key={i.label} className="flex items-center gap-4 p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-mist text-ink">
                    <i.icon className="size-4.5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-[12.5px] text-muted">{i.label}</p>
                    <p className="text-[14px] font-medium text-ink">{i.value}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
