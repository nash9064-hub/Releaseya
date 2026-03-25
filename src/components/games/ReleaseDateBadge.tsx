import { cn } from "@/lib/utils";
import { formatDate, isExactDate, isPastDate } from "@/lib/utils";
import type { ReleaseStatus } from "@/types/game";
import { Calendar, Clock, HelpCircle } from "lucide-react";

interface ReleaseDateBadgeProps {
  date: string;
  status: ReleaseStatus;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ReleaseDateBadge({
  date,
  status,
  size = "sm",
  className,
}: ReleaseDateBadgeProps) {
  const isReleased = status === "released" || (isExactDate(date) && isPastDate(date));
  const isTbd = status === "tbd" || !isExactDate(date);

  const statusConfig = isReleased
    ? { color: "text-neon bg-neon/10 border-neon/20", icon: Calendar, label: "Released" }
    : isTbd
    ? { color: "text-blue-400 bg-blue-400/10 border-blue-400/20", icon: HelpCircle, label: "TBD" }
    : { color: "text-amber-400 bg-amber-400/10 border-amber-400/20", icon: Clock, label: "Coming soon" };

  const Icon = statusConfig.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border font-medium",
        statusConfig.color,
        {
          "px-1.5 py-0.5 text-[10px]": size === "sm",
          "px-2 py-1 text-xs": size === "md",
          "px-3 py-1.5 text-sm": size === "lg",
        },
        className
      )}
    >
      <Icon className={cn(size === "sm" ? "h-2.5 w-2.5" : "h-3.5 w-3.5")} />
      {formatDate(date)}
    </span>
  );
}
