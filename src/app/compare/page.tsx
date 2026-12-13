import { Suspense } from "react";
import type { Metadata } from "next";
import { FISHING_RODS } from "@/data/rods";
import { CompareClient } from "@/features/compare/CompareClient";

export const metadata: Metadata = {
  title: "Rod Comparison",
  description:
    "Compare up to 4 Roblox Fisch fishing rods side-by-side across stats, passives, mutations, boss performance, enchant potential, and goal-based recommendations.",
};

export default function ComparePage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-[var(--border)] pb-4">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A62]">
          Head-to-Head Analysis · Up to 4 Rods
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          Rod Comparison Tool
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--text-secondary)]">
          Place up to four rods side-by-side to inspect verified stats, mutation EV, passive
          mechanics, enchant ceilings, and goal-specific recommendations.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-secondary)]">
            Loading comparison matrix...
          </div>
        }
      >
        <CompareClient rods={FISHING_RODS} />
      </Suspense>
    </div>
  );
}
