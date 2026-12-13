"use client";

import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import type { RodVideo } from "@/types/rod";

const TYPE_LABELS: Record<RodVideo["videoType"], string> = {
  showcase: "Showcase",
  "how-to-get": "How to Get / Wish Guide",
  review: "Review & Test",
  comparison: "Comparison",
};

export function YouTubeEmbed({ video }: { video: RodVideo }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
      <div className="relative aspect-video w-full bg-[#0C1D24]">
        {loaded ? (
          <iframe
            src={`${video.embedUrl}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`Play video: ${video.title}`}
            className="group relative flex h-full w-full items-center justify-center text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={video.thumbnail}
              alt={video.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-[#102A35]/35 transition-colors group-hover:bg-[#102A35]/20" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-sm border border-[#E6CFA3]/80 bg-[#102A35]/90 text-[#F5F4EF] transition-colors group-hover:bg-[#287C78]">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <span className="absolute top-2.5 left-2.5 rounded-xs bg-[#102A35]/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#E6CFA3] uppercase">
              {TYPE_LABELS[video.videoType]}
            </span>
            {video.duration ? (
              <span className="tabular-nums absolute right-2.5 bottom-2.5 rounded-xs bg-black/80 px-1.5 py-0.5 text-[11px] font-medium text-white">
                {video.duration}
              </span>
            ) : null}
          </button>
        )}
      </div>
      <div className="flex items-start justify-between gap-3 p-3">
        <div className="min-w-0">
          <h4 className="line-clamp-2 text-sm font-semibold leading-snug text-[var(--text-main)]">
            {video.title}
          </h4>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Creator: <span className="font-medium text-[var(--text-main)]">{video.creator}</span>
          </p>
        </div>
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${video.title} on YouTube`}
          className="shrink-0 rounded-xs border border-[var(--border)] p-1.5 text-[var(--text-secondary)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
