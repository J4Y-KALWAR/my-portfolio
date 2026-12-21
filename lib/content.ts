import fs from "node:fs";
import path from "node:path";
import type { TrackId } from "./tracks";

export interface SocialLink {
  label: string;
  url: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface SiteContent {
  name: string;
  city: string;
  email: string;
  whatsapp: string;
  tagline: string;
  aboutPhoto: string;
  aboutStatement: string;
  aboutBio: string;
  showreelUrl: string;
  tools: string[];
  socials: SocialLink[];
  testimonials: Testimonial[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  track: TrackId;
  thumbnail: string;
  description: string;
  role: string;
  result: string;
  liveUrl: string;
  githubUrl: string;
  videoUrl: string;
  gallery: string[];
  featured: boolean;
  year: string;
  clientLabel: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content");

const DEFAULT_SITE: SiteContent = {
  name: "AJAY GUPTA",
  city: "KATHMANDU",
  email: "g870jay@gamil.com",
  whatsapp: "9800000011",
  tagline: "I build. I cut. I design. I grow.",
  aboutPhoto: "",
  aboutStatement:
    "I treat every brand like a timeline — code, motion, identity, and growth cut to the same rhythm so nothing feels stitched together.",
  aboutBio:
    "Full stack developer, video editor, graphic designer, and marketer based in Kathmandu.",
  showreelUrl: "",
  tools: ["Next.js", "TypeScript", "GSAP", "Three.js", "Premiere Pro", "Figma"],
  socials: [],
  testimonials: [],
};

export function getSiteContent(): SiteContent {
  try {
    const file = path.join(CONTENT_DIR, "site.json");
    if (!fs.existsSync(file)) return DEFAULT_SITE;
    const raw = JSON.parse(fs.readFileSync(file, "utf-8")) as Partial<SiteContent>;
    return {
      ...DEFAULT_SITE,
      ...raw,
      tools: Array.isArray(raw.tools) ? raw.tools : DEFAULT_SITE.tools,
      socials: Array.isArray(raw.socials) ? raw.socials : [],
      testimonials: Array.isArray(raw.testimonials) ? raw.testimonials : [],
    };
  } catch {
    return DEFAULT_SITE;
  }
}

export function getAllProjects(): ProjectItem[] {
  try {
    const dir = path.join(CONTENT_DIR, "projects");
    if (!fs.existsSync(dir)) return [];
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
    const items: ProjectItem[] = files.map((file) => {
      const slug = file.replace(/\.json$/, "");
      const raw = JSON.parse(
        fs.readFileSync(path.join(dir, file), "utf-8")
      ) as Partial<ProjectItem>;
      return {
        slug,
        title: raw.title || slug,
        track: (raw.track as TrackId) || "dev",
        thumbnail: raw.thumbnail || "",
        description: raw.description || "",
        role: raw.role || "",
        result: raw.result || "",
        liveUrl: raw.liveUrl || "",
        githubUrl: raw.githubUrl || "",
        videoUrl: raw.videoUrl || "",
        gallery: Array.isArray(raw.gallery) ? raw.gallery.filter(Boolean) : [],
        featured: Boolean(raw.featured),
        year: raw.year || "2026",
        clientLabel: raw.clientLabel || "",
      };
    });

    return items.sort((a, b) => Number(b.featured) - Number(a.featured));
  } catch {
    return [];
  }
}

export function getProjectBySlug(slug: string): ProjectItem | null {
  return getAllProjects().find((p) => p.slug === slug) ?? null;
}

export function getWhatsAppHref(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  // Default Nepal country code if 10-digit local number
  const normalized = digits.length === 10 ? `977${digits}` : digits;
  const text = encodeURIComponent(
    message || "Hi Ajay, I saw your portfolio and would like to discuss a project."
  );
  return `https://wa.me/${normalized}?text=${text}`;
}
