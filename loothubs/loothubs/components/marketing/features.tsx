"use client";

import { motion } from "framer-motion";
import { Blocks, ShieldCheck, GitBranch, Gauge, Layers, Radar } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Blocks,
    title: "Architecture modulaire",
    desc: "Chaque système s'intègre indépendamment, sans imposer de structure rigide à votre projet.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité par défaut",
    desc: "Validation côté serveur, permissions strictes et journalisation intégrée dès la première ligne.",
  },
  {
    icon: Gauge,
    title: "Performances mesurées",
    desc: "Chaque produit est audité pour son impact mémoire et sa latence avant publication.",
  },
  {
    icon: GitBranch,
    title: "Mises à jour continues",
    desc: "Un historique de versions clair, avec des changelogs détaillés à chaque évolution.",
  },
  {
    icon: Layers,
    title: "Composants réutilisables",
    desc: "Une base commune pensée pour être assemblée, jamais pensée comme un bloc figé.",
  },
  {
    icon: Radar,
    title: "Documentation exhaustive",
    desc: "Chaque produit est livré avec une documentation claire, exemples et cas d'usage inclus.",
  },
];

export function Features() {
  return (
    <Section className="border-t border-line">
      <Container>
        <div className="mx-auto max-w-[560px] text-center">
          <Eyebrow className="justify-center">Fonctionnalités</Eyebrow>
          <h2 className="text-balance mt-4 text-[32px] font-semibold tracking-[-0.02em] md:text-[40px]">
            Pensé pour les équipes exigeantes
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Une base commune, construite avec la même rigueur du premier au dernier produit.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="reticle group h-full p-7 hover:border-line-strong">
                <div className="flex size-10 items-center justify-center rounded-xl bg-mist text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
                  <f.icon className="size-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-[16px] font-semibold tracking-[-0.01em]">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
