"use client";
import { assetUrl } from "@/lib/assets";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import type { FishingRod } from "@/types/rod";
import { useLanguage } from "@/components/LanguageProvider";

export function HomeSearchBar({ rods }: { rods: FishingRod[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { t } = useLanguage();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return rods
      .filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.tagline.toLowerCase().includes(q) ||
          r.mutations.some((m) => m.name.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query, rods]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/rods?q=${encodeURIComponent(q)}` : "/rods");
  };

  return (
    <div className="relative w-full max-w-xl">
      <form onSubmit={handleSubmit} className="flex">
        <label htmlFor="home-rod-search" className="sr-only">
          Search fishing rods by name or mutation
        </label>
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <input
            id="home-rod-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 160)}
            placeholder={t(
              "Search rods, mutations, or passives (e.g. Castbound, Black Fairy, Purgatorial)...",
              "Tìm cần câu, đột biến, hoặc passive (VD: Castbound, Black Fairy, Purgatorial)..."
            )}
            className="h-10 w-full rounded-l-sm border border-[var(--border-strong)] bg-[var(--surface)] pr-3 pl-9 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)] focus:border-[var(--teal)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-10 items-center gap-1.5 rounded-r-sm bg-[#102A35] px-4 text-sm font-semibold text-[#F5F4EF] transition-colors hover:bg-[#173F49] dark:bg-[#287C78] dark:hover:bg-[#31908b]"
        >
          <span>{t("Search", "Tìm kiếm")}</span>
        </button>
      </form>

      {open && matches.length > 0 && (
        <div className="absolute right-0 left-0 z-30 mt-1 divide-y divide-[var(--border)] rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
          {matches.map((rod) => (
            <Link
              key={rod.slug}
              href={`/rods/${rod.slug}`}
              className="flex items-center justify-between gap-3 px-3 py-2 text-sm hover:bg-[var(--surface-subtle)]"
            >
              <div className="flex min-w-0 items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(rod.image.localPath)}
                  alt={rod.name}
                  className="h-8 w-8 shrink-0 rounded-xs bg-[#102A35]/6 object-contain p-0.5"
                />
                <div className="min-w-0">
                  <div className="truncate font-semibold text-[var(--text-main)]">{rod.name}</div>
                  <div className="truncate text-xs text-[var(--text-secondary)]">
                    Tier {rod.wishTier} · Lv {rod.levelRequirement} · {rod.wishStatus}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
