"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmartVideoPlayer } from "./SmartVideoPlayer";

gsap.registerPlugin(ScrollTrigger);

export function ShowreelSection({ showreelUrl }: { showreelUrl: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frameRef.current || !sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { scale: 0.78, borderRadius: "16px" },
        {
          scale: 1,
          borderRadius: "0px",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "center center",
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative w-full overflow-hidden border-t border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between px-5 sm:px-10">
        <span className="font-mono-tc text-[11px] tracking-[0.25em] text-[#FF4533] uppercase">
          Sequence 02 — Showreel
        </span>
        <span className="font-mono-tc text-[11px] tracking-[0.2em] text-[#9E9B93] uppercase">
          2026 Cut • Fullscreen on scroll
        </span>
      </div>

      <div
        ref={frameRef}
        className="mx-auto w-full max-w-[1600px] overflow-hidden px-3 will-change-transform sm:px-6"
      >
        <SmartVideoPlayer
          url={showreelUrl}
          title="SHOWREEL 2026"
          accent="#FF4533"
          placeholderLabel="Drop a YouTube, Vimeo, or Google Drive showreel link in /keystatic → Site Settings."
        />
      </div>
    </section>
  );
}
