"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { getAvailableYears } from "@/lib/games";

interface YearTabsProps {
  activeYear: number;
}

export function YearTabs({ activeYear }: YearTabsProps) {
  const years = getAvailableYears();

  return (
    <div className="flex items-center gap-2">
      {years.map((year) => (
        <Link
          key={year}
          href={`/games/releases/${year}`}
          className={cn(
            "rounded-full px-5 py-2 text-sm font-semibold transition-all",
            year === activeYear
              ? "bg-violet text-white shadow-lg shadow-violet/25"
              : "bg-card text-muted hover:bg-card-hover hover:text-foreground border border-border"
          )}
        >
          {year}
        </Link>
      ))}
    </div>
  );
}
