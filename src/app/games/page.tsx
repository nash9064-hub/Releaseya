import { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  CalendarDays,
  TrendingUp,
  Star,
  Gamepad2,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Games — Browse All Releases",
  description:
    "Browse game releases for 2025, 2026 & 2027. Filter by year, month, platform, and genre. Ratings for released games.",
  path: "/games",
});

const quickLinks = [
  {
    href: "/games/releases/2025",
    icon: Star,
    title: "2025 Releases",
    desc: "Released games with ratings",
    color: "text-amber-400 bg-amber-400/10",
  },
  {
    href: "/games/releases/2026",
    icon: CalendarDays,
    title: "2026 Releases",
    desc: "Upcoming games schedule",
    color: "text-violet bg-violet/10",
  },
  {
    href: "/games/releases/2027",
    icon: CalendarDays,
    title: "2027 Releases",
    desc: "Far-future titles",
    color: "text-blue-400 bg-blue-400/10",
  },
  {
    href: "/games/most-anticipated",
    icon: TrendingUp,
    title: "Top 10 Most Anticipated",
    desc: "The hype list",
    color: "text-neon bg-neon/10",
  },
];

export default function GamesHubPage() {
  return (
    <Container className="py-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Games" }]}
        className="mb-6"
      />

      <div className="mb-10">
        <h1 className="font-display text-3xl font-extrabold flex items-center gap-3">
          <Gamepad2 className="h-8 w-8 text-violet" />
          Games
        </h1>
        <p className="mt-2 text-muted">
          Your complete guide to video game releases. Browse by year, discover the
          most anticipated titles, and see how 2025 games scored.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {quickLinks.map((link, i) => {
          const Icon = link.icon;
          return (
            <ScrollReveal key={link.href} delay={i * 0.08}>
              <Link
                href={link.href}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-violet/30 hover:bg-card-hover"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${link.color}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-lg font-bold group-hover:text-violet transition-colors">
                    {link.title}
                  </h2>
                  <p className="text-sm text-muted">{link.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted group-hover:text-violet transition-colors" />
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
    </Container>
  );
}
