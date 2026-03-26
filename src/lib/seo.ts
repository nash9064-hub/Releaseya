import type { Metadata } from "next";
import type { Game } from "@/types/game";
import type { FaqEntry } from "@/types/game";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://releaseya.com";

export function buildMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Releaseya",
      type: "website",
      ...(image && {
        images: [{ url: image, width: 1200, height: 630, alt: title }],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && { images: [image] }),
    },
  };
}

export function buildVideoGameJsonLd(game: Game) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    description: game.description,
    ...(game.releaseStatus === "released" && {
      datePublished: game.releaseDate,
    }),
    gamePlatform: game.platforms,
    genre: game.genres,
    author: {
      "@type": "Organization",
      name: game.developer,
    },
    publisher: {
      "@type": "Organization",
      name: game.publisher,
    },
    ...(game.coverImage && { image: game.coverImage }),
    ...(game.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: game.rating.toString(),
        bestRating: "5",
        worstRating: "1",
        ratingCount: (game.ratingCount || 100).toString(),
        ...(game.ratingSource && { name: game.ratingSource }),
      },
    }),
    url: `${SITE_URL}/games/${game.slug}`,
  };
}

export function buildFaqJsonLd(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildItemListJsonLd(games: Game[], listName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: games.length,
    itemListElement: games.map((game, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: game.title,
      url: `${SITE_URL}/games/${game.slug}`,
    })),
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Releaseya",
    url: SITE_URL,
    description:
      "The ultimate game release calendar for 2025, 2026 & 2027. Track upcoming releases and never miss a drop.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/games?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}
