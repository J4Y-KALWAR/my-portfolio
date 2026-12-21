import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Code2 } from "lucide-react";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { getTrack } from "@/lib/tracks";
import { SmartVideoPlayer } from "@/components/SmartVideoPlayer";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Media Offline" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getAllProjects();
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = all[idx];
  const nextProject = all[(idx + 1) % all.length];
  const track = getTrack(project.track);

  return (
    <main className="relative min-h-screen bg-[#0A0A0B] text-[#F2EFE8]">
      <div className="film-grain" aria-hidden="true" />
      <div className="h-1.5 w-full" style={{ background: track.color }} />

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-10 sm:py-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono-tc text-xs tracking-[0.2em] text-[#9E9B93] uppercase transition-colors hover:text-[#F2EFE8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Timeline
        </Link>

        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-3 font-mono-tc text-[11px] tracking-[0.25em] uppercase">
            <span style={{ color: track.color }}>
              {track.channel} • {track.label}
            </span>
            <span className="text-[#9E9B93]">• {project.year}</span>
            {project.clientLabel && (
              <span className="border border-white/15 px-2 py-0.5 text-[#9E9B93]">
                {project.clientLabel}
              </span>
            )}
          </div>

          <h1 className="font-display mt-4 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9E9B93] sm:text-lg">
            {project.description}
          </p>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#F2EFE8] px-5 py-3 font-mono-tc text-xs font-semibold tracking-widest text-[#0A0A0B] uppercase hover:bg-[#C8FF3D]"
                >
                  Live Link <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono-tc text-xs font-semibold tracking-widest text-[#F2EFE8] uppercase hover:border-[#F2EFE8]"
                >
                  GitHub <Code2 className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </header>

        {/* Metadata strip */}
        <div className="mt-12 grid gap-6 border-y border-white/12 py-6 sm:grid-cols-3">
          <div>
            <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
              My Role
            </span>
            <p className="mt-1 font-medium">{project.role || "—"}</p>
          </div>
          <div>
            <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
              Result
            </span>
            <p className="mt-1 font-medium">{project.result || "—"}</p>
          </div>
          <div>
            <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
              Track
            </span>
            <p className="mt-1 font-medium" style={{ color: track.color }}>
              {track.label}
            </p>
          </div>
        </div>

        {/* Video or Hero Thumbnail */}
        <div className="mt-12">
          {project.videoUrl ? (
            <SmartVideoPlayer
              url={project.videoUrl}
              title={project.title}
              poster={project.thumbnail || undefined}
              accent={track.color}
            />
          ) : project.thumbnail ? (
            <div
              className="overflow-hidden border border-white/15"
              style={{ viewTransitionName: `project-${project.slug}` }}
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full object-cover"
              />
            </div>
          ) : (
            <SmartVideoPlayer
              title={project.title}
              accent={track.color}
              placeholderLabel="Add a thumbnail, gallery images, or video link (YouTube, Vimeo, Drive) in /keystatic."
            />
          )}
        </div>

        {/* Gallery */}
        {project.gallery.length > 0 && (
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {project.gallery.map((img, i) => (
              <div key={`${img}-${i}`} className="overflow-hidden border border-white/15">
                <img
                  src={img}
                  alt={`${project.title} gallery ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Next project footer */}
        {nextProject && nextProject.slug !== project.slug && (
          <div className="mt-20 border-t border-white/12 pt-10">
            <span className="font-mono-tc text-[10px] tracking-[0.25em] text-[#9E9B93] uppercase">
              Next Clip on Timeline
            </span>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group mt-3 flex items-center justify-between gap-4"
            >
              <span className="font-display text-3xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                {nextProject.title}
              </span>
              <ArrowRight className="h-8 w-8 shrink-0 text-[#9E9B93] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#F2EFE8]" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
