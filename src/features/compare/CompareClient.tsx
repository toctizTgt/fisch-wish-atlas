"use client";
import { assetUrl } from "@/lib/assets";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Plus, Target, Trash2 } from "lucide-react";
import type { FishingRod } from "@/types/rod";
import { TIER_DEFINITIONS } from "@/lib/scoring";
import { useLanguage } from "@/components/LanguageProvider";
import { WISH_DECISION_I18N, WISH_STATUS_I18N } from "@/lib/i18n";

type PlayerGoal =
  | "wish-limited"
  | "money"
  | "boss"
  | "comfort"
  | "shiny"
  | "beginner"
  | "all-biome";

const GOALS: { id: PlayerGoal; en: string; vi: string }[] = [
  { id: "wish-limited", en: "Best Limited Wish Pick", vi: "Rod Limited Đáng Wish Nhất" },
  { id: "money", en: "Max Money Making (C$/hr)", vi: "Kiếm Tiền Tối Đa (C$/giờ)" },
  { id: "boss", en: "Scylla / Boss Fishing", vi: "Săn Scylla / Boss" },
  { id: "comfort", en: "Easy / Casual / Mobile Comfort", vi: "Kéo Nhàn / Dễ Chơi / Mobile" },
  { id: "shiny", en: "Shiny & Sparkling Quests", vi: "Săn Shiny & Sparkling" },
  { id: "beginner", en: "Beginner / Lv 0 Progression", vi: "Tân thủ / Cày từ Lv 0" },
  { id: "all-biome", en: "All-Biome Lava / Brine Access", vi: "Câu Mọi Hồ Lava / Brine" },
];

function num(v: number | "inf" | "-inf" | null): number {
  if (v === "inf") return 1e9;
  if (v === "-inf") return -1e9;
  return v ?? -1;
}

function chooseForGoal(rods: FishingRod[], goal: PlayerGoal): { winner: FishingRod; rationale: string } {
  if (rods.length === 1) {
    return {
      winner: rods[0],
      rationale: "Add at least one more rod above to evaluate head-to-head trade-offs.",
    };
  }

  switch (goal) {
    case "wish-limited": {
      const eligible = rods.filter((r) => r.wishStatus === "Eligible — Wish of the Sky");
      if (eligible.length === 0) {
        const best = [...rods].sort((a, b) => b.ratings.weightedScore - a.ratings.weightedScore)[0];
        return {
          winner: best,
          rationale:
            "None of the currently selected rods are in the Wish of the Sky limited pool — obtain them via quests/events instead. Among your selection, " +
            `${best.name} holds the highest overall value (${best.ratings.weightedScore.toFixed(2)}/10).`,
        };
      }
      const winner = [...eligible].sort((a, b) => b.ratings.weightedScore - a.ratings.weightedScore)[0];
      return {
        winner,
        rationale: `${winner.name} is the strongest Wish-of-the-Sky eligible target in your comparison (Score ${winner.ratings.weightedScore.toFixed(2)}/10, Tier ${winner.wishTier}). Non-limited quest rods should be farmed directly rather than wished.`,
      };
    }
    case "money": {
      const winner = [...rods].sort(
        (a, b) =>
          b.performance.moneyMaking - a.performance.moneyMaking ||
          (b.baseMutationEV ?? 0) - (a.baseMutationEV ?? 0)
      )[0];
      return {
        winner,
        rationale: `${winner.name} leads Money Making (${winner.performance.moneyMaking.toFixed(1)}/10) with ${
          winner.baseMutationEV !== null ? `${winner.baseMutationEV.toFixed(2)}x Base EV` : "high passive multipliers"
        }${winner.stats.fishWeightBonus ? ` and +${winner.stats.fishWeightBonus}% innate Fish Weight` : ""}.`,
      };
    }
    case "boss": {
      const winner = [...rods].sort(
        (a, b) =>
          b.performance.bossFishing - a.performance.bossFishing ||
          (b.stats.forcedProgressSpeed ?? 0) - (a.stats.forcedProgressSpeed ?? 0)
      )[0];
      return {
        winner,
        rationale: `${winner.name} leads Boss Fishing (${winner.performance.bossFishing.toFixed(1)}/10) with ${
          winner.stats.forcedProgressSpeed ? `+${winner.stats.forcedProgressSpeed}% innate Forced PS` : "strong slash/control boss tools"
        } for Progress-Locked encounters like Scylla (-95%).`,
      };
    }
    case "comfort": {
      const winner = [...rods].sort(
        (a, b) =>
          b.performance.beginnerFriendliness +
          b.performance.afkPotential -
          (a.performance.beginnerFriendliness + a.performance.afkPotential)
      )[0];
      return {
        winner,
        rationale: `${winner.name} delivers the smoothest casual/mobile feel (Control ${winner.stats.control}, Comfort ${winner.performance.beginnerFriendliness.toFixed(1)}/10, AFK ${winner.performance.afkPotential.toFixed(1)}/10) without punishing miss states.`,
      };
    }
    case "shiny": {
      const winner = [...rods].sort((a, b) => b.performance.shinySparkling - a.performance.shinySparkling)[0];
      return {
        winner,
        rationale: `${winner.name} wins Shiny & Sparkling hunting (${winner.performance.shinySparkling.toFixed(1)}/10) thanks to its innate Shiny/Sparkling mechanics.`,
      };
    }
    case "beginner": {
      const winner = [...rods].sort((a, b) => {
        const aLv = a.levelRequirement === 0 ? 2 : 0;
        const bLv = b.levelRequirement === 0 ? 2 : 0;
        return bLv + b.performance.beginnerFriendliness - (aLv + a.performance.beginnerFriendliness);
      })[0];
      return {
        winner,
        rationale: `${winner.name} (Level ${winner.levelRequirement}, Friendliness ${winner.performance.beginnerFriendliness.toFixed(1)}/10) offers the cleanest progression path and lowest Relic barrier among your picks.`,
      };
    }
    case "all-biome": {
      const winner = [...rods].sort((a, b) => (b.stats.durability ?? -1) - (a.stats.durability ?? -1) || b.ratings.weightedScore - a.ratings.weightedScore)[0];
      return {
        winner,
        rationale: `${winner.name} provides ${
          winner.stats.durability !== null ? `${winner.stats.durability} innate Durability` : "the best available durability profile"
        } for fishing Lava, Noxious, and Brine pools without sacrificing your Secondary slot to Invincible.`,
      };
    }
  }
}

