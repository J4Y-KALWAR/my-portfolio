"use client";

import { useEffect, useState, useCallback } from "react";

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [frame, setFrame] = useState(0);

  const finish = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem("timeline_intro_seen", "1");
    } catch {
      // ignore storage errors
    }
    onDone();
  }, [onDone]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("timeline_intro_seen") === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      finish();
      return;
    }

    const totalMs = 1900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / totalMs);
      setFrame(Math.floor(progress * 48)); // 24fps * 2s = 48 frames
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        finish();
      }
    };

    window.addEventListener("keydown", onKey);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKey);
    };
  }, [finish]);

  if (!visible) return null;

  const sec = String(Math.floor(frame / 24)).padStart(2, "0");
  const frm = String(frame % 24).padStart(2, "0");
  const pct = Math.min(100, Math.round((frame / 48) * 100));

  return (
    <div
      role="status"
      aria-label="Loading timeline"
      onClick={finish}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between bg-[#0A0A0B] p-6 text-[#F2EFE8] sm:p-10"
    >
      <div className="flex items-center justify-between font-mono-tc text-xs tracking-[0.25em] text-[#9E9B93] uppercase">
        <span>THE TIMELINE</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            finish();
          }}
          className="border border-white/20 px-3 py-1 text-[10px] tracking-[0.2em] text-[#F2EFE8] uppercase transition-colors hover:border-[#C8FF3D] hover:text-[#C8FF3D]"
        >
          Skip
        </button>
      </div>

      <div className="flex flex-col items-start">
        <span className="font-mono-tc text-xs tracking-[0.3em] text-[#FF4533] uppercase">
          ● REC 24FPS
        </span>
        <div className="font-mono-tc mt-2 text-5xl font-semibold tracking-tight sm:text-8xl md:text-9xl">
          00:00:{sec}:{frm}
        </div>
        <div className="mt-6 h-[3px] w-full max-w-xl bg-white/10">
          <div
            className="h-full transition-none"
            style={{
              width: `${pct}%`,
              background:
                "linear-gradient(90deg, #3D7BFF 0%, #FF4533 33%, #C8FF3D 66%, #A66BFF 100%)",
            }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono-tc text-[10px] tracking-[0.25em] text-[#9E9B93] uppercase">
        <span>4 Tracks Armed</span>
        <span>Click or Esc to cut in</span>
      </div>
    </div>
  );
}
