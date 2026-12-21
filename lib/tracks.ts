export type TrackId = "dev" | "edit" | "design" | "marketing";

export interface TrackMeta {
  id: TrackId;
  label: string;
  shortLabel: string;
  verb: string;
  color: string;
  channel: string;
  summary: string;
}

export const TRACKS: TrackMeta[] = [
  {
    id: "dev",
    label: "Development",
    shortLabel: "Dev",
    verb: "I build.",
    color: "#3D7BFF",
    channel: "V1",
    summary: "Full-stack web apps, APIs, and motion-first interfaces.",
  },
  {
    id: "edit",
    label: "Video Editing",
    shortLabel: "Edit",
    verb: "I cut.",
    color: "#FF4533",
    channel: "V2",
    summary: "Rhythm-driven edits, colour grading, sound design, and reels.",
  },
  {
    id: "design",
    label: "Graphic Design",
    shortLabel: "Design",
    verb: "I design.",
    color: "#C8FF3D",
    channel: "V3",
    summary: "Visual identities, logos, typography systems, and social kits.",
  },
  {
    id: "marketing",
    label: "Growth & Marketing",
    shortLabel: "Growth",
    verb: "I grow.",
    color: "#A66BFF",
    channel: "A1",
    summary: "Funnels, paid campaigns, content strategy, and retention.",
  },
];

export const TRACK_MAP: Record<TrackId, TrackMeta> = TRACKS.reduce(
  (acc, track) => {
    acc[track.id] = track;
    return acc;
  },
  {} as Record<TrackId, TrackMeta>
);

export function getTrack(id: string): TrackMeta {
  return TRACK_MAP[id as TrackId] ?? TRACKS[0];
}
