import { cn } from "@/lib/utils";
import type { Platform } from "@/types/game";
import { Monitor, Smartphone } from "lucide-react";

const platformConfig: Record<Platform, { label: string; color: string }> = {
  PC: { label: "PC", color: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
  PS5: { label: "PS5", color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
  PS4: { label: "PS4", color: "text-blue-600 bg-blue-600/10 border-blue-600/20" },
  "Xbox Series X|S": { label: "XSX", color: "text-green-500 bg-green-500/10 border-green-500/20" },
  "Xbox One": { label: "XB1", color: "text-green-600 bg-green-600/10 border-green-600/20" },
  "Nintendo Switch": { label: "NSW", color: "text-red-400 bg-red-400/10 border-red-400/20" },
  "Nintendo Switch 2": { label: "NSW2", color: "text-red-500 bg-red-500/10 border-red-500/20" },
  Mobile: { label: "MOB", color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20" },
};

interface PlatformBadgeProps {
  platform: Platform;
  size?: "sm" | "md";
}

export function PlatformBadge({ platform, size = "sm" }: PlatformBadgeProps) {
  const config = platformConfig[platform];
  if (!config) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border font-medium",
        config.color,
        size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs"
      )}
    >
      {platform === "PC" && <Monitor className="h-2.5 w-2.5" />}
      {platform === "Mobile" && <Smartphone className="h-2.5 w-2.5" />}
      {config.label}
    </span>
  );
}

interface PlatformBadgesProps {
  platforms: Platform[];
  size?: "sm" | "md";
  max?: number;
}

export function PlatformBadges({ platforms, size = "sm", max }: PlatformBadgesProps) {
  const shown = max ? platforms.slice(0, max) : platforms;
  const remaining = max ? platforms.length - max : 0;

  return (
    <div className="flex flex-wrap items-center gap-1">
      {shown.map((p) => (
        <PlatformBadge key={p} platform={p} size={size} />
      ))}
      {remaining > 0 && (
        <span className="text-[10px] text-muted">+{remaining}</span>
      )}
    </div>
  );
}
