import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number; // 1-5 scale
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  source?: string;
  className?: string;
}

export function StarRating({
  rating,
  size = "sm",
  showValue = true,
  source,
  className,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.25 && rating % 1 < 0.75;
  const roundedUp = rating % 1 >= 0.75;

  const starSize = {
    sm: "h-3.5 w-3.5",
    md: "h-4.5 w-4.5",
    lg: "h-5 w-5",
  };

  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars + (roundedUp ? 1 : 0)) {
      stars.push(
        <Star
          key={i}
          className={cn(starSize[size], "fill-amber-400 text-amber-400")}
        />
      );
    } else if (i === fullStars + 1 && hasHalf) {
      stars.push(
        <div key={i} className="relative">
          <Star className={cn(starSize[size], "text-muted-foreground/30")} />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star
              className={cn(starSize[size], "fill-amber-400 text-amber-400")}
            />
          </div>
        </div>
      );
    } else {
      stars.push(
        <Star
          key={i}
          className={cn(starSize[size], "text-muted-foreground/30")}
        />
      );
    }
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center gap-0.5">{stars}</div>
      {showValue && (
        <span
          className={cn("font-medium text-amber-400", {
            "text-xs": size === "sm",
            "text-sm": size === "md",
            "text-base": size === "lg",
          })}
        >
          {rating.toFixed(1)}
        </span>
      )}
      {source && (
        <span className="text-[10px] text-muted">({source})</span>
      )}
    </div>
  );
}
