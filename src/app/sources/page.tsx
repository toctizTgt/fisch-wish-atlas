import Link from "next/link";
import type { Metadata } from "next";
import { AlertTriangle, BookOpen, ExternalLink, FolderArchive } from "lucide-react";
import { FISHING_RODS } from "@/data/rods";
import { VerificationBadge } from "@/components/VerificationBadge";
import { T } from "@/components/LanguageProvider";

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
          <T en="Provenance & Research Standards" vi="Nguồn dữ liệu & Tiêu chuẩn Kiểm chứng" />
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          <T
            en="Sources, Media Archive & Data Disclaimer"
            vi="Nguồn dữ liệu, Kho Media & Miễn trừ Trách nhiệm"
          />
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--text-secondary)]">
          <T
            en="Fisch Wish Atlas is an independent fan-made project and is not affiliated with Roblox or the Fisch development team. Community wikis are cited transparently and never mislabeled as official developer statements."
            vi="Fisch Wish Atlas là dự án độc lập do cộng đồng thực hiện, không liên kết với Roblox hay đội ngũ phát triển Fisch. Wiki cộng đồng được trích dẫn minh bạch và không tự ý gán mác nguồn chính thức của nhà phát triển."
          />
        </p>
      </header>

      {/* Audited Discrepancies */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-[#B99A62]" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-[var(--navy)]">
            <T
              en="Resolved & Flagged Data Discrepancies (PDF vs Live Fischipedia)"
              vi="Các Sai lệch Đã Đối chiếu & Gắn cờ (PDF vs Fischipedia)"
            />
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
                  <strong><T en="Prior claim:" vi="Dữ liệu cũ:" /></strong> {d.previousClaim}
                </p>
                <p className="mt-1 text-[var(--text-main)]">
                  <strong><T en="Verified finding:" vi="Kết quả đối chiếu:" /></strong> {d.verifiedFinding}
                </p>
                <p className="mt-1 text-[var(--text-secondary)]">
                  <strong><T en="Impact:" vi="Tác động:" /></strong> {d.impact}
                </p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Media Archive Summary */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2">
            <FolderArchive className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[var(--navy)]">
              <T en="Media & Visual Archive (media-archive/)" vi="Kho Lưu trữ Hình ảnh & Video (media-archive/)" />
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            <T
              en="All verified visual assets and video references are cataloged in the repository's dedicated media-archive/ directory with retrieval dates and source links:"
              vi="Toàn bộ hình ảnh đã kiểm chứng và danh mục video được lưu trong thư mục media-archive/ kèm ngày thu thập và liên kết nguồn:"
            />
          </p>
          <ul className="space-y-1.5 text-xs text-[var(--text-main)]">
            <li>• <strong>{FISHING_RODS.length} Rod Model PNGs</strong> — Official Fisch Wiki (CC BY-SA 4.0)</li>
            <li>• <strong>9 UI & Passive Showcase GIFs/PNGs</strong> (Astraeus, Polaris, Nate&apos;s Blade)</li>
            <li>• <strong>9 Relic Icon PNGs</strong> — Enchant Database & Builder</li>
            <li>• <strong>{totalVideos} Video Showcase & Guide YouTube</strong> — oEmbed API</li>
          </ul>
        </div>

        <div className="space-y-3 border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[var(--navy)]">
              <T en="Primary Research References" vi="Nguồn Tham khảo Chính" />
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
