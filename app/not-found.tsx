import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0A0A0B] px-6 text-[#F2EFE8]">
      <div className="film-grain" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-2">
        <div className="flex-1 bg-[#3D7BFF]" />
        <div className="flex-1 bg-[#FF4533]" />
        <div className="flex-1 bg-[#C8FF3D]" />
        <div className="flex-1 bg-[#A66BFF]" />
      </div>

      <div className="relative z-10 w-full max-w-2xl border border-[#FF4533]/50 bg-[#180705] p-8 text-center sm:p-14">
        <p className="font-mono-tc mb-4 text-xs tracking-[0.3em] text-[#FF4533] uppercase">
          Error 404 • TC 00:04:04:00
        </p>
        <h1 className="font-display text-5xl font-extrabold tracking-tight uppercase sm:text-7xl">
          Media Offline
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-[#F2EFE8]/70 sm:text-base">
          The clip you requested could not be located on the timeline. It may have been moved, trimmed, or unlinked.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#F2EFE8] bg-[#F2EFE8] px-6 py-3 font-mono-tc text-xs font-semibold tracking-widest text-[#0A0A0B] uppercase transition-transform hover:scale-[1.03]"
          >
            Return to Timeline
          </Link>
        </div>
      </div>
    </main>
  );
}
