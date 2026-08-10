import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={cn("h-[22px] w-[22px]", className)}
      aria-hidden="true"
    >
      <circle cx="14" cy="6" r="2.4" fill="currentColor" />
      <circle cx="5" cy="20" r="2.4" fill="currentColor" />
      <circle cx="23" cy="20" r="2.4" fill="currentColor" />
      <path
        d="M14 8.4V15M14 15L6.4 18.6M14 15L21.6 18.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ink", className)}>
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight">LootHubs</span>
    </span>
  );
}
