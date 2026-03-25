import type { Game } from "@/types/game";
import { GameCard } from "@/components/games/GameCard";
import { cn } from "@/lib/utils";

interface GameCardGridProps {
  games: Game[];
  variant?: "list" | "grid";
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

export function GameCardGrid({
  games,
  variant = "grid",
  columns = 4,
  className,
}: GameCardGridProps) {
  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg font-medium text-muted">No games found</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try adjusting your filters or check back later.
        </p>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className={cn("space-y-3", className)}>
        {games.map((game, i) => (
          <GameCard key={`${game.id}-${i}`} game={game} variant="list" priority={i < 3} />
        ))}
      </div>
    );
  }

  const colClass = {
    2: "grid-cols-2",
    3: "grid-cols-2 sm:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
  };

  return (
    <div className={cn("grid gap-4", colClass[columns], className)}>
      {games.map((game, i) => (
        <GameCard key={`${game.id}-${i}`} game={game} variant="grid" priority={i < 6} />
      ))}
    </div>
  );
}
