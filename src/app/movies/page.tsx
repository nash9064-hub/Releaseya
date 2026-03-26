import { Metadata } from "next";
import { Film } from "lucide-react";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Movie Releases — Coming Soon",
  description:
    "Releaseya is expanding to cover movie releases. Get notified when our movie release calendar launches.",
  path: "/movies",
});

export default function MoviesPage() {
  return <ComingSoon category="Movie" icon={<Film className="h-16 w-16" />} />;
}
