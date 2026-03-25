"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { X, LayoutGrid, List } from "lucide-react";
import type { Platform, Genre } from "@/types/game";

const platforms: Platform[] = [
  "PC",
  "PS5",
  "Xbox Series X|S",
  "Nintendo Switch",
  "Nintendo Switch 2",
];

const genres: Genre[] = [
  "Action",
  "RPG",
  "Shooter",
  "Adventure",
  "Strategy",
  "Horror",
  "Indie",
  "Sports",
  "Fighting",
];

interface FilterChipsProps {
  onPlatformChange: (platform: Platform | null) => void;
  onGenreChange: (genre: Genre | null) => void;
  onViewChange: (view: "grid" | "list") => void;
  activePlatform: Platform | null;
  activeGenre: Genre | null;
  activeView: "grid" | "list";
}

export function FilterChips({
  onPlatformChange,
  onGenreChange,
  onViewChange,
  activePlatform,
  activeGenre,
  activeView,
}: FilterChipsProps) {
  const hasFilters = activePlatform || activeGenre;

  return (
    <div className="space-y-3">
      {/* View toggle + Clear */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {hasFilters && (
            <button
              onClick={() => {
                onPlatformChange(null);
                onGenreChange(null);
              }}
              className="flex items-center gap-1 rounded-full bg-violet/10 px-3 py-1 text-xs text-violet hover:bg-violet/20 transition-colors"
            >
              <X className="h-3 w-3" />
              Clear filters
            </button>
          )}
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-border p-0.5">
          <button
            onClick={() => onViewChange("grid")}
            className={cn(
              "rounded-md p-1.5 transition-colors",
              activeView === "grid"
                ? "bg-violet text-white"
                : "text-muted hover:text-foreground"
            )}
            aria-label="Grid view"
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            onClick={() => onViewChange("list")}
            className={cn(
              "rounded-md p-1.5 transition-colors",
              activeView === "list"
                ? "bg-violet text-white"
                : "text-muted hover:text-foreground"
            )}
            aria-label="List view"
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Platform chips */}
      <div className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted-foreground py-1">Platform:</span>
        {platforms.map((platform) => (
          <button
            key={platform}
            onClick={() =>
              onPlatformChange(activePlatform === platform ? null : platform)
            }
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-all",
              activePlatform === platform
                ? "bg-violet text-white"
                : "bg-card text-muted hover:bg-card-hover border border-border"
            )}
          >
            {platform === "Xbox Series X|S" ? "Xbox" : platform === "Nintendo Switch 2" ? "Switch 2" : platform === "Nintendo Switch" ? "Switch" : platform}
          </button>
        ))}
      </div>

      {/* Genre chips */}
      <div className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted-foreground py-1">Genre:</span>
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() =>
              onGenreChange(activeGenre === genre ? null : genre)
            }
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-all",
              activeGenre === genre
                ? "bg-violet text-white"
                : "bg-card text-muted hover:bg-card-hover border border-border"
            )}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}
