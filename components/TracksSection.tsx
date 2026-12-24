"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CODE_LINES = [
  "export function Card({ title }) {",
  "  return (",
  '    <article className="p-5 bg-zinc-900">',
  '      <span className="badge">V1 • DEV</span>',
  "      <h3>{title}</h3>",
  '      <button>Ship →</button>',
  "    </article>",
  "  );",
  "}",
];

function DevTrackDemo() {
  const [typed, setTyped] = useState(CODE_LINES.join("\n").length);
  const full = CODE_LINES.join("\n");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setTyped(0);
    const id = window.setInterval(() => {
      i += 2;
      if (i >= full.length) {
        setTyped(full.length);
        i = 0;
      } else {
        setTyped(i);
      }
    }, 45);
    return () => window.clearInterval(id);
  }, [full]);

  const progress = typed / full.length;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <pre className="min-h-[190px] overflow-hidden border border-[#3D7BFF]/35 bg-[#070B14] p-4 font-mono-tc text-[11px] leading-relaxed text-[#9EC1FF] sm:text-xs">
        <code>
          {full.slice(0, typed)}
          <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#3D7BFF] align-middle" />
        </code>
      </pre>

      <div className="flex min-h-[190px] flex-col justify-between border border-white/15 bg-[#121215] p-4 sm:p-5">
        <div
          className="transition-all duration-300"
          style={{ opacity: Math.min(1, 0.25 + progress * 0.9) }}
        >
          <span className="inline-block border border-[#3D7BFF]/60 px-2 py-0.5 font-mono-tc text-[10px] tracking-widest text-[#3D7BFF]">
            V1 • LIVE UI
          </span>
          <h4 className="mt-4 font-display text-2xl font-bold">Built in real time</h4>
          <p className="mt-2 text-xs text-[#9E9B93]">
            Clean React & Next.js systems that compile straight into responsive product UI.
          </p>
        </div>
        <div className="mt-4 h-1.5 w-full bg-white/10">
          <div
            className="h-full bg-[#3D7BFF] transition-all duration-100"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function EditTrackDemo() {
  const [split, setSplit] = useState(50);

  return (
    <div className="space-y-3">
      <div className="relative h-[190px] w-full overflow-hidden border border-[#FF4533]/35 bg-[#161618] select-none sm:h-[210px]">
        {/* BEFORE: Flat LOG footage */}
        <div
          className="absolute inset-0 flex items-end justify-start p-5"
          style={{
            background:
              "linear-gradient(135deg, #4b4b4c 0%, #686866 45%, #3f3f41 100%)",
          }}
        >
          <span className="font-mono-tc bg-black/50 px-2 py-1 text-[10px] tracking-widest text-white/80 uppercase">
            Before • Flat Log
          </span>
        </div>

        {/* AFTER: Graded cinematic look */}
        <div
          className="absolute inset-0 flex items-end justify-end p-5"
          style={{
            clipPath: `inset(0 0 0 ${split}%)`,
            background:
              "linear-gradient(135deg, #0c1428 0%, #8f1d14 48%, #ff6b35 100%)",
          }}
        >
          <span className="font-mono-tc bg-black/60 px-2 py-1 text-[10px] tracking-widest text-[#FF4533] uppercase">
            After • Graded
          </span>
        </div>

        {/* Scrubber line */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#F2EFE8]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F2EFE8] bg-[#0A0A0B] font-mono-tc text-[10px]">
            ↔
          </div>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare before and after color grade"
          data-cursor="DRAG"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="flex justify-between font-mono-tc text-[10px] tracking-widest text-[#9E9B93] uppercase">
        <span>Drag to scrub grade</span>
        <span>Split {split}%</span>
      </div>
    </div>
  );
}

function DesignTrackDemo() {
  const pathRef = useRef<SVGPathElement>(null);

  const drawLogo = () => {
    const el = pathRef.current;
    if (!el) return;
    const len = el.getTotalLength();
    gsap.fromTo(
      el,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }
    );
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    drawLogo();
  }, []);

  return (
    <div className="flex flex-col items-center justify-between gap-4 border border-[#C8FF3D]/35 bg-[#0E1108] p-5 sm:h-[210px] sm:flex-row">
      <svg
        viewBox="0 0 260 120"
        className="h-32 w-full max-w-[300px]"
        aria-label="Animated geometric logo mark drawing itself"
      >
        <path
          ref={pathRef}
          d="M20 98 L65 22 L110 98 M40 68 L90 68 M135 22 L135 98 M135 22 L195 22 C225 22 225 60 195 60 L135 60 M185 60 L235 98"
          fill="none"
          stroke="#C8FF3D"
          strokeWidth="6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <div className="text-center sm:text-right">
        <p className="font-mono-tc text-[10px] tracking-[0.25em] text-[#C8FF3D] uppercase">
          Vector Stroke System
        </p>
        <p className="mt-2 max-w-[200px] text-xs text-[#9E9B93]">
          Geometric identity marks drawn straight from grid construction.
        </p>
        <button
          type="button"
          onClick={drawLogo}
          className="mt-4 inline-flex items-center gap-1.5 border border-[#C8FF3D]/50 px-3 py-1.5 font-mono-tc text-[10px] tracking-widest text-[#C8FF3D] uppercase hover:bg-[#C8FF3D] hover:text-[#0A0A0B]"
        >
          <RotateCcw className="h-3 w-3" />
          Redraw
        </button>
      </div>
    </div>
  );
}

