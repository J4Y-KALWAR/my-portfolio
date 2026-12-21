import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { getSiteContent } from "@/lib/content";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(160),
  service: z.string().trim().min(1).max(80),
  budget: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().min(10, "Please share a short project brief").max(3000),
  website: z.string().max(0).optional().default(""), // honeypot
  elapsedMs: z.number().optional().default(0),
});

// Simple per-instance rate limit (5 requests / 10 minutes per IP)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  if (entry.count >= 5) return true;
  entry.count += 1;
  return false;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid form data." },
        { status: 400 }
      );
    }

    // Silent pass for bots tripping honeypot or submitting in < 1.2s
    if (parsed.data.website || (parsed.data.elapsedMs > 0 && parsed.data.elapsedMs < 1200)) {
      return NextResponse.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email sending isn't configured yet (missing RESEND_API_KEY). Use WhatsApp or email directly for now.",
        },
        { status: 503 }
      );
    }

    const site = getSiteContent();
    const resend = new Resend(apiKey);
    const to = process.env.CONTACT_TO_EMAIL || site.email;
    const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

    const { error } = await resend.emails.send({
      from: `Portfolio Inquiry <${from}>`,
      to: [to],
      replyTo: parsed.data.email,
      subject: `[THE TIMELINE] ${parsed.data.service} — ${parsed.data.name}`,
      text: [
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        `Service: ${parsed.data.service}`,
        `Budget: ${parsed.data.budget || "Not specified"}`,
        "",
        parsed.data.message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { error: "Could not send message right now. Please try WhatsApp." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error. Please try again." },
      { status: 500 }
    );
  }
}
