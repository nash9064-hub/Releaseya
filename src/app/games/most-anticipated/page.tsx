import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTopAnticipated } from "@/lib/games";
import { buildMetadata, buildItemListJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PlatformBadges } from "@/components/games/PlatformBadge";
import { HypeScore } from "@/components/games/HypeScore";
import { ReleaseDateBadge } from "@/components/games/ReleaseDateBadge";
import { TrailerEmbed } from "@/components/games/TrailerEmbed";
import { LeaksSection } from "@/components/games/LeaksSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { FaqEntry } from "@/types/game";

export const metadata: Metadata = buildMetadata({
  title: "Top 10 Most Anticipated Games of 2026 & 2027",
  description:
    "Discover the most hyped upcoming games including GTA 6, Hollow Knight: Silksong, Fable, and more. Complete with trailers, leaks, and release dates.",
  path: "/games/most-anticipated",
});

export default function MostAnticipatedPage() {
  const games = getTopAnticipated();

  // Aggregate all FAQs for JSON-LD
  const allFaqs: FaqEntry[] = games.flatMap((g) => g.faq || []);

  return (
    <>
      <JsonLd data={buildItemListJsonLd(games, "Top 10 Most Anticipated Games")} />
      {allFaqs.length > 0 && <JsonLd data={buildFaqJsonLd(allFaqs)} />}

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          {games[0]?.coverImage && (
            <Image
              src={games[0].coverImage}
              alt=""
              fill
              className="object-cover blur-3xl scale-125 opacity-20"
              priority
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/40 via-navy-deep/80 to-navy-deep" />
        </div>

        <Container className="relative py-16 text-center sm:py-24">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Games", href: "/games" },
              { label: "Most Anticipated" },
            ]}
            className="justify-center mb-8"
          />
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            Top 10 Most Anticipated
            <span className="block text-violet">Games of 2026 & 2027</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            The games that have the entire industry buzzing. From blockbuster AAA
            titles to long-awaited indie gems — here are the most hyped upcoming
            releases.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: March 2026
          </p>
        </Container>
      </section>

      {/* Game list */}
      <Container as="section" className="py-12 space-y-20">
        {games.map((game, index) => {
          const isEven = index % 2 === 1;

          return (
            <ScrollReveal key={game.id} delay={0.1}>
              <article className="relative" id={game.slug}>
                {/* Rank number */}
                <div className="absolute -left-4 -top-8 font-display text-[8rem] font-extrabold leading-none text-violet/10 select-none sm:-left-8 sm:text-[12rem] pointer-events-none">
                  #{index + 1}
                </div>

                <div
                  className={`relative flex flex-col gap-8 ${
                    isEven ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  {/* Image & Trailer */}
                  <div className="w-full lg:w-1/2 space-y-4">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-border">
                      <Image
                        src={game.bannerImage || game.coverImage}
                        alt={`${game.title} key art`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                    {game.trailerUrl && (
                      <TrailerEmbed url={game.trailerUrl} title={game.title} />
                    )}
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-1/2 space-y-5">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-display text-2xl font-extrabold text-violet">
                          #{index + 1}
                        </span>
                        {game.hypeScore && (
                          <HypeScore score={game.hypeScore} size="sm" />
                        )}
                      </div>

                      <Link href={`/games/${game.slug}`}>
                        <h2 className="font-display text-2xl font-extrabold hover:text-violet transition-colors sm:text-3xl">
                          {game.title}
                        </h2>
                      </Link>

                      <p className="mt-1 text-sm text-muted">
                        {game.developer} &middot; {game.publisher}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <ReleaseDateBadge
                        date={game.releaseDate}
                        status={game.releaseStatus}
                        size="md"
                      />
                      <PlatformBadges platforms={game.platforms} size="md" />
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {game.genres.map((genre) => (
                        <Badge key={genre} variant="violet">
                          {genre}
                        </Badge>
                      ))}
                    </div>

                    {/* Description */}
                    <div className="text-sm text-muted leading-relaxed whitespace-pre-line">
                      {game.longDescription || game.description}
                    </div>

                    {/* Confirmed features */}
                    {game.confirmedFeatures &&
                      game.confirmedFeatures.length > 0 && (
                        <div>
                          <h3 className="font-display text-sm font-bold text-foreground mb-2">
                            Confirmed Features
                          </h3>
                          <ul className="space-y-1">
                            {game.confirmedFeatures.map((feature, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-muted"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    {/* Quotes */}
                    {game.quotes && game.quotes.length > 0 && (
                      <blockquote className="border-l-2 border-violet pl-4 italic text-sm text-muted">
                        &ldquo;{game.quotes[0].text}&rdquo;
                        <footer className="mt-1 text-xs text-muted-foreground not-italic">
                          — {game.quotes[0].author}, {game.quotes[0].role}
                        </footer>
                      </blockquote>
                    )}

                    {/* Official links */}
                    {game.officialLinks && (
                      <div className="flex flex-wrap gap-2">
                        {game.officialLinks.website && (
                          <a
                            href={game.officialLinks.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-violet hover:text-violet-light transition-colors"
                          >
                            <ExternalLink className="h-3 w-3" />
                            Official Website
                          </a>
                        )}
                        {game.officialLinks.steam && (
                          <a
                            href={game.officialLinks.steam}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-violet hover:text-violet-light transition-colors"
                          >
                            <ExternalLink className="h-3 w-3" />
                            Steam
                          </a>
                        )}
                      </div>
                    )}

                    <Link href={`/games/${game.slug}`}>
                      <Button variant="secondary" size="sm">
                        View full details <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Leaks section */}
                {game.leaks && game.leaks.length > 0 && (
                  <div className="mt-8">
                    <LeaksSection leaks={game.leaks} />
                  </div>
                )}

                {/* Divider */}
                {index < games.length - 1 && (
                  <hr className="mt-16 border-border" />
                )}
              </article>
            </ScrollReveal>
          );
        })}
      </Container>

      {/* FAQ Section */}
      {allFaqs.length > 0 && (
        <section className="border-t border-border bg-navy/50 py-16">
          <Container>
            <h2 className="font-display text-2xl font-bold text-center mb-8">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto max-w-3xl space-y-4">
              {allFaqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-xl border border-border bg-card overflow-hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between p-4 text-sm font-medium text-foreground hover:bg-card-hover transition-colors">
                    {faq.question}
                    <span className="ml-2 text-muted transition-transform group-open:rotate-180">
                      &#9662;
                    </span>
                  </summary>
                  <div className="border-t border-border px-4 py-3 text-sm text-muted leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
