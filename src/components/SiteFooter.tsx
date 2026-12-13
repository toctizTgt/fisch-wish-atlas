import Link from "next/link";
import { Compass, ExternalLink } from "lucide-react";
import { T } from "./LanguageProvider";

const REPO_URL =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL ||
  "https://github.com/toctizTgt/fisch-wish-atlas";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--surface)] pb-20 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#102A35] text-[#E6CFA3]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-display text-sm font-extrabold tracking-[0.08em] uppercase text-[var(--navy)]">
                FISCH WISH ATLAS
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              <T
                en="An independent fishing rod encyclopedia, Wish Tier List, side-by-side comparison tool, and enchantment planner for Roblox Fisch — structured with explicit source citations and verification states."
                vi="Nền tảng bách khoa toàn thư Fishing Rod, bảng xếp hạng Wish Tier List, công cụ so sánh và dựng build Enchant cho Roblox Fisch — kèm nguồn trích dẫn và trạng thái kiểm chứng minh bạch."
              />
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              Fisch Wish Atlas is an independent fan-made project and is not affiliated with Roblox
              or the Fisch development team.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[var(--navy)]">
              <T en="Navigation" vi="Điều hướng" />
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/rods" className="hover:text-[var(--teal)]">
                  <T en="Rod Database" vi="Thư viện Rod" />
                </Link>
              </li>
              <li>
                <Link href="/tier-list" className="hover:text-[var(--teal)]">
                  Wish Tier List
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-[var(--teal)]">
                  <T en="Rod Comparison" vi="So sánh Rod" />
                </Link>
              </li>
              <li>
                <Link href="/enchants" className="hover:text-[var(--teal)]">
                  <T en="Enchant Guide & Builder" vi="Enchant & Bộ dựng Build" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[var(--navy)]">
              <T en="Data & Media Attribution" vi="Nguồn Dữ liệu & Media" />
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <a
                  href="https://fischipedia.org/wiki/Fishing_Rods"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--teal)]"
                >
                  Official Fisch Wiki (CC BY-SA 4.0)
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://fischipedia.org/wiki/Enchanting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--teal)]"
                >
                  <T en="Enchanting & Keeperbound Reference" vi="Tài liệu Enchanting & Keeperbound" />
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <span className="text-xs">
                  <T
                    en="Showcase videos embedded via official YouTube Player with full creator credits."
                    vi="Video Showcase nhúng qua trình phát chính thức của YouTube kèm tên tác giả."
                  />
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[var(--navy)]">
              <T en="Project" vi="Dự án" />
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--teal)]"
                >
                  GitHub Repository
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link href="/sources" className="hover:text-[var(--teal)]">
                  <T en="Sources & Data Disclaimer" vi="Nguồn & Miễn trừ Dữ liệu" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--text-secondary)] sm:flex-row">
          <span>
            <T
              en="Data cross-checked against Fischipedia v2.0–v2.13 (Last verified: 2026-12-13)."
              vi="Dữ liệu đối chiếu theo Fischipedia v2.0–v2.13 (Kiểm chứng lần cuối: 2026-12-13)."
            />
          </span>
          <span>
            <T
              en="Unverified interactions are explicitly tagged [Needs In-game Testing]."
              vi="Các tương tác chưa xác nhận đều gắn nhãn rõ [Needs In-game Testing]."
            />
          </span>
        </div>
      </div>
    </footer>
  );
}
