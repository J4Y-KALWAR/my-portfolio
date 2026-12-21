import Link from "next/link";
import type { SocialLink } from "@/lib/content";

interface FooterProps {
  name: string;
  city: string;
  email: string;
  socials: SocialLink[];
}

export function Footer({ name, city, email, socials }: FooterProps) {
  return (
    <footer className="border-t border-white/10 px-5 pb-28 pt-10 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div className="font-mono-tc text-xs tracking-[0.18em] text-[#9E9B93] uppercase">
          <span className="text-[#F2EFE8]">{name}</span> • {city} • {email}
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono-tc text-[11px] tracking-[0.18em] text-[#9E9B93] uppercase">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F2EFE8]"
            >
              {s.label}
            </a>
          ))}
          <Link
            href="/keystatic"
            className="text-[10px] underline underline-offset-4 opacity-60 transition-opacity hover:text-[#C8FF3D] hover:opacity-100"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
