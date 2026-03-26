"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { getMonthNameShort } from "@/lib/utils";

interface MonthTabsProps {
  year: number;
  activeMonth?: number;
  availableMonths: number[];
}

export function MonthTabs({ year, activeMonth, availableMonths }: MonthTabsProps) {
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide">
      <Link
        href={`/games/releases/${year}`}
        className={cn(
          "flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
          !activeMonth
            ? "bg-violet text-white"
            : "bg-card text-muted hover:bg-card-hover border border-border"
        )}
      >
        All
      </Link>
      {months.map((month) => {
        const hasGames = availableMonths.includes(month);
        const isActive = month === activeMonth;

        return (
          <Link
            key={month}
            href={`/games/releases/${year}/${month}`}
            className={cn(
              "flex-shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
              isActive
                ? "bg-violet text-white"
                : hasGames
                ? "bg-card text-muted hover:bg-card-hover hover:text-foreground border border-border"
                : "bg-card/50 text-muted-foreground/40 border border-border/50 cursor-default pointer-events-none"
            )}
          >
            {getMonthNameShort(month)}
          </Link>
        );
      })}
    </div>
  );
}
