"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { TRACKS } from "@/lib/tracks";

const NAV_ITEMS = [
  { id: "hero", label: "Intro", tc: "00:00" },
  { id: "showreel", label: "Reel", tc: "00:12" },
  { id: "about", label: "About", tc: "00:24" },
  { id: "tracks", label: "Tracks", tc: "00:36" },
  { id: "work", label: "Work", tc: "00:52" },
  { id: "process", label: "Process", tc: "01:10" },
  { id: "contact", label: "Contact", tc: "01:28" },
];

export function PlayheadNav({ name, email }: { name: string; email: string }) {
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const totalFrames = Math.round(progress * 90 * 24);
  const mins = String(Math.floor(totalFrames / (60 * 24))).padStart(2, "0");
  const secs = String(Math.floor((totalFrames / 24) % 60)).padStart(2, "0");
  const frames = String(totalFrames % 24).padStart(2, "0");

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Full-screen Timeline Menu Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Timeline navigation menu"
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0A0A0B]/98 p-6 backdrop-blur-md sm:p-12"
        >
          <div className="flex items-center justify-between font-mono-tc text-xs tracking-[0.25em] text-[#9E9B93] uppercase">
            <span>{name} — MENU</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-[#F2EFE8] hover:border-[#C8FF3D] hover:text-[#C8FF3D]"
            >
              <X className="h-4 w-4" />
              Close
            </button>
          </div>

          <nav className="my-auto grid gap-2 sm:gap-3">
            {NAV_ITEMS.map((item, idx) => {
              const color = TRACKS[idx % TRACKS.length].color;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className="group flex items-baseline justify-between border-b border-white/10 py-3 text-left transition-colors hover:border-white/40 sm:py-4"
                >
                  <span className="font-display text-4xl font-bold tracking-tight text-[#F2EFE8] transition-transform duration-300 group-hover:translate-x-3 sm:text-6xl">
                    {item.label}
                  </span>
                  <span
                    className="font-mono-tc text-xs tracking-widest uppercase"
                    style={{ color }}
                  >
                    TC {item.tc}:00
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 font-mono-tc text-xs text-[#9E9B93]">
            <span>{email}</span>
            <Link
              href="/keystatic"
              onClick={() => setMenuOpen(false)}
              className="underline hover:text-[#C8FF3D]"
            >
              Admin (/keystatic)
            </Link>
          </div>
        </div>
      )}

      {/* Fixed Bottom Playhead Bar */}
      <nav
        aria-label="Timeline playhead navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#0A0A0B]/90 backdrop-blur-md"
      >
        {/* 4-track colour progress strip */}
        <div className="relative h-[3px] w-full bg-white/10">
          <div
            className="h-full origin-left"
            style={{
              width: `${progress * 100}%`,
              background:
                "linear-gradient(90deg, #3D7BFF 0%, #FF4533 35%, #C8FF3D 70%, #A66BFF 100%)",
            }}
          />
          <div
            className="absolute -top-1.5 h-4 w-[2px] bg-[#F2EFE8]"
            style={{ left: `${progress * 100}%` }}
            aria-hidden="true"
          />
        </div>

        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#FF4533]" aria-hidden="true" />
            <span className="font-mono-tc text-xs tracking-widest text-[#F2EFE8]">
              00:{mins}:{secs}:{frames}
            </span>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase transition-colors hover:text-[#F2EFE8]"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5 font-mono-tc text-[10px] tracking-[0.2em] text-[#F2EFE8] uppercase transition-colors hover:border-[#C8FF3D] hover:text-[#C8FF3D]"
          >
            <Menu className="h-3.5 w-3.5" />
            Menu
          </button>
        </div>
      </nav>
    </>
  );
}
