"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, Play } from "lucide-react";
import { TRACKS, type TrackId } from "@/lib/tracks";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(SplitText);

const ParticleScene = dynamic(
  () => import("./ParticleScene").then((m) => m.ParticleScene),
  { ssr: false }
);

interface HeroSectionProps {
  name: string;
  city: string;
  activeTrack: TrackId;
  onSelectTrack: (track: TrackId) => void;
  ready: boolean;
}

export function HeroSection({
  name,
  city,
  activeTrack,
  onSelectTrack,
  ready,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneMounted, setSceneMounted] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const id = window.requestAnimationFrame(() => setSceneMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Auto-cycle active track word every 2.8s unless user hovers/focuses
  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      if (pausedRef.current) return;
      const idx = TRACKS.findIndex((t) => t.id === activeTrack);
      const next = TRACKS[(idx + 1) % TRACKS.length];
      onSelectTrack(next.id);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [activeTrack, onSelectTrack, reducedMotion]);

  // Kinetic SplitText masked reveal once preloader cuts
  useEffect(() => {
    if (!ready || !nameRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      const split = SplitText.create(nameRef.current, {
        type: "chars,lines",
        mask: "lines",
      });
      gsap.from(split.chars, {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        stagger: 0.035,
        ease: "power4.out",
      });
      return () => split.revert();
    }, sectionRef);
    return () => ctx.revert();
  }, [ready, reducedMotion]);

  const currentTrack = TRACKS.find((t) => t.id === activeTrack) ?? TRACKS[0];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-5 pb-24 pt-6 sm:px-10 md:pb-28"
    >
      {/* Background grid & glow */}
      <div className="timeline-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-20 blur-[120px] transition-colors duration-700"
        style={{ background: currentTrack.color }}
        aria-hidden="true"
      />

      {/* Lazy-loaded 3D Particle Canvas */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-90 sm:left-[28%]">
        {sceneMounted && !reducedMotion ? (
          <ParticleScene activeTrack={activeTrack} isMobile={isMobile} />
        ) : (
          <div
            className="h-full w-full opacity-30"
            style={{
              background: `radial-gradient(circle at 65% 45%, ${currentTrack.color}, transparent 55%)`,
            }}
          />
        )}
      </div>

      {/* Top minimal timeline header */}
      <header className="relative z-10 flex items-center justify-between font-mono-tc text-[11px] tracking-[0.22em] text-[#9E9B93] uppercase">
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2 w-2 rounded-full transition-colors duration-500"
            style={{ background: currentTrack.color }}
          />
          <span className="text-[#F2EFE8]">THE TIMELINE</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden sm:inline">{city}</span>
          <span className="border border-white/15 px-2 py-0.5 text-[10px]">
            {currentTrack.channel} • {currentTrack.shortLabel}
          </span>
        </div>
      </header>

      {/* Main kinetic hero typography */}
      <div className="relative z-10 my-auto max-w-6xl py-12">
        <p className="font-mono-tc mb-4 text-xs tracking-[0.28em] text-[#9E9B93] uppercase">
          Sequence 01 — Full Stack • Edit • Design • Growth
        </p>

        <h1
          ref={nameRef}
          className="font-display text-[clamp(3.2rem,12vw,10.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-[#F2EFE8] uppercase"
        >
          {name}
        </h1>

        {/* Interactive 4-word morph controller */}
        <div
          className="mt-6 flex flex-wrap gap-x-4 gap-y-2 sm:mt-8 sm:gap-x-6"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          {TRACKS.map((track) => {
            const isActive = track.id === activeTrack;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectTrack(track.id)}
                onMouseEnter={() => onSelectTrack(track.id)}
                onFocus={() => {
                  pausedRef.current = true;
                  onSelectTrack(track.id);
                }}
                onBlur={() => {
                  pausedRef.current = false;
                }}
                data-cursor={track.shortLabel}
                className={`font-display relative text-left text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-4xl md:text-5xl ${
                  isActive ? "opacity-100" : "opacity-35 hover:opacity-75"
                }`}
                style={{ color: isActive ? track.color : "#F2EFE8" }}
              >
                {track.verb}
                <span
                  className={`block h-[2px] w-full origin-left transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                  style={{ background: track.color }}
                />
              </button>
            );
          })}
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton
            onClick={() => scrollTo("showreel")}
            cursorLabel="PLAY"
            className="gap-2.5 bg-[#F2EFE8] px-6 py-3.5 font-mono-tc text-xs font-semibold tracking-[0.2em] text-[#0A0A0B] uppercase hover:bg-[#C8FF3D]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Watch reel
          </MagneticButton>
          <MagneticButton
            onClick={() => scrollTo("work")}
            cursorLabel="VIEW"
            className="gap-2.5 border border-white/25 bg-[#0A0A0B]/60 px-6 py-3.5 font-mono-tc text-xs font-semibold tracking-[0.2em] text-[#F2EFE8] uppercase backdrop-blur-sm hover:border-[#F2EFE8]"
          >
            See work
            <ArrowDownRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>

      {/* Bottom cue inside hero */}
      <div className="relative z-10 flex items-center justify-between font-mono-tc text-[10px] tracking-[0.25em] text-[#9E9B93] uppercase">
        <span>Scroll to scrub playhead</span>
        <span className="hidden sm:inline">{currentTrack.summary}</span>
      </div>
    </section>
  );
}
