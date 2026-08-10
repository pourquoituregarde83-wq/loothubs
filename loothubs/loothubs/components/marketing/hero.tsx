"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { HeroGrid } from "@/components/marketing/hero-grid";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <HeroGrid />
      <Container className="relative pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="mx-auto max-w-[860px] text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance mt-7 text-[42px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[56px] md:text-[68px]"
          >
            Des comptes Roblox et des générateurs, livrés clé en main.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button href="/shop" size="lg" icon={<ArrowRight className="size-4" />}>
              Explorer la boutique
            </Button>
            <Button href="/login" variant="secondary" size="lg" icon={<PlayCircle className="size-4" />}>
              Se connecter
            </Button>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
