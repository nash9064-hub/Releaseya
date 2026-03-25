import { Metadata } from "next";
import { Music } from "lucide-react";
import { ComingSoon } from "@/components/ui/ComingSoon";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Music Releases — Coming Soon",
  description:
    "Releaseya is expanding to cover music releases. Get notified when our music release calendar launches.",
  path: "/music",
});

export default function MusicPage() {
  return <ComingSoon category="Music" icon={<Music className="h-16 w-16" />} />;
}
