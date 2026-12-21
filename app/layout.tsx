import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "AJAY GUPTA — THE TIMELINE",
    template: "%s — AJAY GUPTA",
  },
  description:
    "Full stack developer, video editor, graphic designer, and marketer based in Kathmandu. I build. I cut. I design. I grow.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"
  ),
  openGraph: {
    type: "website",
    title: "AJAY GUPTA — THE TIMELINE",
    description: "I build. I cut. I design. I grow. Portfolio from Kathmandu.",
    siteName: "THE TIMELINE",
  },
  twitter: {
    card: "summary_large_image",
    title: "AJAY GUPTA — THE TIMELINE",
    description: "I build. I cut. I design. I grow.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0A0A0B] text-[#F2EFE8] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
