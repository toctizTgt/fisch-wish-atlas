"use client";
import { assetUrl } from "@/lib/assets";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  GitCompare,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { FishingRod, RodFilterTag, WishAvailabilityStatus } from "@/types/rod";
import { TIER_DEFINITIONS } from "@/lib/scoring";
import { VerificationBadge } from "@/components/VerificationBadge";

type SortKey =
  | "highest-rating"
  | "best-overall"
  | "highest-luck"
  | "highest-ps"
  | "best-money"
  | "recently-updated"
  | "alphabetical";

const PRIMARY_FILTERS: { id: "all" | RodFilterTag; label: string }[] = [
  { id: "all", label: "All Rods" },
  { id: "best-to-wish", label: "Best to Wish" },
  { id: "endgame", label: "Endgame" },
  { id: "beginner", label: "Beginner" },
  { id: "limited", label: "Limited" },
  { id: "event", label: "Event" },
  { id: "quest", label: "Quest" },
  { id: "high-money", label: "High Money Making" },
  { id: "high-luck", label: "High Luck" },
  { id: "best-passive", label: "Best Passive" },
  { id: "best-overall", label: "Best Overall" },
];

function numStat(v: number | "inf" | "-inf" | null): number {
  if (v === "inf") return 999999;
  if (v === "-inf") return -999999;
  return v ?? 0;
}

