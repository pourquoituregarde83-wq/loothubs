import { Container } from "@/components/ui/section";

const stats = [
  { value: "12 400+", label: "Créateurs actifs" },
  { value: "38", label: "Produits au catalogue" },
  { value: "99,95 %", label: "Disponibilité mesurée" },
  { value: "< 24 h", label: "Délai de réponse support" },
];

export function StatsStrip() {
  return (
    <div className="border-y border-line bg-mist/40">
      <Container>
        <div className="grid grid-cols-2 divide-x divide-y divide-line md:grid-cols-4 md:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-8 text-center first:border-l-0 md:px-6">
              <p className="font-mono text-[26px] font-medium tracking-tight text-ink md:text-[30px]">
                {s.value}
              </p>
              <p className="mt-1.5 text-[13px] text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
