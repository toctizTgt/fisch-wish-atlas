"use client";
import { assetUrl } from "@/lib/assets";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Search,
  ShieldAlert,
  Sliders,
  Sparkles,
} from "lucide-react";
import type { EnchantCategory, Enchantment } from "@/types/enchant";
import type { FishingRod } from "@/types/rod";
import { evaluateEnchantBuild, type BuilderMode } from "@/lib/enchant-engine";
import { VerificationBadge } from "@/components/VerificationBadge";
import { useLanguage } from "@/components/LanguageProvider";

const CATEGORIES: ("All" | EnchantCategory)[] = [
  "All",
  "Guaranteed",
  "Exalted",
  "Cosmic",
  "Twisted",
  "Regular",
  "Sovereign",
  "Affix",
  "Event",
];

type PresetType = "bis" | "money" | "boss" | "afk" | "specialized" | "budget";

const PITY_TABLE = [
  { relic: "Enchant Relic", pool: 29, rate: "3.45% / 3.57%", one: "15.0", two: "10.0 (-33%)", three: "7.5 (-50%)" },
  { relic: "Exalted Relic", pool: 8, rate: "12.50% / 14.29%", one: "4.5", two: "3.0 (-33%)", three: "2.25 (-50%)" },
  { relic: "Cosmic Relic", pool: 8, rate: "12.50% / 14.29%", one: "4.5", two: "3.0 (-33%)", three: "2.25 (-50%)" },
  { relic: "Twisted Relic", pool: 7, rate: "14.29% / 16.67%", one: "4.0", two: "2.67 (-33%)", three: "2.0 (-50%)" },
  { relic: "Sovereign Tier", pool: 3, rate: "33.33% / 50.00%", one: "2.0", two: "1.33 (-33%)", three: "1.0" },
];

