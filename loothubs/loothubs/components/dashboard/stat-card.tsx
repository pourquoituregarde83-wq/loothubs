import { Card } from "@/components/ui/card";
import { type LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
}: {
  label: string;
  value: string;
  delta: string;
  icon: LucideIcon;
}) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-muted">{label}</p>
        <div className="flex size-8 items-center justify-center rounded-lg bg-mist text-ink-soft">
          <Icon className="size-4" strokeWidth={1.75} />
        </div>
      </div>
      <p className="mt-4 font-mono text-[28px] font-medium tracking-tight text-ink">{value}</p>
      {delta && <p className="mt-1.5 text-[12.5px] text-muted">{delta}</p>}
    </Card>
  );
}
