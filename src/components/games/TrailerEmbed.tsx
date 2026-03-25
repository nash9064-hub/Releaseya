"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrailerEmbedProps {
  url: string;
  title: string;
  className?: string;
}

function getYoutubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export function TrailerEmbed({ url, title, className }: TrailerEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const videoId = getYoutubeId(url);

  if (!videoId) return null;

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-xl bg-navy",
        className
      )}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={`${title} - Official Trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex items-center justify-center"
          aria-label={`Play ${title} trailer`}
        >
          <Image
            src={thumbnailUrl}
            alt={`${title} trailer thumbnail`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 640px"
          />
          <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />
          <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-violet/90 text-white shadow-lg transition-transform group-hover:scale-110">
            <Play className="h-7 w-7 fill-current ml-1" />
          </div>
        </button>
      )}
    </div>
  );
}
