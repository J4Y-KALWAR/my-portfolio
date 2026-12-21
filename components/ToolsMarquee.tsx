import type { Testimonial } from "@/lib/content";

export function ToolsMarquee({ tools }: { tools: string[] }) {
  if (!tools.length) return null;
  const loop = [...tools, ...tools];

  return (
    <section
      aria-label="Tools and stack"
      className="overflow-hidden border-y border-white/10 bg-[#0E0E10] py-8"
    >
      <div className="mb-4 px-5 sm:px-10">
        <span className="font-mono-tc text-[10px] tracking-[0.25em] text-[#9E9B93] uppercase">
          Sequence 07 — Toolkit
        </span>
      </div>
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {loop.map((tool, idx) => (
          <span
            key={`${tool}-${idx}`}
            className="flex items-center gap-10 font-display text-2xl font-bold tracking-tight text-[#F2EFE8]/85 sm:text-4xl"
          >
            {tool}
            <span className="h-2 w-2 rounded-full bg-[#C8FF3D]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  // Strictly hidden while empty
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section
      aria-label="Testimonials"
      className="border-t border-white/10 px-5 py-20 sm:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <span className="font-mono-tc text-[11px] tracking-[0.25em] text-[#9E9B93] uppercase">
          Client Notes
        </span>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <blockquote
              key={`${t.author}-${i}`}
              className="border border-white/12 bg-[#111114] p-6"
            >
              <p className="text-sm leading-relaxed text-[#F2EFE8]/90">
                “{t.quote}”
              </p>
              <footer className="mt-5 font-mono-tc text-[10px] tracking-widest text-[#9E9B93] uppercase">
                {t.author}
                {t.role ? ` — ${t.role}` : ""}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
