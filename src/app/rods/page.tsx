import { Suspense } from "react";
import type { Metadata } from "next";
import { FISHING_RODS } from "@/data/rods";
import { RodDatabaseClient } from "@/features/rods/RodDatabaseClient";
import { T } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Rod Database",
  description:
    "Searchable, filterable Roblox Fisch fishing rod database with verified stats, passives, mutations, Wish status, and showcase videos.",
};

export default function RodsPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-[var(--border)] pb-4">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A62]">
          <T
            en={`Field Archive · ${FISHING_RODS.length} Verified Specimens`}
            vi={`Kho Dữ liệu · ${FISHING_RODS.length} Rod đã kiểm chứng`}
          />
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          <T en="Fishing Rod Database" vi="Thư viện Fishing Rod" />
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--text-secondary)]">
          <T
            en="Filter across all audited Endgame, Lv 0 Versatile, Wish of the Sky, and Progression rods. Switch between Grid and List views, apply multi-stat thresholds, or open any specimen for full passive analysis, enchant recommendations, and showcase videos."
            vi="Lọc toàn bộ các Rod Endgame, Lv 0 Đa dụng, Wish of the Sky và Tiến trình đã kiểm chứng. Chuyển đổi Grid/List View, lọc theo ngưỡng chỉ số, hoặc mở từng Rod để xem Passive, Enchant và Video Showcase."
          />
        </p>
      </header>

      <Suspense
        fallback={
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-secondary)]">
            <T en="Loading rod database..." vi="Đang tải thư viện Rod..." />
          </div>
        }
      >
        <RodDatabaseClient rods={FISHING_RODS} />
      </Suspense>
    </div>
  );
}
