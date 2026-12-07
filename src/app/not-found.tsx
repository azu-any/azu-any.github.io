import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PuzzlePieceOutline } from "@/components/PuzzleIcons";

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-paper px-6 pb-24 pt-36 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-stage rounded-2xl border border-line bg-surface p-8 sm:p-12">
        <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
          Missing piece on the board.
        </h1>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink-soft">
          This route doesn’t match any page on azuanymila.me. Head back to the
          main table to explore Azuany’s projects, experience, and journey.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal-ink px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
            <PuzzlePieceOutline className="h-4 w-4 text-teal-ink" filled />
            <span>404 · Route not found</span>
          </span>
        </div>
      </div>
    </main>
  );
}
