"use client";

import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { parseVideoUrl } from "@/lib/video";

interface SmartVideoPlayerProps {
  url?: string;
  title?: string;
  poster?: string;
  accent?: string;
  placeholderLabel?: string;
  className?: string;
}

export function SmartVideoPlayer({
  url,
  title = "Video player",
  poster,
  accent = "#FF4533",
  placeholderLabel = "Paste a YouTube, Vimeo, or Google Drive link in /keystatic",
  className = "",
}: SmartVideoPlayerProps) {
  const [activated, setActivated] = useState(false);
  const parsed = parseVideoUrl(url);

  if (parsed.type === "none") {
    return (
      <div
        className={`relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden border border-white/15 bg-[#121215] p-6 text-center ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${accent}, transparent 60%)`,
          }}
        />
        <span className="font-mono-tc relative z-10 mb-3 text-[10px] tracking-[0.28em] text-[#9E9B93] uppercase">
          Reel Slot • Ready
        </span>
        <p className="font-display relative z-10 text-2xl font-bold tracking-tight sm:text-4xl">
          {title}
        </p>
        <p className="relative z-10 mt-3 max-w-md font-mono-tc text-xs text-[#9E9B93]">
          {placeholderLabel}
        </p>
      </div>
    );
  }

  if (parsed.type === "link") {
    return (
      <div
        className={`relative flex aspect-video w-full flex-col items-center justify-center border border-white/15 bg-[#121215] p-6 text-center ${className}`}
      >
        <p className="font-display text-2xl font-bold">{title}</p>
        <a
          href={parsed.originalUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-2 border border-[#F2EFE8] bg-[#F2EFE8] px-5 py-2.5 font-mono-tc text-xs font-semibold tracking-widest text-[#0A0A0B] uppercase hover:bg-[#C8FF3D]"
        >
          Watch Video <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  if (!activated) {
    return (
      <button
        type="button"
        onClick={() => setActivated(true)}
        data-cursor="PLAY"
        aria-label={`Play ${title} (${parsed.providerLabel})`}
        className={`group relative flex aspect-video w-full items-center justify-center overflow-hidden border border-white/15 bg-[#121215] text-left ${className}`}
      >
        {poster ? (
          <img
            src={poster}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 ease-timeline group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${accent}, transparent 60%)`,
            }}
          />
        )}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F2EFE8]/40 bg-[#0A0A0B]/70 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
            style={{ borderColor: accent }}
          >
            <Play className="ml-1 h-6 w-6 fill-[#F2EFE8] text-[#F2EFE8]" />
          </span>
          <span className="font-mono-tc text-[10px] tracking-[0.25em] text-[#F2EFE8]/85 uppercase">
            Play • {parsed.providerLabel}
          </span>
        </div>
      </button>
    );
  }

  if (parsed.type === "direct" && parsed.embedUrl) {
    return (
      <div className={`relative aspect-video w-full overflow-hidden border border-white/15 bg-black ${className}`}>
        <video
          src={parsed.embedUrl}
          controls
          autoPlay
          playsInline
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative aspect-video w-full overflow-hidden border border-white/15 bg-black ${className}`}>
      <iframe
        src={parsed.embedUrl ?? undefined}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="h-full w-full"
        loading="lazy"
      />
    </div>
  );
}
