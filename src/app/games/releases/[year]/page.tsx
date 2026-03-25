import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGamesByYear, getAvailableYears, getAvailableMonths } from "@/lib/games";
import { buildMetadata, buildItemListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { YearTabs } from "@/components/schedule/YearTabs";
import { MonthTabs } from "@/components/schedule/MonthTabs";
import { ScheduleClient } from "@/components/schedule/ScheduleClient";

interface PageProps {
  params: Promise<{ year: string }>;
}

export function generateStaticParams() {
  return getAvailableYears().map((year) => ({ year: year.toString() }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { year } = await params;
  return buildMetadata({
    title: `${year} Game Releases — Full Schedule by Month`,
    description: `Complete list of video game releases in ${year}. Browse by month, platform, and genre. Release dates, platforms, and ratings.`,
    path: `/games/releases/${year}`,
  });
}

export default async function YearReleasesPage({ params }: PageProps) {
  const { year: yearStr } = await params;
  const year = parseInt(yearStr);

  if (!getAvailableYears().includes(year)) notFound();

  const games = getGamesByYear(year);
  const availableMonths = getAvailableMonths(year);

  return (
    <>
      <JsonLd data={buildItemListJsonLd(games, `${year} Game Releases`)} />

      <Container className="py-8 space-y-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Games", href: "/games" },
            { label: `${year} Releases` },
          ]}
        />

        <div>
          <h1 className="font-display text-3xl font-extrabold">
            {year} Game Releases
          </h1>
          <p className="mt-1 text-sm text-muted">
            {games.length} games &middot; Last updated: March 2026
          </p>
        </div>

        <YearTabs activeYear={year} />
        <MonthTabs year={year} availableMonths={availableMonths} />

        <ScheduleClient games={games} />
      </Container>
    </>
  );
}
