import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllGames, getGameBySlug } from "@/lib/games";
import { buildMetadata, buildVideoGameJsonLd, buildFaqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { GameDetailHero } from "@/components/games/GameDetailHero";
import { TrailerEmbed } from "@/components/games/TrailerEmbed";
import { LeaksSection } from "@/components/games/LeaksSection";
import { ScreenshotGallery } from "@/components/games/ScreenshotGallery";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ExternalLink, CheckCircle } from "lucide-react";
import { getYearFromDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const games = getAllGames();
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return {};

  return buildMetadata({
    title: `${game.title} — Release Date, Platforms & Info`,
    description:
      game.description.length > 160
        ? game.description.substring(0, 157) + "..."
        : game.description,
    path: `/games/${game.slug}`,
    image: game.coverImage,
  });
}

export default async function GameDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) notFound();

  const year = getYearFromDate(game.releaseDate);

  return (
    <>
      <JsonLd data={buildVideoGameJsonLd(game)} />
      {game.faq && game.faq.length > 0 && (
        <JsonLd data={buildFaqJsonLd(game.faq)} />
      )}

      {/* Hero */}
      <GameDetailHero game={game} />

      <Container className="py-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Games", href: "/games" },
            ...(year
              ? [{ label: `${year} Releases`, href: `/games/releases/${year}` }]
              : []),
            { label: game.title },
          ]}
          className="mb-8"
        />

        <div className="space-y-12">
          {/* Overview */}
          <ScrollReveal>
            <section>
              <h2 className="font-display text-xl font-bold mb-4">Overview</h2>
              <div className="text-sm text-muted leading-relaxed whitespace-pre-line max-w-3xl">
                {game.longDescription || game.description}
              </div>

              {/* Key details table */}
              <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-6 sm:grid-cols-3 lg:grid-cols-4">
                <div>
                  <span className="text-xs text-muted-foreground">Developer</span>
                  <p className="text-sm font-medium">{game.developer}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Publisher</span>
                  <p className="text-sm font-medium">{game.publisher}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Release Date</span>
                  <p className="text-sm font-medium">{game.releaseDate}</p>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Platforms</span>
                  <p className="text-sm font-medium">{game.platforms.join(", ")}</p>
                </div>
                {game.engine && (
                  <div>
                    <span className="text-xs text-muted-foreground">Engine</span>
                    <p className="text-sm font-medium">{game.engine}</p>
                  </div>
                )}
                {game.modes && (
                  <div>
                    <span className="text-xs text-muted-foreground">Modes</span>
                    <p className="text-sm font-medium">{game.modes.join(", ")}</p>
                  </div>
                )}
                {game.ageRating && (
                  <div>
                    <span className="text-xs text-muted-foreground">Age Rating</span>
                    <p className="text-sm font-medium">{game.ageRating}</p>
                  </div>
                )}
              </div>
            </section>
          </ScrollReveal>

          {/* Confirmed Features */}
          {game.confirmedFeatures && game.confirmedFeatures.length > 0 && (
            <ScrollReveal>
              <section>
                <h2 className="font-display text-xl font-bold mb-4">
                  Confirmed Features
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {game.confirmedFeatures.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-lg border border-border bg-card p-3"
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-neon" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          )}

          {/* Media — Trailer */}
          {game.trailerUrl && (
            <ScrollReveal>
              <section>
                <h2 className="font-display text-xl font-bold mb-4">
                  Official Trailer
                </h2>
                <TrailerEmbed
                  url={game.trailerUrl}
                  title={game.title}
                  className="max-w-3xl"
                />
              </section>
            </ScrollReveal>
          )}

          {/* Screenshots */}
          {game.screenshots && game.screenshots.length > 0 && (
            <ScrollReveal>
              <section>
                <h2 className="font-display text-xl font-bold mb-4">
                  Screenshots
                </h2>
                <ScreenshotGallery
                  screenshots={game.screenshots}
                  title={game.title}
                />
              </section>
            </ScrollReveal>
          )}

          {/* Official Links */}
          {game.officialLinks && (
            <ScrollReveal>
              <section>
                <h2 className="font-display text-xl font-bold mb-4">
                  Official Links
                </h2>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(game.officialLinks).map(([key, url]) =>
                    url ? (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm transition-colors hover:border-violet hover:text-violet"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </a>
                    ) : null
                  )}
                </div>
              </section>
            </ScrollReveal>
          )}

          {/* Leaks & Rumors */}
          {game.leaks && game.leaks.length > 0 && (
            <ScrollReveal>
              <LeaksSection leaks={game.leaks} />
            </ScrollReveal>
          )}

          {/* FAQ */}
          {game.faq && game.faq.length > 0 && (
            <ScrollReveal>
              <section>
                <h2 className="font-display text-xl font-bold mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3 max-w-3xl">
                  {game.faq.map((faq, i) => (
                    <details
                      key={i}
                      className="group rounded-xl border border-border bg-card overflow-hidden"
                    >
                      <summary className="flex cursor-pointer items-center justify-between p-4 text-sm font-medium hover:bg-card-hover transition-colors">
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
              </section>
            </ScrollReveal>
          )}

          {/* Tags */}
          {game.tags && game.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {game.tags.map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </Container>
    </>
  );
}