export function CompareClient({ rods }: { rods: FishingRod[] }) {
  const searchParams = useSearchParams();
  const initialSlugs = useMemo(() => {
    const param = searchParams.get("rods");
    if (param) {
      const parsed = param
        .split(",")
        .map((s) => s.trim())
        .filter((s) => rods.some((r) => r.slug === s))
        .slice(0, 4);
      if (parsed.length > 0) {
        if (parsed.length === 1) {
          const fallback = rods.find((r) => r.slug !== parsed[0])?.slug;
          return fallback ? [parsed[0], fallback] : parsed;
        }
        return parsed;
      }
    }
    return ["black-fairy", "castbound", "noiseform", "astraeus-serenade"];
  }, [searchParams, rods]);

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(initialSlugs);
  const [goal, setGoal] = useState<PlayerGoal>("wish-limited");
  const { lang, t } = useLanguage();

  const comparedRods = useMemo(
    () =>
      selectedSlugs
        .map((slug) => rods.find((r) => r.slug === slug))
        .filter((r): r is FishingRod => Boolean(r)),
    [selectedSlugs, rods]
  );

  const addSlot = () => {
    if (selectedSlugs.length >= 4) return;
    const next = rods.find((r) => !selectedSlugs.includes(r.slug));
    if (next) setSelectedSlugs([...selectedSlugs, next.slug]);
  };

  const removeSlot = (slug: string) => {
    if (selectedSlugs.length <= 2) return;
    setSelectedSlugs(selectedSlugs.filter((s) => s !== slug));
  };

  const updateSlot = (idx: number, newSlug: string) => {
    setSelectedSlugs((prev) => {
      const copy = [...prev];
      copy[idx] = newSlug;
      return copy;
    });
  };

  const maxOf = (getter: (r: FishingRod) => number) => {
    const vals = comparedRods.map(getter);
    return Math.max(...vals);
  };

  const maxScore = maxOf((r) => r.ratings.weightedScore);
  const maxLure = maxOf((r) => num(r.stats.lureSpeed));
  const maxLuck = maxOf((r) => r.stats.luck);
  const maxCtrl = maxOf((r) => r.stats.control);
  const maxRes = maxOf((r) => num(r.stats.resilience));
  const maxDur = maxOf((r) => r.stats.durability ?? -1);
  const maxPS = maxOf((r) => r.stats.progressSpeed ?? 0);
  const maxForced = maxOf((r) => r.stats.forcedProgressSpeed ?? 0);
  const maxEV = maxOf((r) => r.baseMutationEV ?? 0);
  const maxMoney = maxOf((r) => r.performance.moneyMaking);
  const maxBoss = maxOf((r) => r.performance.bossFishing);

  const recommendation = chooseForGoal(comparedRods, goal);

  const hi = (cond: boolean) =>
    cond
      ? "bg-[#287C78]/12 font-bold text-[#102A35] dark:bg-[#287C78]/25 dark:text-[#A5EBE6]"
      : "text-[var(--text-main)]";

  return (
    <div className="space-y-8">
      {/* Rod Selectors */}
      <div className="border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
            {t("Selected Rods", "Các Rod đang chọn")} ({comparedRods.length} / 4)
          </span>
          {selectedSlugs.length < 4 && (
            <button
              type="button"
              onClick={addSlot}
              className="inline-flex items-center gap-1 rounded-xs border border-[var(--teal)] px-2.5 py-1 text-xs font-semibold text-[var(--teal)] hover:bg-[var(--teal)]/10"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("Add Rod Slot", "Thêm ô so sánh")}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {selectedSlugs.map((slug, idx) => (
            <div key={`${slug}-${idx}`} className="flex items-center gap-1.5">
              <select
                aria-label={`Select rod ${idx + 1}`}
                value={slug}
                onChange={(e) => updateSlot(idx, e.target.value)}
                className="h-9 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 text-xs font-semibold text-[var(--navy)] focus:border-[var(--teal)] focus:outline-none"
              >
                {rods.map((r) => (
                  <option
                    key={r.slug}
                    value={r.slug}
                    disabled={selectedSlugs.includes(r.slug) && r.slug !== slug}
                  >
                    {r.name} (Tier {r.wishTier} · Lv {r.levelRequirement})
                  </option>
                ))}
              </select>
              {selectedSlugs.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeSlot(slug)}
                  aria-label={`Remove slot ${idx + 1}`}
                  className="h-9 shrink-0 rounded-xs border border-[var(--border)] px-2 text-[var(--text-secondary)] hover:border-red-700/40 hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Scrollable Side-by-Side Comparison Matrix */}
      <div className="overflow-x-auto border border-[var(--border)] bg-[var(--surface)]">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)]">
              <th className="w-44 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                {t("Attribute", "Thuộc tính")}
              </th>
              {comparedRods.map((rod) => (
                <th key={rod.slug} className="min-w-[165px] border-l border-[var(--border)] px-4 py-3">
                  <Link href={`/rods/${rod.slug}`} className="group block">
                    <div className="flex h-20 items-center justify-center rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={assetUrl(rod.image.localPath)}
                        alt={rod.name}
                        className="max-h-16 w-auto object-contain"
                      />
                    </div>
                    <div className="font-display mt-2 text-sm font-extrabold text-[var(--navy)] group-hover:text-[var(--teal)]">
                      {rod.name}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className={`rounded-xs border px-1.5 py-0.5 text-[10px] font-bold ${
                          TIER_DEFINITIONS[rod.wishTier].badgeClass
                        }`}
                      >
                        Tier {rod.wishTier}
                      </span>
                      <span className="text-[11px] font-normal text-[var(--text-secondary)]">
                        Lv {rod.levelRequirement}
                      </span>
                    </div>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="tabular-nums divide-y divide-[var(--border)]">
            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                {t("Atlas Weighted Score", "Điểm Trọng số Atlas")}
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    r.ratings.weightedScore === maxScore
                  )}`}
                >
                  {r.ratings.weightedScore.toFixed(2)} / 10
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                {t("Wish Value / Status", "Giá trị Wish / Trạng thái")}
              </td>
              {comparedRods.map((r) => (
                <td key={r.slug} className="border-l border-[var(--border)] px-4 py-2.5">
                  <div className="font-semibold text-[var(--navy)]">
                    {WISH_DECISION_I18N[r.verdict.wishDecision]?.[lang] ?? r.verdict.wishDecision}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {WISH_STATUS_I18N[r.wishStatus][lang]}
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                Lure Speed
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    num(r.stats.lureSpeed) === maxLure
                  )}`}
                >
                  {r.stats.lureSpeed === "inf" ? "Infinity" : `${r.stats.lureSpeed}%`}
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                Luck
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    r.stats.luck === maxLuck
                  )}`}
                >
                  {r.stats.luck}%
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                Control ({t("Bar Width", "Độ rộng thanh")})
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    r.stats.control === maxCtrl
                  )}`}
                >
                  {r.stats.control} ({Math.round((0.3 + r.stats.control) * 100)}%)
                  {r.stats.controlHardCap !== null && r.stats.controlHardCap !== undefined && (
                    <span className="block text-[10px] font-medium text-[#8F6F36] dark:text-[#E6CFA3]">
                      Hard Cap {r.stats.controlHardCap}
                    </span>
                  )}
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                Resilience
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    num(r.stats.resilience) === maxRes
                  )}`}
                >
                  {r.stats.resilience === "-inf" ? "-Infinity" : `${r.stats.resilience}%`}
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                Durability
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    (r.stats.durability ?? -1) === maxDur && maxDur > 0
                  )}`}
                >
                  {r.stats.durability !== null ? r.stats.durability : t("Unknown (Testing)", "Chưa xác nhận")}
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                Progress Speed / Forced PS
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    (r.stats.forcedProgressSpeed ?? 0) === maxForced && maxForced > 0
                      ? true
                      : (r.stats.progressSpeed ?? 0) === maxPS && maxPS > 0
                  )}`}
                >
                  +{r.stats.progressSpeed ?? 0}% PS
                  {r.stats.forcedProgressSpeed ? ` / +${r.stats.forcedProgressSpeed}% Forced` : ""}
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                Mutation Base EV
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    (r.baseMutationEV ?? 0) === maxEV && maxEV > 0
                  )}`}
                >
                  {r.baseMutationEV !== null ? `${r.baseMutationEV.toFixed(2)}x` : t("Cross-check", "Cần đối chiếu")}
                  <div className="mt-0.5 text-[10px] font-normal text-[var(--text-secondary)]">
                    {r.mutations.map((m) => `${m.name} (${m.multiplier}x)`).join(", ")}
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                {t("Money Making / Boss Score", "Điểm Kiếm tiền / Boss")}
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className={`border-l border-[var(--border)] px-4 py-2.5 ${hi(
                    r.performance.moneyMaking === maxMoney || r.performance.bossFishing === maxBoss
                  )}`}
                >
                  Money: {r.performance.moneyMaking.toFixed(1)}/10 · Boss:{" "}
                  {r.performance.bossFishing.toFixed(1)}/10
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                {t("Passive Summary", "Tóm tắt Passive")}
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className="border-l border-[var(--border)] px-4 py-2.5 align-top leading-relaxed text-[var(--text-secondary)]"
                >
                  {r.passive.summary}
                </td>
              ))}
            </tr>

            <tr>
              <td className="bg-[var(--bg)]/50 px-4 py-2.5 font-semibold text-[var(--text-secondary)]">
                {t("Enchant Potential (BiS)", "Tiềm năng Enchant (BiS)")}
              </td>
              {comparedRods.map((r) => (
                <td
                  key={r.slug}
                  className="border-l border-[var(--border)] px-4 py-2.5 align-top"
                >
                  <div className="font-semibold text-[var(--navy)]">
                    {r.enchantRecommendations.bestOverall.primary}
                    {r.enchantRecommendations.bestOverall.secondary
                      ? ` + ${r.enchantRecommendations.bestOverall.secondary}`
                      : ""}
                  </div>
                  {r.enchantRecommendations.bestOverall.keeperbound && (
                    <div className="mt-0.5 text-[10px] text-[var(--teal)]">
                      KB: {r.enchantRecommendations.bestOverall.keeperbound}
                    </div>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Goal-Driven Recommendation: "Which Rod Should You Choose?" */}
      <section className="border border-[#B99A62]/60 bg-[var(--surface)] p-5">
        <div className="flex items-center gap-2 border-b border-[var(--border)] pb-3">
          <Target className="h-5 w-5 text-[#B99A62]" aria-hidden="true" />
          <div>
            <h2 className="font-display text-lg font-extrabold text-[var(--navy)]">
              {t("Which Rod Should You Choose?", "Bạn Nên Chọn Rod Nào?")}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {t(
                "Select your primary gameplay goal below — the recommendation adapts to your goal rather than always defaulting to the highest overall score.",
                "Chọn mục tiêu chơi của bạn bên dưới — gợi ý sẽ thay đổi theo mục tiêu thực tế thay vì luôn chọn Rod có điểm tổng cao nhất."
              )}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGoal(g.id)}
              className={`rounded-xs border px-3 py-1.5 text-xs font-semibold transition-colors ${
                goal === g.id
                  ? "border-[#102A35] bg-[#102A35] text-[#F5F4EF] dark:border-[#287C78] dark:bg-[#287C78]"
                  : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-main)] hover:border-[var(--teal)]"
              }`}
            >
              {lang === "vi" ? g.vi : g.en}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 border border-[var(--border)] bg-[var(--bg)] p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl(recommendation.winner.image.localPath)}
              alt={recommendation.winner.name}
              className="h-14 w-14 shrink-0 rounded-xs border border-[var(--border)] bg-[var(--surface)] object-contain p-1"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {t("Recommended Pick:", "Đề xuất phù hợp nhất:")} {recommendation.winner.name}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-main)]">
                {recommendation.rationale}
              </p>
            </div>
          </div>
          <Link
            href={`/rods/${recommendation.winner.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-[#102A35] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173F49] dark:bg-[#287C78]"
          >
            <span>{t("Open Guide", "Xem Chi tiết")}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
