import Link from "next/link";
import type { Metadata } from "next";
import { AlertTriangle, BookOpen, ExternalLink, FolderArchive } from "lucide-react";
import { FISHING_RODS } from "@/data/rods";
import { VerificationBadge } from "@/components/VerificationBadge";

export const metadata: Metadata = {
  title: "Sources, Verification & Disclaimer",
  description:
    "Data verification standards, source citations, audited PDF vs Wiki discrepancies, media archive licensing, and independent fan-made disclaimer for Fisch Wish Atlas.",
};

export default function SourcesPage() {
  const rodsWithDiscrepancies = FISHING_RODS.filter((r) => r.passive.discrepancyNotes.length > 0);
  const totalVideos = FISHING_RODS.reduce((sum, r) => sum + r.videos.length, 0);

  return (
    <div className="space-y-8">
      <header className="border-b border-[var(--border)] pb-4">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A62]">
          Provenance & Research Standards
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          Sources, Media Archive & Data Disclaimer
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--text-secondary)]">
          Fisch Wish Atlas is an independent fan-made project and is not affiliated with Roblox or
          the Fisch development team. Community wikis are cited transparently and never mislabeled
          as official developer statements.
        </p>
      </header>

      {/* Audited Discrepancies */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-[#B99A62]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-[var(--navy)]">
            Resolved & Flagged Data Discrepancies (PDF vs Live Fischipedia)
          </h2>
        </div>
        <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
          {rodsWithDiscrepancies.map((rod) =>
            rod.passive.discrepancyNotes.map((d) => (
              <div key={`${rod.slug}-${d.field}`} className="p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/rods/${rod.slug}`}
                    className="font-display text-sm font-bold text-[var(--navy)] hover:text-[var(--teal)]"
                  >
                    {rod.name} — {d.field}
                  </Link>
                  <VerificationBadge status={d.status} compact />
                </div>
                <p className="mt-1.5 text-[var(--text-secondary)]">
                  <strong>Prior claim:</strong> {d.previousClaim}
                </p>
                <p className="mt-1 text-[var(--text-main)]">
                  <strong>Verified finding:</strong> {d.verifiedFinding}
                </p>
                <p className="mt-1 text-[var(--text-secondary)]">
                  <strong>Impact:</strong> {d.impact}
                </p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Media Archive Summary */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2">
            <FolderArchive className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[var(--navy)]">
              Media & Visual Archive (`media-archive/`)
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            All verified visual assets and video references are cataloged in the repository&apos;s
            dedicated <code>media-archive/</code> directory with retrieval dates and source links:
          </p>
          <ul className="space-y-1.5 text-xs text-[var(--text-main)]">
            <li>• <strong>{FISHING_RODS.length} Rod Model PNGs</strong> from Official Fisch Wiki (CC BY-SA 4.0)</li>
            <li>• <strong>9 UI & Passive Showcase GIFs/PNGs</strong> (Astraeus, Polaris, Nate&apos;s Blade)</li>
            <li>• <strong>9 Relic Icon PNGs</strong> for the Enchant Database & Builder</li>
            <li>• <strong>{totalVideos} YouTube Showcase & Guide Videos</strong> verified live via YouTube oEmbed API (embedded via official YouTube iframe player — zero video redistribution)</li>
          </ul>
        </div>

        <div className="space-y-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[var(--navy)]">
              Primary Research References
            </h2>
          </div>
          <ul className="space-y-2 text-xs">
            {[
              ["Official Fisch Wiki — Fishing Rods", "https://fischipedia.org/wiki/Fishing_Rods"],
              ["Official Fisch Wiki — Enchanting & Keeperbound", "https://fischipedia.org/wiki/Enchanting"],
              ["Official Fisch Wiki — Fischfest 2 (Wish of the Sky)", "https://fischipedia.org/wiki/Fischfest_2#Wish_of_the_Sky"],
              ["Official Fisch Wiki — Mutations & Priority Rules", "https://fischipedia.org/wiki/Mutations"],
              ["Official Fisch Wiki — Version 2.08–2.13 Changelogs", "https://fischipedia.org/wiki/2.13"],
            ].map(([name, url]) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--teal)] hover:underline"
                >
                  <span>{name}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
