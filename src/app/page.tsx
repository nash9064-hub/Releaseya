import Link from "next/link";
import Image from "next/image";
import {
  getTotalGameCount,
  getTopAnticipated,
  getHighlights2026,
  getReleasedGamesRated,
  getUpcomingGames,
} from "@/lib/games";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GameCard } from "@/components/games/GameCard";
import { GameCardGrid } from "@/components/games/GameCardGrid";
import { StarRating } from "@/components/games/StarRating";
import { HypeScore } from "@/components/games/HypeScore";
import { PlatformBadges } from "@/components/games/PlatformBadge";
import { ReleaseDateBadge } from "@/components/games/ReleaseDateBadge";
import { Badge } from "@/components/ui/Badge";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import {
  ArrowRight,
  Gamepad2,
  CalendarDays,
  TrendingUp,
  Star,
} from "lucide-react";

export default function HomePage() {
  const totalGames = getTotalGameCount();
  const topAnticipated = getTopAnticipated().slice(0, 5);
  const highlights2026 = getHighlights2026(6);
  const rated2025 = getReleasedGamesRated().slice(0, 10);
  const upcoming = getUpcomingGames(8);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-dark/20 via-navy-deep to-navy-deep" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet/5 via-transparent to-transparent" />
        </div>

        <Container className="relative py-20 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="violet" className="mb-6">
              <Gamepad2 className="mr-1 h-3 w-3" />
              {totalGames} games tracked across 3 years
            </Badge>

            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Every Game.{" "}
              <span className="text-violet">Every Date.</span>{" "}
              <span className="text-neon">Always Ready.</span>
            </h1>

            <p className="mt-6 text-lg text-muted sm:text-xl">
              The ultimate release calendar for gamers in 2025, 2026 &amp; 2027.
              Never miss a drop.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/games/releases/2026">
                <Button size="lg">
                  Browse 2026 Releases
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/games/most-anticipated">
                <Button variant="secondary" size="lg">
                  <TrendingUp className="h-4 w-4" />
                  Top 10 Most Anticipated
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* UPCOMING RELEASES STRIP */}
      {upcoming.length > 0 && (
        <section className="border-t border-border py-12">
          <Container>
            <ScrollReveal>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-violet" />
                  <h2 className="font-display text-xl font-bold">
                    Upcoming Releases
                  </h2>
                </div>
                <Link
                  href="/games/releases/2026"
                  className="text-sm text-violet hover:text-violet-light transition-colors"
                >
                  View all <ArrowRight className="inline h-3.5 w-3.5" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {upcoming.map((game, i) => (
                <div key={game.id} className="w-44 flex-shrink-0 sm:w-48">
                  <ScrollReveal delay={i * 0.05}>
                    <GameCard game={game} variant="grid" priority={i < 4} />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* TOP 10 MOST ANTICIPATED PREVIEW */}
      <section className="border-t border-border bg-navy/30 py-12">
        <Container>
          <ScrollReveal>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-violet" />
                <h2 className="font-display text-xl font-bold">
                  Most Anticipated Games
                </h2>
              </div>
              <Link
                href="/games/most-anticipated"
                className="text-sm text-violet hover:text-violet-light transition-colors"
              >
                See full Top 10 <ArrowRight className="inline h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {topAnticipated.map((game, index) => (
              <ScrollReveal key={game.id} delay={index * 0.08}>
                <Link
                  href={`/games/${game.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-violet/30 hover:bg-card-hover"
                >
                  {/* Rank */}
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-violet/10 font-display text-lg font-extrabold text-violet">
                    {index + 1}
                  </span>

                  {/* Cover */}
                  <div className="relative h-16 w-12 flex-shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={game.coverImage}
                      alt={`${game.title} cover art`}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-sm font-bold group-hover:text-violet transition-colors truncate">
                      {game.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <ReleaseDateBadge
                        date={game.releaseDate}
                        status={game.releaseStatus}
                      />
                      <PlatformBadges platforms={game.platforms} max={3} />
                    </div>
                  </div>

                  {/* Hype Score */}
                  {game.hypeScore && (
                    <HypeScore score={game.hypeScore} size="sm" className="hidden sm:flex" />
                  )}
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 2026 RELEASE HIGHLIGHTS */}
      <section className="border-t border-border py-12">
        <Container>
          <ScrollReveal>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-xl font-bold">
                2026 Release Highlights
              </h2>
              <Link
                href="/games/releases/2026"
                className="text-sm text-violet hover:text-violet-light transition-colors"
              >
                View all <ArrowRight className="inline h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          <GameCardGrid games={highlights2026} columns={3} />
        </Container>
      </section>

      {/* 2025 RATED GAMES */}
      {rated2025.length > 0 && (
        <section className="border-t border-border bg-navy/30 py-12">
          <Container>
            <ScrollReveal>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-amber-400" />
                  <h2 className="font-display text-xl font-bold">
                    2025 — How Did They Land?
                  </h2>
                </div>
                <Link
                  href="/games/releases/2025"
                  className="text-sm text-violet hover:text-violet-light transition-colors"
                >
                  View all <ArrowRight className="inline h-3.5 w-3.5" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {rated2025.map((game, i) => (
                <div key={game.id} className="w-44 flex-shrink-0 sm:w-48">
                  <ScrollReveal delay={i * 0.05}>
                    <GameCard game={game} variant="grid" />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* NEWSLETTER BANNER */}
      <section className="border-t border-border bg-gradient-to-r from-violet-dark via-violet to-violet-dark py-16">
        <Container className="text-center">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              Get release alerts before anyone else
            </h2>
            <p className="mt-2 text-white/70">
              Join 10,000+ gamers who never miss a drop.
            </p>
            <NewsletterForm
              className="mx-auto mt-6 max-w-md"
              inputClassName="border-white/20 bg-white/10 text-white placeholder-white/50 backdrop-blur focus:border-white/40 focus:ring-white/20"
              buttonClassName="bg-white text-violet-dark hover:bg-white/90 shadow-none"
            />
            <p className="mt-3 text-xs text-white/40">
              No spam, ever. Unsubscribe anytime.
            </p>
          </ScrollReveal>
        </Container>
      </section>
    </>
  );
}
