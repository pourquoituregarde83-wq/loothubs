import { Hero } from "@/components/marketing/hero";
import { StatsStrip } from "@/components/marketing/stats-strip";
import { Features } from "@/components/marketing/features";
import { Why } from "@/components/marketing/why";
import { FaqSection, CtaBand } from "@/components/marketing/faq-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <Features />
      <Why />
      <FaqSection />
      <CtaBand />
    </>
  );
}
