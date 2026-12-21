"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  name: string;
  city: string;
  photo: string;
  statement: string;
  bio: string;
}

export function AboutSection({
  name,
  city,
  photo,
  statement,
  bio,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLParagraphElement>(null);

  const words = statement.split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: photoRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      if (wordsRef.current) {
        const spans = wordsRef.current.querySelectorAll(".about-word");
        gsap.fromTo(
          spans,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: wordsRef.current,
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-white/10 px-5 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between font-mono-tc text-[11px] tracking-[0.25em] text-[#9E9B93] uppercase">
            <span>Sequence 03 — About</span>
            <span>{city}</span>
          </div>

          <div
            ref={photoRef}
            className="relative aspect-[4/5] w-full overflow-hidden border border-white/15 bg-[#121215]"
          >
            {photo ? (
              <img
                src={photo}
                alt={`${name} portrait`}
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between p-6">
                <span className="font-mono-tc text-[10px] tracking-[0.25em] text-[#9E9B93] uppercase">
                  Portrait Slot • Add in /keystatic
                </span>
                <div>
                  <div className="font-display text-5xl font-extrabold tracking-tight text-white/15 uppercase">
                    {name.split(" ")[0]}
                  </div>
                  <div className="mt-2 h-[2px] w-20 bg-[#C8FF3D]" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8 lg:pt-10">
          <p
            ref={wordsRef}
            className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-[#F2EFE8]"
          >
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`} className="about-word inline-block mr-[0.28em]">
                {word}
              </span>
            ))}
          </p>

          <p className="mt-10 max-w-xl text-base leading-relaxed text-[#9E9B93] sm:text-lg">
            {bio}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 font-mono-tc text-xs uppercase sm:grid-cols-4">
            <div>
              <span className="block text-[10px] text-[#9E9B93]">Base</span>
              <span className="mt-1 block text-[#F2EFE8]">{city}</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#9E9B93]">Tracks</span>
              <span className="mt-1 block text-[#F2EFE8]">04 Disciplines</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#9E9B93]">Status</span>
              <span className="mt-1 block text-[#C8FF3D]">Open for work</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#9E9B93]">Mode</span>
              <span className="mt-1 block text-[#F2EFE8]">Remote / Local</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
