"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    title: "Discover",
    color: "#3D7BFF",
    desc: "Goals, audience, references, and constraints — mapped before a single frame or line is cut.",
  },
  {
    num: "02",
    title: "Plan",
    color: "#FF4533",
    desc: "Architecture, storyboard, design system, and launch sequence locked into one timeline.",
  },
  {
    num: "03",
    title: "Create",
    color: "#C8FF3D",
    desc: "Build the app, cut the edit, craft the identity, and assemble the growth assets in parallel.",
  },
  {
    num: "04",
    title: "Refine",
    color: "#A66BFF",
    desc: "Tighten pacing, performance, accessibility, colour, and messaging until every detail hits.",
  },
  {
    num: "05",
    title: "Launch",
    color: "#F2EFE8",
    desc: "Deploy, hand off clean source files, track real signals, and iterate where it counts.",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".process-step", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-white/10 px-5 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <span className="font-mono-tc text-[11px] tracking-[0.25em] text-[#9E9B93] uppercase">
          Sequence 06 — Process
        </span>
        <h2 className="font-display mt-2 text-4xl font-extrabold tracking-tight uppercase sm:text-6xl">
          How It Ships
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="process-step flex flex-col justify-between border border-white/12 bg-[#111114] p-5"
              style={{ borderTop: `3px solid ${step.color}` }}
            >
              <div>
                <span
                  className="font-mono-tc text-xs font-semibold tracking-widest"
                  style={{ color: step.color }}
                >
                  {step.num}
                </span>
                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9E9B93]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
