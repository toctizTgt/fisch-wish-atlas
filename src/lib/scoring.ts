import type { WishCriteriaBreakdown, WishTier } from "@/types/rod";

export const WISH_WEIGHTS = {
  overallPerformance: 0.25,
  passiveStrength: 0.2,
  moneyMaking: 0.15,
  progressPerformance: 0.15,
  versatility: 0.1,
  longTermValue: 0.1,
  accessibility: 0.05,
} as const;

export const WISH_CRITERIA_META = [
  {
    key: "overallPerformance" as const,
    label: "Overall Performance",
    weightPercent: 25,
    description: "Composite catch reliability, stat ceiling, Control/Resilience balance, and multi-biome capability.",
  },
  {
    key: "passiveStrength" as const,
    label: "Passive Strength",
    weightPercent: 20,
    description: "Impact of slashes, duplications, Souls, Parry, Flurry of Stars, Eye, or Crows during real gameplay.",
  },
  {
    key: "moneyMaking" as const,
    label: "Money Making",
    weightPercent: 15,
    description: "Sustained C$/hour combining mutation expected value (EV), innate Fish Weight, and catch throughput.",
  },
  {
    key: "progressPerformance" as const,
    label: "Progress Performance",
    weightPercent: 15,
    description: "Progress Speed, Forced Progress Speed, and ability to clear -95% Progress-Locked bosses like Scylla.",
  },
  {
    key: "versatility" as const,
    label: "Versatility",
    weightPercent: 10,
    description: "Durability coverage (Lava/Brine/Noxious), Hunt Disturbance, Shiny/Sparkling, XP, and Bestiary flexibility.",
  },
  {
    key: "longTermValue" as const,
    label: "Long-term Value",
    weightPercent: 10,
    description: "Meta longevity across updates, Mastery upside, and irreplaceability if spent on a scarce Wish slot.",
  },
  {
    key: "accessibility" as const,
    label: "Accessibility",
    weightPercent: 5,
    description: "Level requirement (Lv 0 vs Lv 1000), skill floor forgiveness, and Relic cost to reach peak usability.",
  },
];

export function computeWeightedScore(c: WishCriteriaBreakdown): number {
  const score =
    c.overallPerformance * WISH_WEIGHTS.overallPerformance +
    c.passiveStrength * WISH_WEIGHTS.passiveStrength +
    c.moneyMaking * WISH_WEIGHTS.moneyMaking +
    c.progressPerformance * WISH_WEIGHTS.progressPerformance +
    c.versatility * WISH_WEIGHTS.versatility +
    c.longTermValue * WISH_WEIGHTS.longTermValue +
    c.accessibility * WISH_WEIGHTS.accessibility;
  return Math.round(score * 100) / 100;
}

export const TIER_DEFINITIONS: Record<
  WishTier,
  { label: string; subtitle: string; badgeClass: string; borderClass: string }
> = {
  "S+": {
    label: "S+",
    subtitle: "Exceptional / Must Wish",
    badgeClass: "bg-[#102A35] text-[#E6CFA3] border-[#B99A62]",
    borderClass: "border-l-[#B99A62]",
  },
  S: {
    label: "S",
    subtitle: "Highly Recommended",
    badgeClass: "bg-[#173F49] text-white border-[#287C78]",
    borderClass: "border-l-[#287C78]",
  },
  A: {
    label: "A",
    subtitle: "Excellent",
    badgeClass: "bg-[#287C78]/15 text-[#173F49] dark:text-[#7AD1CC] border-[#287C78]/40",
    borderClass: "border-l-[#287C78]/70",
  },
  B: {
    label: "B",
    subtitle: "Situational",
    badgeClass: "bg-[#B99A62]/15 text-[#6D562D] dark:text-[#DFC28C] border-[#B99A62]/40",
    borderClass: "border-l-[#B99A62]/70",
  },
  C: {
    label: "C",
    subtitle: "Low Priority",
    badgeClass: "bg-[#718087]/15 text-[#49575D] dark:text-[#A4B3BA] border-[#718087]/40",
    borderClass: "border-l-[#718087]",
  },
  D: {
    label: "D",
    subtitle: "Not Recommended",
    badgeClass: "bg-red-900/10 text-red-800 dark:text-red-300 border-red-800/30",
    borderClass: "border-l-red-700/60",
  },
};
