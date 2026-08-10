"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

const without = [
  "Du code recopié et modifié à la hâte",
  "Aucune garantie de mise à jour",
  "Une documentation incomplète, voire absente",
  "Un support introuvable en cas de problème",
];

const withUs = [
  "Des systèmes audités et versionnés",
  "Des mises à jour régulières et documentées",
  "Une documentation claire pour chaque produit",
  "Un support par ticket sous 24 heures",
];

export function Why() {
  return (
    <Section className="border-t border-line bg-mist/40">
      <Container>
        <div className="mx-auto max-w-[560px] text-center">
          <Eyebrow className="justify-center">Pourquoi LootHubs</Eyebrow>
          <h2 className="text-balance mt-4 text-[32px] font-semibold tracking-[-0.02em] md:text-[40px]">
            Une autre façon de construire
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="h-full bg-paper p-8">
              <p className="text-[13px] font-medium uppercase tracking-[0.1em] text-muted">
                Sans base solide
              </p>
              <ul className="mt-6 flex flex-col gap-4">
                {without.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-ink-soft">
                    <X className="mt-0.5 size-4 shrink-0 text-muted" strokeWidth={1.75} />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Card className="h-full bg-ink p-8 text-paper">
              <p className="text-[13px] font-medium uppercase tracking-[0.1em] text-paper/60">
                Avec LootHubs
              </p>
              <ul className="mt-6 flex flex-col gap-4">
                {withUs.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px]">
                    <Check className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