export function RodDatabaseClient({ rods }: { rods: FishingRod[] }) {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const initialTag = (searchParams.get("tag") as "all" | RodFilterTag) || "all";
  const initialSort = (searchParams.get("sort") as SortKey) || "highest-rating";

  const [query, setQuery] = useState(initialQ);
  const [activeTag, setActiveTag] = useState<"all" | RodFilterTag>(initialTag);
  const [sortBy, setSortBy] = useState<SortKey>(initialSort);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Additional stat filters
  const [levelFilter, setLevelFilter] = useState<"all" | "0" | "mid" | "1000">("all");
  const [wishFilter, setWishFilter] = useState<"all" | WishAvailabilityStatus>("all");
  const [minLuck, setMinLuck] = useState<number>(0);
  const [minControl, setMinControl] = useState<string>("");
  const [minResilience, setMinResilience] = useState<string>("");
  const [minLure, setMinLure] = useState<number>(0);
  const [onlyInfKg, setOnlyInfKg] = useState(false);
  const [minPS, setMinPS] = useState<number>(0);
  const [minEV, setMinEV] = useState<number>(0);

  const hasActiveAdvanced =
    levelFilter !== "all" ||
    wishFilter !== "all" ||
    minLuck > 0 ||
    minControl !== "" ||
    minResilience !== "" ||
    minLure > 0 ||
    onlyInfKg ||
    minPS > 0 ||
    minEV > 0;

  const resetAll = () => {
    setQuery("");
    setActiveTag("all");
    setLevelFilter("all");
    setWishFilter("all");
    setMinLuck(0);
    setMinControl("");
    setMinResilience("");
    setMinLure(0);
    setOnlyInfKg(false);
    setMinPS(0);
    setMinEV(0);
  };

  const filteredRods = useMemo(() => {
    const q = query.trim().toLowerCase();
    const minCtrlNum = minControl !== "" ? parseFloat(minControl) : null;
    const minResNum = minResilience !== "" ? parseFloat(minResilience) : null;

    return rods
      .filter((rod) => {
        if (q) {
          const hit =
            rod.name.toLowerCase().includes(q) ||
            rod.tagline.toLowerCase().includes(q) ||
            rod.passive.summary.toLowerCase().includes(q) ||
            rod.mutations.some((m) => m.name.toLowerCase().includes(q));
          if (!hit) return false;
        }
        if (activeTag !== "all" && !rod.tags.includes(activeTag)) return false;

        if (levelFilter === "0" && rod.levelRequirement !== 0) return false;
        if (levelFilter === "mid" && (rod.levelRequirement === 0 || rod.levelRequirement >= 1000)) return false;
        if (levelFilter === "1000" && rod.levelRequirement < 1000) return false;

        if (wishFilter !== "all" && rod.wishStatus !== wishFilter) return false;
        if (minLuck > 0 && rod.stats.luck < minLuck) return false;
        if (minCtrlNum !== null && !Number.isNaN(minCtrlNum) && rod.stats.control < minCtrlNum) return false;
        if (minResNum !== null && !Number.isNaN(minResNum) && numStat(rod.stats.resilience) < minResNum) return false;
        if (minLure > 0 && numStat(rod.stats.lureSpeed) < minLure) return false;
        if (onlyInfKg && rod.stats.maxKg !== "inf") return false;
        if (minPS > 0 && (rod.stats.progressSpeed ?? 0) < minPS) return false;
        if (minEV > 0 && (rod.baseMutationEV ?? 0) < minEV) return false;

        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "highest-rating":
            return b.ratings.weightedScore - a.ratings.weightedScore;
          case "best-overall":
            return b.performance.overall - a.performance.overall;
          case "highest-luck":
            return b.stats.luck - a.stats.luck;
          case "highest-ps":
            return (b.stats.progressSpeed ?? 0) - (a.stats.progressSpeed ?? 0);
          case "best-money":
            return b.performance.moneyMaking - a.performance.moneyMaking;
          case "recently-updated":
            return b.lastVerified.localeCompare(a.lastVerified) || b.ratings.weightedScore - a.ratings.weightedScore;
          case "alphabetical":
            return a.name.localeCompare(b.name);
        }
      });
  }, [
    rods,
    query,
    activeTag,
    levelFilter,
    wishFilter,
    minLuck,
    minControl,
    minResilience,
    minLure,
    onlyInfKg,
    minPS,
    minEV,
    sortBy,
  ]);

  return (
    <div className="space-y-6">
      {/* Top Controls Bar */}
      <div className="space-y-3 border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rod name, mutation, or passive mechanic..."
              className="h-9 w-full rounded-sm border border-[var(--border-strong)] bg-[var(--bg)] pr-3 pl-9 text-sm text-[var(--text-main)] focus:border-[var(--teal)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="rod-sort" className="sr-only">
              Sort rods
            </label>
            <select
              id="rod-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-9 rounded-sm border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 text-xs font-medium text-[var(--text-main)] focus:border-[var(--teal)] focus:outline-none"
            >
              <option value="highest-rating">Sort: Highest Rating</option>
              <option value="best-overall">Sort: Best Overall</option>
              <option value="highest-luck">Sort: Highest Luck</option>
              <option value="highest-ps">Sort: Highest Progress Speed</option>
              <option value="best-money">Sort: Best Money Making</option>
              <option value="recently-updated">Sort: Recently Updated</option>
              <option value="alphabetical">Sort: Alphabetical</option>
            </select>

            <button
              type="button"
              onClick={() => setShowAdvanced((s) => !s)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-sm border px-3 text-xs font-semibold transition-colors ${
                showAdvanced || hasActiveAdvanced
                  ? "border-[var(--teal)] bg-[var(--teal)]/10 text-[var(--teal)]"
                  : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text-main)]"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Stat Filters</span>
              {hasActiveAdvanced && <span className="h-1.5 w-1.5 rounded-full bg-[#B99A62]" />}
            </button>

            <div className="inline-flex rounded-sm border border-[var(--border-strong)] bg-[var(--bg)]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                className={`p-2 ${
                  viewMode === "grid"
                    ? "bg-[#102A35] text-white dark:bg-[#287C78]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                className={`p-2 ${
                  viewMode === "list"
                    ? "bg-[#102A35] text-white dark:bg-[#287C78]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 11 Primary Filter Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {PRIMARY_FILTERS.map((f) => {
            const active = activeTag === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveTag(f.id)}
                className={`rounded-xs border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#102A35] bg-[#102A35] text-[#F5F4EF] dark:border-[#287C78] dark:bg-[#287C78]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-main)] hover:border-[var(--teal)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Collapsible Additional Stat Filters */}
        {showAdvanced && (
          <div className="grid gap-3 border-t border-[var(--border)] pt-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Level Requirement
              </label>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as typeof levelFilter)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs"
              >
                <option value="all">Any Level</option>
                <option value="0">Level 0 (Beginner / Versatile)</option>
                <option value="mid">Level 1–999</option>
                <option value="1000">Level 1000 (Endgame)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Wish Availability
              </label>
              <select
                value={wishFilter}
                onChange={(e) => setWishFilter(e.target.value as typeof wishFilter)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs"
              >
                <option value="all">All Statuses</option>
                <option value="Eligible — Wish of the Sky">Eligible — Wish of the Sky</option>
                <option value="Permanent Quest">Permanent Quest</option>
                <option value="Unobtainable — Seasonal Event">Seasonal Event</option>
                <option value="Level Milestone">Level Milestone</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Min Luck ({minLuck}%)
              </label>
              <input
                type="number"
                min={0}
                max={400}
                step={25}
                value={minLuck}
                onChange={(e) => setMinLuck(Number(e.target.value) || 0)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Min Control (e.g. 0.1)
              </label>
              <input
                type="number"
                step={0.05}
                placeholder="Any"
                value={minControl}
                onChange={(e) => setMinControl(e.target.value)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Min Resilience (%)
              </label>
              <input
                type="number"
                step={10}
                placeholder="Any"
                value={minResilience}
                onChange={(e) => setMinResilience(e.target.value)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Min Lure Speed (%)
              </label>
              <input
                type="number"
                min={0}
                step={20}
                value={minLure}
                onChange={(e) => setMinLure(Number(e.target.value) || 0)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Min Progress Speed (%)
              </label>
              <input
                type="number"
                min={0}
                step={10}
                value={minPS}
                onChange={(e) => setMinPS(Number(e.target.value) || 0)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs tabular-nums"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[var(--text-secondary)]">
                Min Base Mutation EV (x)
              </label>
              <input
                type="number"
                min={0}
                step={1}
                value={minEV}
                onChange={(e) => setMinEV(Number(e.target.value) || 0)}
                className="mt-1 h-8 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2 text-xs tabular-nums"
              />
            </div>

            <div className="flex items-end">
              <label className="inline-flex h-8 cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-main)]">
                <input
                  type="checkbox"
                  checked={onlyInfKg}
                  onChange={(e) => setOnlyInfKg(e.target.checked)}
                  className="accent-[var(--teal)]"
                />
                <span>Infinite Max Kg only</span>
              </label>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex h-8 items-center gap-1 rounded-xs border border-[var(--border-strong)] px-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
        <span className="tabular-nums">
          Showing <strong className="text-[var(--navy)]">{filteredRods.length}</strong> of{" "}
          {rods.length} verified rods
        </span>
        {(query || activeTag !== "all" || hasActiveAdvanced) && (
          <button
            type="button"
            onClick={resetAll}
            className="font-semibold text-[var(--teal)] hover:underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredRods.length === 0 ? (
        <div className="border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="font-display text-base font-bold text-[var(--navy)]">
            No fishing rods match your current filter criteria.
          </p>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Try relaxing minimum Luck, Control, or Mutation EV thresholds.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 rounded-sm bg-[#102A35] px-4 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRods.map((rod) => {
            const tierMeta = TIER_DEFINITIONS[rod.wishTier];
            return (
              <article
                key={rod.slug}
                className={`flex flex-col justify-between border border-[var(--border)] border-l-3 ${tierMeta.borderClass} bg-[var(--surface)] p-4`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-xs border px-1.5 py-0.5 text-[11px] font-bold ${tierMeta.badgeClass}`}
                        >
                          {rod.wishTier}
                        </span>
                        <span className="tabular-nums rounded-xs bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          Lv {rod.levelRequirement}
                        </span>
                        {rod.passive.discrepancyNotes.length > 0 && (
                          <VerificationBadge status={rod.passive.discrepancyNotes[0].status} compact />
                        )}
                      </div>
                      <h2 className="font-display mt-1.5 text-lg font-bold text-[var(--navy)]">
                        <Link href={`/rods/${rod.slug}`} className="hover:text-[var(--teal)]">
                          {rod.name}
                        </Link>
                      </h2>
                      <p className="text-xs font-medium text-[var(--teal)]">{rod.wishStatus}</p>
                    </div>
                    <Link
                      href={`/rods/${rod.slug}`}
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xs border border-[var(--border)] bg-[var(--bg)] p-1.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={assetUrl(rod.image.localPath)}
                        alt={rod.name}
                        loading="lazy"
                        className="max-h-13 w-auto object-contain"
                      />
                    </Link>
                  </div>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {rod.shortDescription}
                  </p>

                  {/* Compact Stat Strip */}
                  <dl className="tabular-nums mt-3 grid grid-cols-4 gap-1.5 border-y border-[var(--border)] py-2 text-center">
                    <div>
                      <dt className="text-[10px] uppercase text-[var(--text-secondary)]">Lure</dt>
                      <dd className="text-xs font-bold text-[var(--navy)]">
                        {rod.stats.lureSpeed === "inf" ? "Inf" : `${rod.stats.lureSpeed}%`}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase text-[var(--text-secondary)]">Luck</dt>
                      <dd className="text-xs font-bold text-[var(--navy)]">{rod.stats.luck}%</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase text-[var(--text-secondary)]">Ctrl</dt>
                      <dd className="text-xs font-bold text-[var(--navy)]">{rod.stats.control}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase text-[var(--text-secondary)]">Res</dt>
                      <dd className="text-xs font-bold text-[var(--navy)]">
                        {rod.stats.resilience === "-inf" ? "-Inf" : `${rod.stats.resilience}%`}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="tabular-nums text-xs">
                    <span className="font-bold text-[var(--navy)]">
                      {rod.ratings.weightedScore.toFixed(2)}
                    </span>
                    <span className="text-[var(--text-secondary)]">/10</span>
                    <span className="ml-2 text-[11px] text-[var(--text-secondary)]">
                      {rod.verdict.wishDecision}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/compare?rods=${rod.slug}`}
                      title={`Compare ${rod.name}`}
                      className="rounded-xs border border-[var(--border)] p-1 text-[var(--text-secondary)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                    >
                      <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/rods/${rod.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--teal)] hover:underline"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Editorial Data Table List View */
        <div className="overflow-x-auto border border-[var(--border)] bg-[var(--surface)]">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] font-bold tracking-wider uppercase text-[var(--text-secondary)]">
                <th className="px-3 py-2.5">Rod</th>
                <th className="px-3 py-2.5">Tier / Score</th>
                <th className="px-3 py-2.5">Lv</th>
                <th className="px-3 py-2.5">Lure</th>
                <th className="px-3 py-2.5">Luck</th>
                <th className="px-3 py-2.5">Control</th>
                <th className="px-3 py-2.5">Res</th>
                <th className="px-3 py-2.5">Durability</th>
                <th className="px-3 py-2.5">Innate PS / Forced</th>
                <th className="px-3 py-2.5">Base EV</th>
                <th className="px-3 py-2.5">Wish Status</th>
              </tr>
            </thead>
            <tbody className="tabular-nums divide-y divide-[var(--border)] text-xs">
              {filteredRods.map((rod) => {
                const tierMeta = TIER_DEFINITIONS[rod.wishTier];
                return (
                  <tr
                    key={rod.slug}
                    className="transition-colors hover:bg-[var(--surface-subtle)]/50"
                  >
                    <td className="px-3 py-2.5">
                      <Link
                        href={`/rods/${rod.slug}`}
                        className="flex items-center gap-2.5 font-semibold text-[var(--navy)] hover:text-[var(--teal)]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={assetUrl(rod.image.localPath)}
                          alt={rod.name}
                          loading="lazy"
                          className="h-8 w-8 shrink-0 object-contain"
                        />
                        <span>{rod.name}</span>
                      </Link>
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`mr-1.5 inline-block rounded-xs border px-1.5 py-0.5 text-[10px] font-bold ${tierMeta.badgeClass}`}
                      >
                        {rod.wishTier}
                      </span>
                      <span className="font-bold">{rod.ratings.weightedScore.toFixed(2)}</span>
                    </td>
                    <td className="px-3 py-2.5">{rod.levelRequirement}</td>
                    <td className="px-3 py-2.5">
                      {rod.stats.lureSpeed === "inf" ? "Inf" : `${rod.stats.lureSpeed}%`}
                    </td>
                    <td className="px-3 py-2.5 font-medium">{rod.stats.luck}%</td>
                    <td className="px-3 py-2.5">{rod.stats.control}</td>
                    <td className="px-3 py-2.5">
                      {rod.stats.resilience === "-inf" ? "-Inf" : `${rod.stats.resilience}%`}
                    </td>
                    <td className="px-3 py-2.5">
                      {rod.stats.durability !== null ? rod.stats.durability : "Unknown*"}
                    </td>
                    <td className="px-3 py-2.5">
                      {rod.stats.progressSpeed !== null ? `+${rod.stats.progressSpeed}%` : "0%"}
                      {rod.stats.forcedProgressSpeed ? ` / +${rod.stats.forcedProgressSpeed}% F` : ""}
                    </td>
                    <td className="px-3 py-2.5">
                      {rod.baseMutationEV !== null ? `${rod.baseMutationEV.toFixed(2)}x` : "—"}
                    </td>
                    <td className="px-3 py-2.5 text-[var(--text-secondary)]">{rod.wishStatus}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
