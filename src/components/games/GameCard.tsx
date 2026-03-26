"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Game } from "@/types/game";
import { PlatformBadges } from "@/components/games/PlatformBadge";
import { ReleaseDateBadge } from "@/components/games/ReleaseDateBadge";
import { StarRating } from "@/components/games/StarRating";
import { HypeScore } from "@/components/games/HypeScore";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface GameCardProps {
  game: Game;
  variant?: "list" | "grid";
  priority?: boolean;
  className?: string;
}

export function GameCard({
  game,
  variant = "grid",
  priority = false,
  className,
}: GameCardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === "list") {
    return (
      <Link href={`/games/${game.slug}`} className={cn("group block", className)}>
        <motion.div
          whileHover={prefersReducedMotion ? {} : { scale: 1.01 }}
          className="flex gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-violet/30 hover:bg-card-hover"
        >
          {/* Cover */}
          <div className="relative h-32 w-24 flex-shrink-0 overflow-hidden rounded-lg">
            <Image
              src={game.coverImage}
              alt={`${game.title} cover art`}
              fill
              className="object-cover"
              sizes="96px"
              priority={priority}
            />
          </div>

          {/* Info */}
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-foreground group-hover:text-violet transition-colors truncate">
                {game.title}
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                {game.developer} &middot; {game.publisher}
              </p>
              <p className="mt-1.5 text-sm text-muted line-clamp-2">
                {game.description}
              </p>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <ReleaseDateBadge
                date={game.releaseDate}
                status={game.releaseStatus}
              />
              <PlatformBadges platforms={game.platforms} max={4} />
              {game.genres.slice(0, 2).map((genre) => (
                <Badge key={genre} variant="muted">
                  {genre}
                </Badge>
              ))}
              {game.rating && (
                <StarRating rating={game.rating} source={game.ratingSource} />
              )}
              {game.hypeScore && !game.rating && (
                <HypeScore score={game.hypeScore} size="sm" />
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  // Grid variant
  return (
    <Link href={`/games/${game.slug}`} className={cn("group block", className)}>
      <motion.div
        whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
        transition={{ duration: 0.2 }}
        className="relative overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-violet/30"
      >
        {/* Cover Image */}
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src={game.coverImage}
            alt={`${game.title} cover art`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            priority={priority}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Release date badge */}
          <div className="absolute right-2 top-2">
            <ReleaseDateBadge
              date={game.releaseDate}
              status={game.releaseStatus}
            />
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <h3 className="font-display text-sm font-bold text-white line-clamp-2">
              {game.title}
            </h3>
            <div className="mt-1.5 flex items-center gap-2">
              <PlatformBadges platforms={game.platforms} size="sm" max={3} />
            </div>
            {game.rating && (
              <div className="mt-1.5">
                <StarRating rating={game.rating} size="sm" />
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