const FUNNEL_STAGES = [
  { label: "Awareness", width: "100%", note: "Stage 1" },
  { label: "Interest", width: "74%", note: "Stage 2" },
  { label: "Consideration", width: "52%", note: "Stage 3" },
  { label: "Conversion", width: "32%", note: "Stage 4" },
];

function GrowthTrackDemo() {
  return (
    <div className="space-y-2.5 border border-[#A66BFF]/35 bg-[#100B17] p-4 sm:p-5">
      <div className="flex items-center justify-between font-mono-tc text-[10px] tracking-[0.22em] uppercase">
        <span className="text-[#A66BFF]">Conversion Funnel</span>
        <span className="border border-[#A66BFF]/50 px-2 py-0.5 text-[#F2EFE8]/80">
          Illustrative
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {FUNNEL_STAGES.map((stage) => (
          <div key={stage.label} className="space-y-1">
            <div className="flex justify-between font-mono-tc text-[11px] text-[#F2EFE8]/85">
              <span>{stage.label}</span>
              <span className="text-[#9E9B93]">{stage.note}</span>
            </div>
            <div className="h-5 w-full bg-white/5">
              <div
                className="flex h-full items-center justify-end px-2 font-mono-tc text-[10px] font-semibold text-[#0A0A0B]"
                style={{
                  width: stage.width,
                  background: "linear-gradient(90deg, #6E3AFF, #A66BFF)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="pt-1 font-mono-tc text-[10px] text-[#9E9B93]">
        Illustrative model only — not real client metrics.
      </p>
    </div>
  );
}

const PANELS = [
  {
    id: "dev",
    channel: "V1",
    color: "#3D7BFF",
    title: "Development",
    desc: "Full-stack web apps, APIs, and motion-driven frontends built for speed.",
    demo: <DevTrackDemo />,
  },
  {
    id: "edit",
    channel: "V2",
    color: "#FF4533",
    title: "Video Editing",
    desc: "Commercial cuts, reels, pacing, sound design, and cinematic grading.",
    demo: <EditTrackDemo />,
  },
  {
    id: "design",
    channel: "V3",
    color: "#C8FF3D",
    title: "Graphic Design",
    desc: "Logos, type systems, posters, and brand kits built to hold attention.",
    demo: <DesignTrackDemo />,
  },
  {
    id: "marketing",
    channel: "A1",
    color: "#A66BFF",
    title: "Growth & Marketing",
    desc: "Funnels, creative testing, paid distribution, and retention strategy.",
    demo: <GrowthTrackDemo />,
  },
];

export function TracksSection() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    // Pinned horizontal scroll on desktop only; stacked on mobile
    mm.add("(min-width: 768px)", () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="tracks"
      ref={containerRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0A0B] py-16 md:flex md:h-dvh md:flex-col md:justify-center md:pb-20 md:pt-8"
    >
      <div className="mb-6 px-5 sm:px-10 md:mb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-tc text-[11px] tracking-[0.25em] text-[#9E9B93] uppercase">
              Sequence 04 — Four Tracks
            </span>
            <h2 className="font-display mt-1.5 text-3xl font-extrabold tracking-tight uppercase sm:text-5xl">
              Multi-Track Craft
            </h2>
          </div>
          <span className="hidden font-mono-tc text-[11px] tracking-[0.2em] text-[#9E9B93] uppercase md:inline">
            Scroll to pan timeline →
          </span>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex flex-col gap-6 px-5 sm:px-10 md:w-max md:flex-row md:gap-8 md:pr-24"
      >
        {PANELS.map((panel) => (
          <article
            key={panel.id}
            className="flex w-full flex-col justify-between border border-white/12 bg-[#111114] p-5 sm:p-6 md:w-[76vw] md:max-w-[820px] md:shrink-0"
            style={{ borderTop: `4px solid ${panel.color}` }}
          >
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <div>
                <span
                  className="font-mono-tc text-xs font-semibold tracking-[0.25em] uppercase"
                  style={{ color: panel.color }}
                >
                  {panel.channel} • Track
                </span>
                <h3 className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  {panel.title}
                </h3>
                <p className="mt-1.5 max-w-lg text-sm text-[#9E9B93]">{panel.desc}</p>
              </div>
            </div>
            {panel.demo}
          </article>
        ))}
      </div>
    </section>
  );
}
