import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getGamesByMonth,
  getGamesByYear,
  getAvailableYears,
  getAvailableMonths,
} from "@/lib/games";
import { getMonthName } from "@/lib/utils";
import { buildMetadata, buildItemListJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { YearTabs } from "@/components/schedule/YearTabs";
import { MonthTabs } from "@/components/schedule/MonthTabs";
import { ScheduleClient } from "@/components/schedule/ScheduleClient";

interface PageProps {
  params: Promise<{ year: string; month: string }>;
}

export function generateStaticParams() {
  const params: { year: string; month: string }[] = [];
  for (const year of getAvailableYears()) {
    for (const month of getAvailableMonths(year)) {
      params.push({ year: year.toString(), month: month.toString() });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { year, month } = await params;
  const monthName = getMonthName(parseInt(month));
  return buildMetadata({
    title: `Game Releases ${monthName} ${year}`,
    description: `All video games releasing in ${monthName} ${year}. Complete schedule with release dates, platforms, and ratings.`,
    path: `/games/releases/${year}/${month}`,
  });
}

export default async function MonthReleasesPage({ params }: PageProps) {
  const { year: yearStr, month: monthStr } = await params;
  const year = parseInt(yearStr);
  const month = parseInt(monthStr);

  if (!getAvailableYears().includes(year)) notFound();
  if (month < 1 || month > 12) notFound();

  const games = getGamesByMonth(year, month);
  const availableMonths = getAvailableMonths(year);
  const monthName = getMonthName(month);

  return (
    <>
      <JsonLd
        data={buildItemListJsonLd(games, `${monthName} ${year} Game Releases`)}
      />

      <Container className="py-8 space-y-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Games", href: "/games" },
            { label: `${year} Releases`, href: `/games/releases/${year}` },
            { label: monthName },
          ]}
        />

        <div>
          <h1 className="font-display text-3xl font-extrabold">
            {monthName} {year} Game Releases
          </h1>
          <p className="mt-1 text-sm text-muted">
            {games.length} games releasing in {monthName} {year}
          </p>
        </div>

        <YearTabs activeYear={year} />
        <MonthTabs
          year={year}
          activeMonth={month}
          availableMonths={availableMonths}
        />

        <ScheduleClient games={games} />
      </Container>
    </>
  );
}
