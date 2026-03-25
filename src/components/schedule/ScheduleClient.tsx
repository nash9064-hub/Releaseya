"use client";

import { useState, useMemo } from "react";
import type { Game, Platform, Genre } from "@/types/game";
import { FilterChips } from "@/components/schedule/FilterChips";
import { GameCardGrid } from "@/components/games/GameCardGrid";

interface ScheduleClientProps {
  games: Game[];
}

export function ScheduleClient({ games }: ScheduleClientProps) {
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [genre, setGenre] = useState<Genre | null>(null);
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    let result = games;
    if (platform) {
      result = result.filter((g) => g.platforms.includes(platform));
    }
    if (genre) {
      result = result.filter((g) => g.genres.includes(genre));
    }
    return result;
  }, [games, platform, genre]);

  return (
    <div className="space-y-6">
      <FilterChips
        onPlatformChange={setPlatform}
        onGenreChange={setGenre}
        onViewChange={setView}
        activePlatform={platform}
        activeGenre={genre}
        activeView={view}
      />

      <p className="text-sm text-muted">
        Showing {filtered.length} of {games.length} games
      </p>

      <GameCardGrid games={filtered} variant={view} columns={view === "grid" ? 4 : 4} />
    </div>
  );
}
