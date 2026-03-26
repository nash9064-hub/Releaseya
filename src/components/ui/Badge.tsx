import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "violet" | "neon" | "amber" | "blue" | "muted";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        {
          "bg-card text-foreground border border-border": variant === "default",
          "bg-violet/15 text-violet-light border border-violet/20":
            variant === "violet",
          "bg-neon/15 text-neon border border-neon/20": variant === "neon",
          "bg-amber-500/15 text-amber-400 border border-amber-500/20":
            variant === "amber",
          "bg-blue-500/15 text-blue-400 border border-blue-500/20":
            variant === "blue",
          "bg-muted-foreground/10 text-muted border border-muted-foreground/10":
            variant === "muted",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
