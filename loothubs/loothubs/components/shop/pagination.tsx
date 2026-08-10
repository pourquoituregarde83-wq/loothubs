"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-1.5">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="flex size-9 items-center justify-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-mist disabled:opacity-30 disabled:pointer-events-none"
        aria-label="Page précédente"
      >
        <ChevronLeft className="size-4" />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={cn(
            "flex size-9 items-center justify-center rounded-full text-[13.5px] font-medium transition-colors duration-300",
            n === page ? "bg-ink text-paper" : "text-ink-soft hover:bg-mist"
          )}
        >
          {n}
        </button>
      ))}

      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="flex size-9 items-center justify-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-mist disabled:opacity-30 disabled:pointer-events-none"
        aria-label="Page suivante"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}
