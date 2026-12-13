"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Info, MapPin, Sparkles, X } from "lucide-react";
import type { FishingRod, WishTier } from "@/types/rod";
import { TIER_DEFINITIONS, WISH_CRITERIA_META } from "@/lib/scoring";
import { ROLE_DISTINCTIONS } from "@/data/rods";
import { VerificationBadge } from "@/components/VerificationBadge";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { useLanguage } from "@/components/LanguageProvider";
import { assetUrl } from "@/lib/assets";
import {
  CRITERIA_I18N,
  ROLE_I18N,
  TIER_SUBTITLE_I18N,
  WISH_DECISION_I18N,
  WISH_STATUS_I18N,
} from "@/lib/i18n";

const TIERS: WishTier[] = ["S+", "S", "A", "B", "C", "D"];

export function WishTierListClient({ rods }: { rods: FishingRod[] }) {
  const [scope, setScope] = useState<"all" | "wish-only" | "lv0">("all");
  const [selectedSlug, setSelectedSlug] = useState<string>(rods[0]?.slug ?? "castbound");
  const { lang, t } = useLanguage();

  const visibleRods = useMemo(() => {
    return rods.filter((r) => {
      if (scope === "wish-only") return r.wishStatus === "Eligible — Wish of the Sky";
      if (scope === "lv0") return r.levelRequirement === 0;
      return true;
    });
  }, [rods, scope]);

  const selectedRod =
    visibleRods.find((r) => r.slug === selectedSlug) ?? visibleRods[0] ?? rods[0];

  return (
    <div className="space-y-8">
      {/* Role Distinction Banner */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ROLE_DISTINCTIONS.map((d) => {
          const r = rods.find((x) => x.slug === d.rodSlug);
          if (!r) return null;
          const viRole = ROLE_I18N[d.role];
          return (
            <button
              key={d.role}
              type="button"
              onClick={() => setSelectedSlug(r.slug)}
              className={`min-w-0 border p-3.5 text-left transition-colors ${
                selectedRod?.slug === r.slug
                  ? "border-[var(--teal)] bg-[var(--teal)]/8"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="text-[10px] font-bold tracking-wider uppercase text-[#B99A62]">
                {lang === "vi" && viRole ? viRole.roleVi : d.role}
              </div>
              <div className="font-display mt-1 text-base font-bold text-[var(--navy)]">
                {r.name}
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                {lang === "vi" && viRole ? viRole.reasonVi : d.reason}
              </p>
            </button>
          );
        })}
      </div>

      {/* Scope Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            {
              id: "all",
              label: t(`All Audited Rods (${rods.length})`, `Tất cả Rod (${rods.length})`),
            },
            {
              id: "wish-only",
              label: t(
                `Wish of the Sky Eligible (${rods.filter((r) => r.wishStatus === "Eligible — Wish of the Sky").length})`,
                `Hợp lệ Wish of the Sky (${rods.filter((r) => r.wishStatus === "Eligible — Wish of the Sky").length})`
              ),
            },
            {
              id: "lv0",
              label: t(
                `Lv 0 Accessible (${rods.filter((r) => r.levelRequirement === 0).length})`,
                `Dùng từ Lv 0 (${rods.filter((r) => r.levelRequirement === 0).length})`
              ),
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScope(tab.id as typeof scope)}
              className={`rounded-xs border px-3 py-1.5 text-xs font-semibold transition-colors ${
                scope === tab.id
                  ? "border-[#102A35] bg-[#102A35] text-[#F5F4EF] dark:border-[#287C78] dark:bg-[#287C78]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-main)] hover:border-[var(--teal)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[var(--text-secondary)]">
          {t(
            "Click any rod row to inspect Wish Requirements & Guide Video",
            "Nhấn vào từng dòng Rod để xem Điều kiện Wish & Video hướng dẫn"
          )}
        </span>
      </div>

      {/* Interactive Split: Tier Rows (Left) + Wish Detail Inspector (Right) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {TIERS.map((tier) => {
            const group = visibleRods.filter((r) => r.wishTier === tier);
            const meta = TIER_DEFINITIONS[tier];
            const tierSub = TIER_SUBTITLE_I18N[tier][lang];
            if (group.length === 0) return null;

            return (
              <section
                key={tier}
                className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`shrink-0 rounded-xs border px-2 py-0.5 text-xs font-extrabold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                    <span className="font-display truncate text-sm font-bold text-[var(--navy)]">
                      {tierSub}
                    </span>
                  </div>
                  <span className="tabular-nums shrink-0 text-xs text-[var(--text-secondary)]">
                    {group.length} {t(group.length === 1 ? "rod" : "rods", "cây")}
                  </span>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {group.map((rod) => {
                    const isSelected = selectedRod?.slug === rod.slug;
                    const decisionLabel =
                      WISH_DECISION_I18N[rod.verdict.wishDecision]?.[lang] ??
                      rod.verdict.wishDecision;
                    return (
                      <button
                        key={rod.slug}
                        type="button"
                        onClick={() => setSelectedSlug(rod.slug)}
                        className={`flex w-full min-w-0 items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? "bg-[#287C78]/10 ring-1 ring-inset ring-[var(--teal)]"
                            : "hover:bg-[var(--surface-subtle)]/60"
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xs border border-[var(--border)] bg-[var(--bg)] p-1">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={assetUrl(rod.image.localPath)}
                              alt={rod.name}
                              loading="lazy"
                              className="max-h-10 w-auto object-contain"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-display text-sm font-bold text-[var(--navy)]">
                                {rod.name}
                              </span>
                              <span className="rounded-xs bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                                Lv {rod.levelRequirement}
                              </span>
                              <span className="text-[11px] font-medium text-[var(--teal)]">
                                {decisionLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                              {rod.verdict.prioritySummary}
                            </p>
                          </div>
                        </div>

                        <div className="tabular-nums shrink-0 text-right">
                          <div className="text-sm font-extrabold text-[var(--navy)]">
                            {rod.ratings.weightedScore.toFixed(2)}
                          </div>
                          <div className="text-[10px] text-[var(--text-secondary)]">/ 10</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Wish Detail Inspector Panel */}
        {selectedRod && (
          <aside className="min-w-0 lg:col-span-5">
            <div className="sticky top-18 space-y-4 border border-[var(--border-strong)] bg-[var(--surface)] p-5">
              <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-xs border px-2 py-0.5 text-xs font-bold ${
                        TIER_DEFINITIONS[selectedRod.wishTier].badgeClass
                      }`}
                    >
                      Tier {selectedRod.wishTier}
                    </span>
                    <span className="tabular-nums text-xs font-bold text-[var(--navy)]">
                      {t("Score", "Điểm")} {selectedRod.ratings.weightedScore.toFixed(2)} / 10
                    </span>
                  </div>
                  <h2 className="font-display mt-1.5 text-xl font-extrabold text-[var(--navy)]">
                    {selectedRod.name}
                  </h2>
                  <p className="text-xs font-semibold text-[var(--teal)]">
                    {WISH_STATUS_I18N[selectedRod.wishStatus][lang]} ·{" "}
                    {WISH_DECISION_I18N[selectedRod.verdict.wishDecision]?.[lang] ??
                      selectedRod.verdict.wishDecision}
                  </p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(selectedRod.image.localPath)}
                  alt={selectedRod.name}
                  className="h-16 w-16 shrink-0 rounded-xs border border-[var(--border)] bg-[var(--bg)] object-contain p-1"
                />
              </div>

              {/* Wish & Acquisition Details */}
              <div className="space-y-2 border-b border-[var(--border)] pb-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[var(--navy)]">
                    <MapPin className="h-3.5 w-3.5 text-[#B99A62]" aria-hidden="true" />
                    {t("Wish & Acquisition Conditions", "Điều kiện Wish & Sở hữu")}
                  </span>
                  <VerificationBadge status={selectedRod.acquisition.verificationStatus} compact />
                </div>
                <dl className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <dt className="text-[var(--text-secondary)]">NPC</dt>
                    <dd className="font-semibold text-[var(--text-main)]">
                      {selectedRod.acquisition.npc}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--text-secondary)]">{t("Location", "Địa điểm")}</dt>
                    <dd className="font-semibold text-[var(--text-main)]">
                      {selectedRod.acquisition.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--text-secondary)]">{t("Cost", "Chi phí")}</dt>
                    <dd className="font-semibold text-[var(--text-main)]">
                      {selectedRod.acquisition.cost}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[var(--text-secondary)]">
                      {t("Weather / Time", "Thời tiết / Thời gian")}
                    </dt>
                    <dd className="font-semibold text-[var(--text-main)]">
                      {selectedRod.acquisition.weather} · {selectedRod.acquisition.timeOfDay}
                    </dd>
                  </div>
                </dl>
                <p className="rounded-xs bg-[var(--bg)] p-2.5 leading-relaxed text-[var(--text-main)]">
                  <strong>{t("Wish Rule:", "Quy tắc Wish:")}</strong>{" "}
                  {selectedRod.acquisition.wishRequirements}
                </p>
                {selectedRod.acquisition.materials.length > 0 && (
                  <div>
                    <div className="font-semibold text-[var(--text-secondary)]">
                      {t("Quest / Material Notes:", "Ghi chú Quest / Nguyên liệu:")}
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--text-secondary)]">
                      {selectedRod.acquisition.materials.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Advantages, Disadvantages & Player Fit */}
              <div className="space-y-3 border-b border-[var(--border)] pb-4 text-xs">
                <p className="text-[var(--text-main)]">
                  <strong>{t("Recommended Player Type:", "Phù hợp với người chơi:")}</strong>{" "}
                  {selectedRod.verdict.bestFor}
                </p>
                <div>
                  <div className="font-bold text-[var(--teal)]">
                    {t("Main Advantages", "Điểm mạnh chính")}
                  </div>
                  <ul className="mt-1 space-y-1 text-[var(--text-main)]">
                    {selectedRod.verdict.strengths.slice(0, 3).map((s) => (
                      <li key={s} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-red-800 dark:text-red-300">
                    {t("Main Disadvantages", "Điểm yếu chính")}
                  </div>
                  <ul className="mt-1 space-y-1 text-[var(--text-main)]">
                    {selectedRod.verdict.weaknesses.slice(0, 2).map((w) => (
                      <li key={w} className="flex items-start gap-1.5">
                        <X className="mt-0.5 h-3 w-3 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Embedded Guide Video */}
              {selectedRod.videos[0] && (
                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                    {t("Verified Guide / Showcase Video", "Video Showcase / Hướng dẫn Thực tế")}
                  </div>
                  <YouTubeEmbed video={selectedRod.videos[0]} />
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href={`/rods/${selectedRod.slug}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#102A35] px-3 py-2 text-xs font-semibold text-white hover:bg-[#173F49] dark:bg-[#287C78]"
                >
                  <span>{t("Full Rod Analysis", "Xem Phân tích Chi tiết")}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/enchants?rod=${selectedRod.slug}`}
                  className="inline-flex items-center gap-1 rounded-sm border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--teal)]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#B99A62]" aria-hidden="true" />
                  <span>Enchants</span>
                </Link>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* Transparent 7-Criteria Scoring Rubric */}
      <section className="border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-2">
          <Info className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-[var(--navy)]">
            {t(
              "Scoring Methodology — 7-Criteria Weighted Formula",
              "Phương pháp Chấm điểm — Công thức 7 Tiêu chí Có trọng số"
            )}
          </h2>
        </div>
        <p className="mt-2 text-xs text-[var(--text-secondary)]">
          {t(
            "Rods are never ranked by Luck alone. Every Atlas score is computed deterministically from the seven weighted pillars below:",
            "Bảng xếp hạng không bao giờ chỉ dựa vào Luck. Điểm số được tính minh bạch từ 7 tiêu chí bên dưới:"
          )}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WISH_CRITERIA_META.map((c) => {
            const viC = CRITERIA_I18N[c.key];
            return (
              <div key={c.key} className="border border-[var(--border)] bg-[var(--bg)] p-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-[var(--navy)]">
                    {lang === "vi" && viC ? viC.labelVi : c.label}
                  </span>
                  <span className="tabular-nums text-xs font-extrabold text-[#B99A62]">
                    {c.weightPercent}%
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {lang === "vi" && viC ? viC.descVi : c.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
