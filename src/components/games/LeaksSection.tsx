"use client";

import { useState } from "react";
import { AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { LeakEntry } from "@/types/game";
import { cn } from "@/lib/utils";

interface LeaksSectionProps {
  leaks: LeakEntry[];
  className?: string;
}

const credibilityConfig = {
  confirmed: { label: "Near-confirmed", variant: "neon" as const },
  credible: { label: "Credible Source", variant: "amber" as const },
  rumor: { label: "Unverified", variant: "muted" as const },
};

export function LeaksSection({ leaks, className }: LeaksSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleLeaks = expanded ? leaks : leaks.slice(0, 3);
  const hasMore = leaks.length > 3;

  if (leaks.length === 0) return null;

  return (
    <div
      className={cn(
        "rounded-xl border border-amber-500/30 bg-amber-500/5 p-6",
        className
      )}
    >
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <AlertTriangle className="h-5 w-5 text-amber-400" />
        <h3 className="font-display text-lg font-bold text-amber-400">
          Leaks &amp; Rumors
        </h3>
        <Badge variant="amber">Unverified Information</Badge>
      </div>

      {/* Disclaimer */}
      <p className="mb-4 text-xs text-amber-400/70 italic">
        The following information has not been officially confirmed. Treat as
        speculation. Sources are cited where available.
      </p>

      {/* Timeline */}
      <div className="space-y-4">
        {visibleLeaks.map((leak, i) => {
          const config = credibilityConfig[leak.credibility];
          return (
            <div
              key={i}
              className="relative border-l-2 border-amber-500/20 pl-4"
            >
              <div className="absolute -left-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-amber-500/50" />
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs text-muted">{leak.date}</span>
                <Badge variant={config.variant}>{config.label}</Badge>
                <span className="text-xs text-muted-foreground">
                  via {leak.source}
                </span>
              </div>
              <p className="text-sm text-foreground/90">{leak.content}</p>
            </div>
          );
        })}
      </div>

      {/* Expand/Collapse */}
      {hasMore && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 flex items-center gap-1 text-sm text-amber-400 hover:text-amber-300 transition-colors"
        >
          {expanded ? (
            <>
              Show less <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              Show {leaks.length - 3} more leaks{" "}
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>
      )}

      {/* Footer disclaimer */}
      <p className="mt-4 pt-3 border-t border-amber-500/10 text-[10px] text-amber-400/50">
        Releaseya reports leaks and rumors from public sources for informational
        purposes. We do not endorse or verify unconfirmed information.
      </p>
    </div>
  );
}
