import { Container, Section, Eyebrow } from "@/components/ui/section";

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  sections: { id: string; heading: string; body: React.ReactNode }[];
}) {
  return (
    <Section className="pt-14 md:pt-16">
      <Container>
        <div className="max-w-[640px]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-[34px] font-semibold tracking-[-0.02em] md:text-[42px]">
            {title}
          </h1>
          <p className="mt-4 text-[13.5px] text-muted">Dernière mise à jour : {updated}</p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <nav className="hidden lg:block">
            <div className="sticky top-24 flex flex-col gap-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-lg px-3 py-2 text-[13.5px] text-muted transition-colors duration-300 hover:bg-mist hover:text-ink"
                >
                  {s.heading}
                </a>
              ))}
            </div>
          </nav>

          <div className="flex max-w-[680px] flex-col gap-12">
            {sections.map((s) => (
              <div key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="text-[18px] font-semibold tracking-[-0.01em] text-ink">
                  {s.heading}
                </h2>
                <div className="mt-3 flex flex-col gap-3 text-[14.5px] leading-relaxed text-ink-soft">
                  {s.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
