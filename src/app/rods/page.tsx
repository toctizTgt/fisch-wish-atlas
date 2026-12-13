import { Suspense } from "react";
import type { Metadata } from "next";
import { FISHING_RODS } from "@/data/rods";
import { RodDatabaseClient } from "@/features/rods/RodDatabaseClient";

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
          Field Archive · {FISHING_RODS.length} Verified Specimens
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          Fishing Rod Database
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--text-secondary)]">
          Filter across all audited Endgame, Lv 0 Versatile, Wish of the Sky, and Progression rods.
          Switch between Grid and List views, apply multi-stat thresholds, or open any specimen for
          full passive analysis, enchant recommendations, and showcase videos.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-secondary)]">
            Loading rod database...
          </div>
        }
      >
        <RodDatabaseClient rods={FISHING_RODS} />
      </Suspense>
    </div>
  );
}
