import { type Metadata } from "next";
import { Container, Section, Eyebrow } from "@/components/ui/section";
import { ShopClient } from "@/components/shop/shop-client";

export const metadata: Metadata = {
  title: "Boutique",
  description: "Parcourez le catalogue LootHubs : systèmes, interfaces, scripts et templates.",
};

export default function ShopPage() {
  return (
    <Section className="pt-14 md:pt-16">
      <Container>
        <div className="max-w-[560px]">
          <Eyebrow>Boutique</Eyebrow>
          <h1 className="mt-4 text-[34px] font-semibold tracking-[-0.02em] md:text-[42px]">
            Le catalogue complet
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Chaque produit est documenté, versionné et prêt à être intégré à votre projet.
          </p>
        </div>

        <div className="mt-12">
          <ShopClient />
        </div>
      </Container>
    </Section>
  );
}
