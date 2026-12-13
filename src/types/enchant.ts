import type { VerificationStatus } from "./rod";

export type EnchantCategory =
  | "Regular"
  | "Exalted"
  | "Cosmic"
  | "Twisted"
  | "Guaranteed"
  | "Sovereign"
  | "Affix"
  | "Event";

export type EnchantSlot =
  | "Primary"
  | "Secondary"
  | "Keeperbound"
  | "Affix-Twisted"
  | "Affix-Quest"
  | "Affix-Limited";

export interface EnchantStatModifiers {
  lureSpeed?: number;
  luck?: number;
  control?: number;
  resilience?: number;
  maxKg?: number | "inf";
  durability?: number;
  progressSpeed?: number;
  forcedProgressSpeed?: number;
  trueProgressSpeed?: number;
  fishWeight?: number;
  disturbance?: number;
  lineDistance?: number;
  xpMultiplier?: number;
  shinySparklingBonus?: number;
  fishMovementSpeedDelta?: number; // e.g., -30 for Crested
}

export interface EnchantMutationEffect {
  name: string;
  chancePercent: number;
  multiplier: number;
  priority: number;
  isDuplicate?: boolean; // e.g. Empyrean 15% dup, Anomalous 20% dup (does NOT override primary mutation!)
}

export interface Enchantment {
  id: string;
  name: string;
  category: EnchantCategory;
  slot: EnchantSlot;
  relicName: string;
  relicIcon?: string;
  poolSize?: number;
  rollRateText: string;
  sovereignTier?: "Crown" | "Might" | "Spirit";
  keeperLevelRequired?: number;
  effects: string[];
  stats: EnchantStatModifiers;
  mutationEffect?: EnchantMutationEffect;
  specialMechanics: string[];
  freezesFish?: boolean;
  isMovementSlash?: boolean;
  bestOn: string;
  avoidWhen: string;
  verificationStatus: VerificationStatus;
  sourceUrl: string;
  lastVerified: string;
}