export function EnchantsClient({
  rods,
  enchants,
}: {
  rods: FishingRod[];
  enchants: Enchantment[];
}) {
  const searchParams = useSearchParams();
  const initialRodSlug = searchParams.get("rod");
  const defaultRod =
    rods.find((r) => r.slug === initialRodSlug)?.slug ?? rods[0]?.slug ?? "black-fairy";
  const { t } = useLanguage();

  const [activeTab, setActiveTab] = useState<"builder" | "database">("builder");

  // Builder state
  const [rodSlug, setRodSlug] = useState<string>(defaultRod);
  const [mode, setMode] = useState<BuilderMode>("dual-slot");
  const [primaryId, setPrimaryId] = useState<string>("empyrean");
  const [secondaryId, setSecondaryId] = useState<string>("crested");
  const [sovereignId, setSovereignId] = useState<string>("starforged-spirit");
  const [affixTwistedId, setAffixTwistedId] = useState<string>("affix-crested");
  const [affixQuestId, setAffixQuestId] = useState<string>("affix-sanctified");
  const [powerLevel, setPowerLevel] = useState<number>(100);

  // Database state
  const [dbCategory, setDbCategory] = useState<"All" | EnchantCategory>("All");
  const [dbQuery, setDbQuery] = useState("");

  const selectedRod = rods.find((r) => r.slug === rodSlug) ?? rods[0];

  const primaryPool = useMemo(() => enchants.filter((e) => e.slot === "Primary"), [enchants]);
  const secondaryPool = useMemo(() => enchants.filter((e) => e.slot === "Secondary"), [enchants]);
  const sovereignPool = useMemo(() => enchants.filter((e) => e.slot === "Keeperbound"), [enchants]);
  const twistedAffixPool = useMemo(() => enchants.filter((e) => e.slot === "Affix-Twisted"), [enchants]);
  const questAffixPool = useMemo(() => enchants.filter((e) => e.slot === "Affix-Quest"), [enchants]);

  const applyPreset = (preset: PresetType) => {
    const r = selectedRod.slug;
    setMode("dual-slot");
    if (preset === "bis") {
      if (r === "castbound") {
        setPrimaryId("mystical");
        setSecondaryId("cryogenic");
      } else if (r === "wingripper") {
        setPrimaryId("herculean");
        setSecondaryId("sea-prince");
      } else if (r === "astraeus-serenade" || r === "polaris-serenade" || r === "nates-blade") {
        setPrimaryId("empyrean");
        setSecondaryId("tryhard");
      } else if (r === "chrysalis") {
        setPrimaryId("empyrean");
        setSecondaryId("sea-prince");
      } else if (r === "onirifalx") {
        setPrimaryId("piercing");
        setSecondaryId("sea-prince");
      } else {
        setPrimaryId("empyrean");
        setSecondaryId("crested");
      }
    } else if (preset === "money") {
      if (r === "black-fairy" || r === "oppressor" || r === "soulreaper") {
        setPrimaryId("greed");
        setSecondaryId("sea-prince");
      } else if (r === "nates-blade") {
        setPrimaryId("anomalous");
        setSecondaryId("tryhard");
      } else {
        setPrimaryId("empyrean");
        setSecondaryId("sea-prince");
      }
    } else if (preset === "boss") {
      if (r === "wingripper" || r === "castbound" || r === "chrysalis" || r === "noiseform" || r === "cinderstring") {
        setPrimaryId("herculean");
        setSecondaryId("overclocked");
      } else if (r === "onirifalx") {
        setPrimaryId("rage");
        setSecondaryId("overclocked");
      } else {
        setPrimaryId("empyrean");
        setSecondaryId("overclocked");
      }
    } else if (preset === "afk") {
      if (r === "oppressor") {
        setPrimaryId("mystical");
        setSecondaryId("crested");
      } else if (r === "chrysalis") {
        setPrimaryId("herculean");
        setSecondaryId("crested");
      } else if (r === "polaris-serenade" || r === "astraeus-serenade") {
        setPrimaryId("blessed-song");
        setSecondaryId("crested");
      } else {
        setPrimaryId("long");
        setSecondaryId("crested");
      }
    } else if (preset === "specialized") {
      if (r === "chrysalis" || r === "astraeus-serenade" || r === "soulreaper") {
        setPrimaryId("blessed");
        setSecondaryId("glittered");
      } else if (r === "oppressor" || r === "polaris-serenade" || r === "noiseform") {
        setPrimaryId("ferocious");
        setSecondaryId("vicious");
      } else if (r === "omniscient-spinecaster") {
        setPrimaryId("scavenger");
        setSecondaryId("tenacity");
      } else if (r === "nates-blade") {
        setPrimaryId("scrapper");
        setSecondaryId("sea-prince");
      } else {
        setPrimaryId("clever");
        setSecondaryId("wise");
      }
    } else if (preset === "budget") {
      setSecondaryId("");
      if (r === "oppressor") setPrimaryId("steady");
      else if (r === "wingripper" || r === "noiseform" || r === "cinderstring") setPrimaryId("controlled");
      else if (r === "castbound" || r === "omniscient-spinecaster") setPrimaryId("long");
      else if (r === "chrysalis") setPrimaryId("flashline");
      else if (r === "black-fairy" || r === "soulreaper") setPrimaryId("sea-king");
      else setPrimaryId("momentum");
    }
  };

  const evaluation = useMemo(() => {
    return evaluateEnchantBuild({
      rod: selectedRod,
      mode,
      primary: primaryPool.find((e) => e.id === primaryId) ?? null,
      secondary: secondaryPool.find((e) => e.id === secondaryId) ?? null,
      sovereign: sovereignPool.find((e) => e.id === sovereignId) ?? null,
      affixTwisted: twistedAffixPool.find((e) => e.id === affixTwistedId) ?? null,
      affixQuest: questAffixPool.find((e) => e.id === affixQuestId) ?? null,
      powerLevel,
    });
  }, [
    selectedRod,
    mode,
    primaryId,
    secondaryId,
    sovereignId,
    affixTwistedId,
    affixQuestId,
    powerLevel,
    primaryPool,
    secondaryPool,
    sovereignPool,
    twistedAffixPool,
    questAffixPool,
  ]);

  const filteredEnchants = useMemo(() => {
    const q = dbQuery.trim().toLowerCase();
    return enchants.filter((e) => {
      if (dbCategory !== "All" && e.category !== dbCategory) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.relicName.toLowerCase().includes(q) ||
        e.effects.some((ef) => ef.toLowerCase().includes(q)) ||
        e.bestOn.toLowerCase().includes(q)
      );
    });
  }, [enchants, dbCategory, dbQuery]);

  const gradeBadge = (g: typeof evaluation.grade) => {
    if (g === "Trap") return "border-red-700 bg-red-900 text-white";
    if (g === "S+") return "border-[#B99A62] bg-[#102A35] text-[#E6CFA3]";
    if (g === "S") return "border-[#287C78] bg-[#173F49] text-white";
    if (g === "A") return "border-[#287C78]/50 bg-[#287C78]/15 text-[#173F49] dark:text-[#7AD1CC]";
    return "border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--navy)]";
  };

  return (
    <div className="space-y-6">
      {/* Main Switcher */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border)] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("builder")}
          className={`inline-flex items-center gap-2 rounded-xs border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "builder"
              ? "border-[#102A35] bg-[#102A35] text-[#F5F4EF] dark:border-[#287C78] dark:bg-[#287C78]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-main)] hover:border-[var(--teal)]"
          }`}
        >
          <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t("Interactive Enchant Builder", "Bộ dựng Build Enchant")}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("database")}
          className={`inline-flex items-center gap-2 rounded-xs border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "database"
              ? "border-[#102A35] bg-[#102A35] text-[#F5F4EF] dark:border-[#287C78] dark:bg-[#287C78]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-main)] hover:border-[var(--teal)]"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t("Enchant Database", "Thư viện Enchant")} ({enchants.length})</span>
        </button>
      </div>

      {activeTab === "builder" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Builder Controls */}
          <div className="min-w-0 space-y-5 border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-5">
            <div>
              <label
                htmlFor="builder-rod"
                className="block text-xs font-bold uppercase tracking-wider text-[var(--navy)]"
              >
                {t("1. Select Fishing Rod", "1. Chọn Fishing Rod")}
              </label>
              <select
                id="builder-rod"
                value={rodSlug}
                onChange={(e) => setRodSlug(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm font-semibold text-[var(--navy)] focus:border-[var(--teal)] focus:outline-none"
              >
                {rods.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name} (Tier {r.wishTier} · Lv {r.levelRequirement})
                  </option>
                ))}
              </select>
              <div className="mt-2 flex items-center gap-3 rounded-xs border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(selectedRod.image.localPath)}
                  alt={selectedRod.name}
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <div className="min-w-0">
                  <Link
                    href={`/rods/${selectedRod.slug}`}
                    className="font-bold text-[var(--navy)] hover:text-[var(--teal)]"
                  >
                    {selectedRod.name}
                  </Link>
                  <div className="tabular-nums text-[11px] text-[var(--text-secondary)]">
                    Lure {selectedRod.stats.lureSpeed === "inf" ? "Inf" : `${selectedRod.stats.lureSpeed}%`} ·
                    Luck {selectedRod.stats.luck}% · Ctrl {selectedRod.stats.control} · Res{" "}
                    {selectedRod.stats.resilience === "-inf" ? "-Inf" : `${selectedRod.stats.resilience}%`}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Presets */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                {t("Quick-Fill Presets", "Chọn nhanh Build Mẫu")}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {(
                  [
                    ["bis", "BiS"],
                    ["money", t("Money Making", "Kiếm tiền")],
                    ["boss", "Boss"],
                    ["afk", t("AFK / Comfort", "AFK / Kéo Nhàn")],
                    ["specialized", t("Specialized", "Chuyên biệt")],
                    ["budget", "Budget"],
                  ] as [PresetType, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => applyPreset(id)}
                    className="rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Enchant Architecture Mode Switch */}
            <div className="border-t border-[var(--border)] pt-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                {t("2. Enchant Architecture (Mutually Exclusive)", "2. Kiến trúc Enchant (Không dùng song song)")}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode("dual-slot")}
                  className={`rounded-xs border p-2.5 text-left text-xs transition-colors ${
                    mode === "dual-slot"
                      ? "border-[#102A35] bg-[#102A35] text-white dark:border-[#287C78] dark:bg-[#287C78]"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-main)]"
                  }`}
                >
                  <div className="font-bold">{t("Dual-Slot Standard", "Dual-Slot Chuẩn")}</div>
                  <div className="mt-0.5 text-[10px] opacity-85">1 Primary + 1 Secondary</div>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("keeperbound")}
                  className={`rounded-xs border p-2.5 text-left text-xs transition-colors ${
                    mode === "keeperbound"
                      ? "border-[#102A35] bg-[#102A35] text-white dark:border-[#287C78] dark:bg-[#287C78]"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-main)]"
                  }`}
                >
                  <div className="font-bold">Keeperbound Endgame</div>
                  <div className="mt-0.5 text-[10px] opacity-85">1 Sovereign + Pillar Affixes</div>
                </button>
              </div>
            </div>

            {mode === "dual-slot" ? (
              <div className="space-y-3">
                <div>
                  <label htmlFor="primary-select" className="block text-xs font-semibold text-[var(--text-main)]">
                    Primary Enchant (Regular / Exalted / Twisted / Guaranteed)
                  </label>
                  <select
                    id="primary-select"
                    value={primaryId}
                    onChange={(e) => setPrimaryId(e.target.value)}
                    className="mt-1 h-9 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 text-xs"
                  >
                    <option value="">{t("— None —", "— Không chọn —")}</option>
                    {primaryPool.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name} [{e.category}]
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="secondary-select" className="block text-xs font-semibold text-[var(--text-main)]">
                    Secondary Enchant (Cosmic / Crested / Invincible / Dune)
                  </label>
                  <select
                    id="secondary-select"
                    value={secondaryId}
                    onChange={(e) => setSecondaryId(e.target.value)}
                    className="mt-1 h-9 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 text-xs"
                  >
                    <option value="">{t("— None —", "— Không chọn —")}</option>
                    {secondaryPool.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name} [{e.category}]
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label htmlFor="sovereign-select" className="block text-xs font-semibold text-[var(--text-main)]">
                    Sovereign Enchantment (Power Burst)
                  </label>
                  <select
                    id="sovereign-select"
                    value={sovereignId}
                    onChange={(e) => setSovereignId(e.target.value)}
                    className="mt-1 h-9 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 text-xs"
                  >
                    <option value="">{t("— None —", "— Không chọn —")}</option>
                    {sovereignPool.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name} [{e.sovereignTier} Tier]
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="affix-twisted" className="block text-xs font-semibold text-[var(--text-main)]">
                    Twisted Pillar Affix (Keeper Lv 3 — Twisted XOR Crested)
                  </label>
                  <select
                    id="affix-twisted"
                    value={affixTwistedId}
                    onChange={(e) => setAffixTwistedId(e.target.value)}
                    className="mt-1 h-9 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 text-xs"
                  >
                    <option value="">{t("— None —", "— Không chọn —")}</option>
                    {twistedAffixPool.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="affix-quest" className="block text-xs font-semibold text-[var(--text-main)]">
                    Quest Pillar Affix (Keeper Lv 4 — Sanctified XOR Unshakeable)
                  </label>
                  <select
                    id="affix-quest"
                    value={affixQuestId}
                    onChange={(e) => setAffixQuestId(e.target.value)}
                    className="mt-1 h-9 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 text-xs"
                  >
                    <option value="">{t("— None —", "— Không chọn —")}</option>
                    {questAffixPool.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="rounded-xs border border-[var(--border)] bg-[var(--bg)] p-3">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="power-level" className="font-semibold text-[var(--navy)]">
                      {t("Keeperbound Power Level", "Mức Power Level Keeperbound")}
                    </label>
                    <span className="tabular-nums font-bold text-[var(--teal)]">
                      {powerLevel}% {powerLevel === 0 ? t("(Halved!)", "(Bị chia đôi!)") : t("(Full Power)", "(Toàn lực)")}
                    </span>
                  </div>
                  <input
                    id="power-level"
                    type="range"
                    min={0}
                    max={100}
                    step={25}
                    value={powerLevel}
                    onChange={(e) => setPowerLevel(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--teal)]"
                  />
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    {t(
                      "Slide to 0% to preview the verified Wiki penalty where Sovereign effects halve.",
                      "Kéo về 0% để xem cơ chế phạt trên Wiki: hiệu ứng Sovereign bị giảm một nửa."
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Evaluation Output */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {/* Verdict Header */}
            <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {t("Combo Evaluation", "Đánh giá Combo")} · {mode === "dual-slot" ? "Dual-Slot" : "Keeperbound"}
                  </span>
                  <h2 className="font-display text-lg font-extrabold text-[var(--navy)]">
                    {evaluation.verdictTitle}
                  </h2>
                </div>
                <span className={`rounded-xs border px-3 py-1 text-sm font-extrabold ${gradeBadge(evaluation.grade)}`}>
                  {t("Grade:", "Hạng:")} {evaluation.grade}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {evaluation.verdictSummary}
              </p>

              {/* Stat Changes Table */}
              <div className="mt-4 overflow-x-auto border border-[var(--border)]">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                      <th className="px-3 py-2">{t("Stat", "Chỉ số")}</th>
                      <th className="px-3 py-2">{t("Base Rod", "Gốc Rod")}</th>
                      <th className="px-3 py-2">{t("Enchant Delta", "Thay đổi")}</th>
                      <th className="px-3 py-2">{t("Modeled Result", "Sau Enchant")}</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums divide-y divide-[var(--border)]">
                    {evaluation.statRows.map((row) => (
                      <tr key={row.label}>
                        <td className="px-3 py-2 font-semibold text-[var(--navy)]">{row.label}</td>
                        <td className="px-3 py-2 text-[var(--text-secondary)]">{row.baseDisplay}</td>
                        <td
                          className={`px-3 py-2 font-semibold ${
                            row.status === "improved"
                              ? "text-[var(--teal)]"
                              : row.status === "penalty"
                              ? "text-red-700 dark:text-red-400"
                              : row.status === "capped" || row.status === "wasted"
                              ? "text-[#8F6F36] dark:text-[#E6CFA3]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {row.deltaDisplay}
                        </td>
                        <td className="px-3 py-2">
                          <span className="font-bold text-[var(--navy)]">{row.resultDisplay}</span>
                          {row.note && (
                            <span className="block text-[10px] font-normal text-[var(--text-secondary)]">
                              {row.note}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Warnings, Wasted Stats, Mutation Conflicts & Synergies */}
              {evaluation.warnings.length > 0 && (
                <div className="mt-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                    {t("Diagnostic Checks", "Kiểm tra Xung đột & Chỉ số thừa")} ({evaluation.warnings.length})
                  </div>
                  {evaluation.warnings.map((w, i) => {
                    const styles =
                      w.severity === "critical"
                        ? "border-red-700/45 bg-red-900/8 text-red-900 dark:text-red-200"
                        : w.severity === "warning"
                        ? "border-[#B99A62] bg-[#B99A62]/12 text-[#5D4722] dark:text-[#E6CFA3]"
                        : w.severity === "synergy"
                        ? "border-[#287C78]/45 bg-[#287C78]/10 text-[#102A35] dark:text-[#B9EEEA]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-main)]";
                    const Icon =
                      w.severity === "critical"
                        ? ShieldAlert
                        : w.severity === "warning"
                        ? AlertTriangle
                        : w.severity === "synergy"
                        ? CheckCircle2
                        : Info;
                    return (
                      <div key={`${w.title}-${i}`} className={`flex items-start gap-2.5 border p-3 text-xs ${styles}`}>
                        <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <div>
                          <div className="font-bold">
                            [{w.category}] {w.title}
                          </div>
                          <p className="mt-0.5 leading-relaxed opacity-90">{w.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <p className="mt-4 border-t border-[var(--border)] pt-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                <strong>{t("Methodology Notice:", "Lưu ý Công thức:")}</strong> {evaluation.formulaDisclaimer}
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* ENCHANT DATABASE TAB */
        <div className="space-y-6">
          <div className="space-y-3 border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={dbQuery}
                onChange={(e) => setDbQuery(e.target.value)}
                placeholder={t(
                  "Search enchantment name, relic type, stat effect, or rod compatibility...",
                  "Tìm tên Enchant, loại Relic, chỉ số hoặc Rod phù hợp..."
                )}
                className="h-9 w-full rounded-xs border border-[var(--border-strong)] bg-[var(--bg)] pr-3 pl-9 text-xs"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDbCategory(cat)}
                  className={`rounded-xs border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    dbCategory === cat
                      ? "border-[#102A35] bg-[#102A35] text-white dark:border-[#287C78] dark:bg-[#287C78]"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-main)] hover:border-[var(--teal)]"
                  }`}
                >
                  {cat === "All" ? t("All", "Tất cả") : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredEnchants.map((e) => (
              <article
                key={e.id}
                className="flex min-w-0 flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      {e.relicIcon && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={assetUrl(e.relicIcon)}
                          alt={e.relicName}
                          loading="lazy"
                          className="h-9 w-9 shrink-0 rounded-xs border border-[var(--border)] bg-[var(--bg)] object-contain p-0.5"
                        />
                      )}
                      <div>
                        <h3 className="font-display text-base font-bold text-[var(--navy)]">
                          {e.name}
                        </h3>
                        <p className="text-[11px] font-semibold text-[var(--teal)]">
                          [{e.category}] · {e.slot} · {e.relicName}
                        </p>
                      </div>
                    </div>
                    <VerificationBadge status={e.verificationStatus} compact />
                  </div>

                  <p className="tabular-nums mt-2 text-[11px] text-[var(--text-secondary)]">
                    {t("Roll Rate:", "Tỷ lệ ra:")} {e.rollRateText}
                  </p>

                  <ul className="mt-2.5 space-y-1 border-y border-[var(--border)] py-2 text-xs text-[var(--text-main)]">
                    {e.effects.map((ef) => (
                      <li key={ef} className="flex items-start gap-1.5">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--teal)]" />
                        <span>{ef}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-2.5 space-y-1.5 text-xs">
                  <p className="text-[var(--text-main)]">
                    <strong className="text-[var(--teal)]">{t("Best On:", "Hợp nhất với:")}</strong> {e.bestOn}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    <strong className="text-red-800 dark:text-red-300">{t("Avoid When:", "Tránh dùng khi:")}</strong> {e.avoidWhen}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Pool Pity Math Reference Table */}
          <section className="overflow-x-auto border border-[var(--border)] bg-[var(--surface)] p-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--navy)]">
              {t(
                "Relic Pool Pity & Keep Threshold Reference (Sampling Without Replacement)",
                "Bảng Ngưỡng Giữ Tạm (Keep Threshold) & Toán học Pool Pity"
              )}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {t(
                "Fisch removes rolled enchants from the Relic pool until empty. Accepting 1 of 2–3 strong targets reduces expected Relic spend by 33%–50%:",
                "Fisch rút bỏ Enchant đã roll khỏi bể cho tới khi hết bể mới reset. Chấp nhận giữ tạm 1 trong 2–3 dòng mạnh giúp tiết kiệm 33%–50% lượng Relic:"
              )}
            </p>
            <table className="tabular-nums mt-3 w-full min-w-[580px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-[11px] uppercase text-[var(--text-secondary)]">
                  <th className="px-3 py-2">{t("Relic Type (Pool N)", "Loại Relic (Bể N)")}</th>
                  <th className="px-3 py-2">{t("Initial / Reroll Odds", "Tỷ lệ Đầu / Reroll")}</th>
                  <th className="px-3 py-2">{t("Expected Rolls (1 Target)", "Kỳ vọng Roll (1 Dòng)")}</th>
                  <th className="px-3 py-2">{t("Keep 1 of 2 Targets", "Giữ 1 trong 2 Dòng")}</th>
                  <th className="px-3 py-2">{t("Keep 1 of 3 Targets", "Giữ 1 trong 3 Dòng")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {PITY_TABLE.map((row) => (
                  <tr key={row.relic}>
                    <td className="px-3 py-2 font-semibold text-[var(--navy)]">
                      {row.relic} (N={row.pool})
                    </td>
                    <td className="px-3 py-2">{row.rate}</td>
                    <td className="px-3 py-2">{row.one}</td>
                    <td className="px-3 py-2 font-semibold text-[var(--teal)]">{row.two}</td>
                    <td className="px-3 py-2 font-semibold text-[var(--teal)]">{row.three}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}
    </div>
  );
}
