export type VideoSourceType = "youtube" | "vimeo" | "drive" | "direct" | "link" | "none";

export interface ParsedVideo {
  type: VideoSourceType;
  embedUrl: string | null;
  originalUrl: string;
  providerLabel: string;
}

export function parseVideoUrl(raw?: string | null): ParsedVideo {
  const url = (raw ?? "").trim();
  if (!url) {
    return { type: "none", embedUrl: null, originalUrl: "", providerLabel: "" };
  }

  // YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      type: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`,
      originalUrl: url,
      providerLabel: "YouTube",
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: "vimeo",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?title=0&byline=0&portrait=0`,
      originalUrl: url,
      providerLabel: "Vimeo",
    };
  }

  // Google Drive
  const driveMatch = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/);
  if (driveMatch?.[1]) {
    return {
      type: "drive",
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
      originalUrl: url,
      providerLabel: "Google Drive",
    };
  }

  // Direct video file
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) {
    return {
      type: "direct",
      embedUrl: url,
      originalUrl: url,
      providerLabel: "Video",
    };
  }

  return {
    type: "link",
    embedUrl: null,
    originalUrl: url,
    providerLabel: "External Video",
  };
}
