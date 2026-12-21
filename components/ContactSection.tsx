"use client";

import { useRef, useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { getWhatsAppHref } from "@/lib/whatsapp";
import { MagneticButton } from "./MagneticButton";

interface ContactSectionProps {
  email: string;
  whatsapp: string;
  city: string;
}

export function ContactSection({ email, whatsapp, city }: ContactSectionProps) {
  const startedAtRef = useRef<number>(Date.now());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "Multi-Track (Dev + Edit/Design/Growth)",
    budget: "",
    message: "",
    website: "", // honeypot
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          elapsedMs: Date.now() - startedAtRef.current,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send message.");
        return;
      }

      setStatus("sent");
      setFeedback("Message sent. I'll get back to you soon.");
      setForm({
        name: "",
        email: "",
        service: "Multi-Track (Dev + Edit/Design/Growth)",
        budget: "",
        message: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try WhatsApp instead.");
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 px-5 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="font-mono-tc text-[11px] tracking-[0.25em] text-[#C8FF3D] uppercase">
            Sequence 08 — Contact
          </span>
          <h2 className="font-display mt-3 text-4xl font-extrabold leading-[0.95] tracking-tight uppercase sm:text-6xl">
            Roll the next project
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-[#9E9B93] sm:text-base">
            Send a brief through the form or jump straight onto WhatsApp. Based in {city}, working remote worldwide.
          </p>

          <div className="mt-8 space-y-4">
            <MagneticButton
              href={getWhatsAppHref(whatsapp)}
              target="_blank"
              rel="noreferrer"
              cursorLabel="CHAT"
              className="gap-2.5 bg-[#C8FF3D] px-6 py-3.5 font-mono-tc text-xs font-semibold tracking-[0.2em] text-[#0A0A0B] uppercase hover:bg-[#F2EFE8]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {whatsapp}
            </MagneticButton>

            <div className="pt-2 font-mono-tc text-xs text-[#9E9B93]">
              Direct:{" "}
              <a
                href={`mailto:${email}`}
                className="text-[#F2EFE8] underline underline-offset-4 hover:text-[#C8FF3D]"
              >
                {email}
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4 border border-white/12 bg-[#111114] p-6 sm:p-8 lg:col-span-7"
        >
          {/* Honeypot field for spam bots */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
                Name *
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="mt-1.5 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F2EFE8] placeholder:text-white/25 focus:border-[#C8FF3D] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
                Email *
              </span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@domain.com"
                className="mt-1.5 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F2EFE8] placeholder:text-white/25 focus:border-[#C8FF3D] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
                Service
              </span>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="mt-1.5 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F2EFE8] focus:border-[#C8FF3D] focus:outline-none"
              >
                <option>Multi-Track (Dev + Edit/Design/Growth)</option>
                <option>Full Stack Development</option>
                <option>Video Editing</option>
                <option>Graphic Design</option>
                <option>Growth & Marketing</option>
              </select>
            </label>

            <label className="block">
              <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
                Budget (optional)
              </span>
              <input
                type="text"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                placeholder="e.g. $500–$2k or NPR"
                className="mt-1.5 w-full border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F2EFE8] placeholder:text-white/25 focus:border-[#C8FF3D] focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="font-mono-tc text-[10px] tracking-[0.2em] text-[#9E9B93] uppercase">
              Message *
            </span>
            <textarea
              required
              rows={4}
              minLength={10}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me what you're building, editing, designing, or growing..."
              className="mt-1.5 w-full resize-none border border-white/15 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-[#F2EFE8] placeholder:text-white/25 focus:border-[#C8FF3D] focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 bg-[#F2EFE8] px-6 py-3 font-mono-tc text-xs font-semibold tracking-[0.2em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#C8FF3D] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {status === "sending" ? "Sending..." : "Send Brief"}
            </button>

            {feedback && (
              <p
                role="status"
                className={`flex items-center gap-2 font-mono-tc text-xs ${
                  status === "sent" ? "text-[#C8FF3D]" : "text-[#FF4533]"
                }`}
              >
                {status === "sent" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                {feedback}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
