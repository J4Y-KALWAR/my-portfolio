"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/lib/content";
import { TRACKS, getTrack, type TrackId } from "@/lib/tracks";

gsap.registerPlugin(Flip);

const FILTERS: { id: "all" | TrackId; label: string; color: string }[] = [
  { id: "all", label: "All Tracks", color: "#F2EFE8" },
  ...TRACKS.map((t) => ({ id: t.id, label: t.shortLabel, color: t.color })),
];

export function WorkSection({ projects }: { projects: ProjectItem[] }) {
  const [filter, setFilter] = useState<"all" | TrackId>("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.track === filter);

  const handleFilter = (next: "all" | TrackId) => {
    if (gridRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      flipStateRef.current = Flip.getState(
        gridRef.current.querySelectorAll(".work-card")
      );
    }
    setFilter(next);
  };

  useEffect(() => {
    if (!flipStateRef.current || !gridRef.current) return;
    Flip.from(flipStateRef.current, {
      duration: 0.55,
      ease: "power3.inOut",
      absolute: false,
      onEnter: (els) =>
        gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.4 }),
    });
    flipStateRef.current = null;
  }, [filter]);

  return (
    <section
      id="work"
      className="relative border-t border-white/10 px-5 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tc text-[11px] tracking-[0.25em] text-[#9E9B93] uppercase">
              Sequence 05 — Selected Work
            </span>
            <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight uppercase sm:text-6xl">
              Cut List
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by track"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilter(f.id)}
                  className={`border px-3.5 py-2 font-mono-tc text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors ${
                    active
                      ? "bg-[#F2EFE8] text-[#0A0A0B]"
                      : "border-white/15 text-[#9E9B93] hover:border-white/40 hover:text-[#F2EFE8]"
                  }`}
                  style={
                    active
                      ? { background: f.color, borderColor: f.color, color: "#0A0A0B" }
                      : undefined
                  }
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid gap-6 sm:grid-cols-2"
        >
          {visible.map((project) => {
            const track = getTrack(project.track);
            return (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                data-cursor="VIEW"
                className="work-card group relative flex flex-col overflow-hidden border border-white/12 bg-[#111114] transition-colors hover:border-white/35"
              >
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#18181C]"
                  style={{ viewTransitionName: `project-${project.slug}` }}
                >
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-timeline group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col justify-between p-6 transition-transform duration-700 ease-timeline group-hover:scale-[1.03]"
                      style={{
                        background: `linear-gradient(135deg, #111114 0%, ${track.color}28 100%)`,
                      }}
                    >
                      <span
                        className="font-mono-tc text-[10px] tracking-[0.25em] uppercase"
                        style={{ color: track.color }}
                      >
                        {track.channel} • {track.label}
                      </span>
                      <span className="font-display text-3xl font-extrabold tracking-tight text-white/25 uppercase sm:text-4xl">
                        {project.clientLabel || track.shortLabel}
                      </span>
                    </div>
                  )}

                  {project.featured && (
                    <span className="absolute right-3 top-3 bg-[#0A0A0B]/85 px-2.5 py-1 font-mono-tc text-[9px] tracking-[0.2em] text-[#C8FF3D] uppercase">
                      Featured
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
                      <span style={{ color: track.color }}>{track.shortLabel}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-display mt-2 flex items-start justify-between gap-3 text-2xl font-bold tracking-tight">
                      <span>{project.title}</span>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#9E9B93] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F2EFE8]" />
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#9E9B93]">
                      {project.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {visible.length === 0 && (
          <div className="mt-12 border border-dashed border-white/15 p-12 text-center font-mono-tc text-xs text-[#9E9B93]">
            No projects in this track yet — add one in{" "}
            <Link href="/keystatic" className="underline text-[#F2EFE8]">
              /keystatic
            </Link>
            .
          </div>
        )}
      </div>
    </section>
  );
}
