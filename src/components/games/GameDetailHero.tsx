import Image from "next/image";
import type { Game } from "@/types/game";
import { PlatformBadges } from "@/components/games/PlatformBadge";
import { ReleaseDateBadge } from "@/components/games/ReleaseDateBadge";
import { StarRating } from "@/components/games/StarRating";
import { HypeScore } from "@/components/games/HypeScore";
import { Badge } from "@/components/ui/Badge";

interface GameDetailHeroProps {
  game: Game;
}

export function GameDetailHero({ game }: GameDetailHeroProps) {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Background blur */}
      <div className="absolute inset-0">
        <Image
          src={game.bannerImage || game.coverImage}
          alt=""
          fill
          className="object-cover blur-2xl scale-110 opacity-30"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/60 via-navy-deep/80 to-navy-deep" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-8 sm:flex-row">
          {/* Cover */}
          <div className="relative mx-auto h-72 w-48 flex-shrink-0 overflow-hidden rounded-xl border-2 border-border shadow-2xl sm:mx-0 sm:h-80 sm:w-56 lg:h-96 lg:w-64">
            <Image
              src={game.coverImage}
              alt={`${game.title} cover art`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
            />
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col justify-end text-center sm:text-left">
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {game.title}
            </h1>

            {game.originalTitle && (
              <p className="mt-1 text-lg text-muted">{game.originalTitle}</p>
            )}

            <p className="mt-2 text-sm text-muted">
              {game.developer} &middot; {game.publisher}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <ReleaseDateBadge
                date={game.releaseDate}
                status={game.releaseStatus}
                size="md"
              />
              <PlatformBadges platforms={game.platforms} size="md" />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              {game.genres.map((genre) => (
                <Badge key={genre} variant="violet">
                  {genre}
                </Badge>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 sm:justify-start">
              {game.rating && (
                <StarRating
                  rating={game.rating}
                  size="lg"
                  source={game.ratingSource}
                />
              )}
              {game.hypeScore && !game.rating && (
                <div className="flex items-center gap-2">
                  <HypeScore score={game.hypeScore} size="md" />
                  <span className="text-sm text-muted">Hype Score</span>
                </div>
              )}
              {game.metacriticScore && (
                <div className="flex items-center gap-1.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded bg-neon/20 text-sm font-bold text-neon">
                    {game.metacriticScore}
                  </span>
                  <span className="text-xs text-muted">Metacritic</span>
                </div>
              )}
            </div>

            <p className="mt-4 max-w-2xl text-sm text-muted leading-relaxed">
              {game.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
