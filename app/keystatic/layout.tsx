import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — THE TIMELINE",
  robots: { index: false, follow: false },
};

export default function KeystaticLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen">{children}</div>;
}
