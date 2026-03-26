import { Game, Platform, Genre } from "@/types/game";
import { games2025 } from "@/data/games-2025";
import { games2026 } from "@/data/games-2026";
import { games2027 } from "@/data/games-2027";
import { top10Anticipated } from "@/data/top10-anticipated";
import {
  getYearFromDate,
  getMonthFromDate,
  isInCurrentWeek,
  isExactDate,
} from "@/lib/utils";

const allYearGames: Record<number, Game[]> = {
  2025: games2025,
  2026: games2026,
  2027: games2027,
};

export function getAllGames(): Game[] {
  return [...games2025, ...games2026, ...games2027];
}

export function getGameBySlug(slug: string): Game | undefined {
  // Check top10 first for richer data
  const top10Match = top10Anticipated.find((g) => g.slug === slug);
  if (top10Match) return top10Match;
  return getAllGames().find((g) => g.slug === slug);
}

export function getGamesByYear(year: number): Game[] {
  return allYearGames[year] || [];
}

export function getGamesByMonth(year: number, month: number): Game[] {
  return getGamesByYear(year).filter((game) => {
    if (!isExactDate(game.releaseDate)) return false;
    return (
      getYearFromDate(game.releaseDate) === year &&
      getMonthFromDate(game.releaseDate) === month
    );
  });
}

export function getGamesByPlatform(games: Game[], platform: Platform): Game[] {
  return games.filter((g) => g.platforms.includes(platform));
}

export function getGamesByGenre(games: Game[], genre: Genre): Game[] {
  return games.filter((g) => g.genres.includes(genre));
}

export function getThisWeekGames(): Game[] {
  return getAllGames().filter((game) => isInCurrentWeek(game.releaseDate));
}

export function getUpcomingGames(limit?: number): Game[] {
  const now = new Date();
  const upcoming = getAllGames()
    .filter((game) => {
      if (!isExactDate(game.releaseDate)) return false;
      return new Date(game.releaseDate) >= now;
    })
    .sort(
      (a, b) =>
        new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime()
    );
  return limit ? upcoming.slice(0, limit) : upcoming;
}

export function getTopAnticipated(): Game[] {
  return [...top10Anticipated].sort(
    (a, b) => (a.anticipatedRank || 99) - (b.anticipatedRank || 99)
  );
}

export function getReleasedGamesRated(): Game[] {
  return games2025
    .filter((g) => g.rating !== undefined)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0));
}

export function getHighlights2026(limit = 6): Game[] {
  return [...games2026]
    .filter((g) => g.hypeScore !== undefined)
    .sort((a, b) => (b.hypeScore || 0) - (a.hypeScore || 0))
    .slice(0, limit);
}

export function getAvailableYears(): number[] {
  return [2025, 2026, 2027];
}

export function getAvailableMonths(year: number): number[] {
  const games = getGamesByYear(year);
  const months = new Set<number>();
  games.forEach((game) => {
    if (isExactDate(game.releaseDate)) {
      months.add(getMonthFromDate(game.releaseDate));
    }
  });
  return Array.from(months).sort((a, b) => a - b);
}

export function getTotalGameCount(): number {
  return getAllGames().length;
}

export function getGamesByQuarter(
  year: number,
  quarter: number
): Game[] {
  const startMonth = (quarter - 1) * 3 + 1;
  const endMonth = startMonth + 2;
  return getGamesByYear(year).filter((game) => {
    if (!isExactDate(game.releaseDate)) {
      // Check for "Q2 2026" style dates
      const qMatch = game.releaseDate.match(/^Q(\d)\s(\d{4})$/);
      if (qMatch) {
        return parseInt(qMatch[1]) === quarter && parseInt(qMatch[2]) === year;
      }
      return false;
    }
    const month = getMonthFromDate(game.releaseDate);
    return month >= startMonth && month <= endMonth;
  });
}
