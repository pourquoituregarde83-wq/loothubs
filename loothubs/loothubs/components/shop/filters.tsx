"use client";

import { type Category } from "@/lib/api";
import { cn } from "@/lib/utils";

interface FiltersProps {
  categories: Category[];
  active: string;
  onChange: (categorySlug: string) => void;
  sort: string;
  onSortChange: (sort: string) => void;
}

const sorts = [
  { value: "recent", label: "Plus récents" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
];

export function ShopFilters({ categories, active, onChange, sort, onSortChange }: FiltersProps) {
  return (
    <aside className="flex flex-col gap-8">
      <div>
        <h3 className="text-[13px] font-semibold text-ink">Catégories</h3>
        <div className="mt-4 flex flex-col gap-1">
          <button
            onClick={() => onChange("Tous")}
            className={cn(
              "rounded-lg px-3 py-2 text-left text-[14px] transition-colors duration-300",
              active === "Tous" ? "bg-ink text-paper font-medium" : "text-ink-soft hover:bg-mist"
            )}
          >
            Tous
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onChange(cat.slug)}
              className={cn(
                "rounded-lg px-3 py-2 text-left text-[14px] transition-colors duration-300",
                active === cat.slug
                  ? "bg-ink text-paper font-medium"
                  : "text-ink-soft hover:bg-mist"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[13px] font-semibold text-ink">Trier par</h3>
        <div className="mt-4 flex flex-col gap-1">
          {sorts.map((s) => (
            <button
              key={s.value}
              onClick={() => onSortChange(s.value)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[14px] transition-colors duration-300",
                sort === s.value ? "text-ink font-medium" : "text-muted hover:text-ink"
              )}
            >
              <span
                className={cn(
                  "size-3.5 rounded-full border transition-colors duration-300",
                  sort === s.value ? "border-ink bg-ink" : "border-line-strong"
                )}
              />
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
