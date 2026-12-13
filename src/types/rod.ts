export type VerificationStatus =
  | "Verified"
  | "Cross-Checked"
  | "Unverified"
  | "Needs In-game Testing"
  | "Outdated";

export type ConfidenceLevel = "High" | "Medium" | "Low";

export type WishTier = "S+" | "S" | "A" | "B" | "C" | "D";

export type RodFilterTag =
  | "best-to-wish"
  | "endgame"
  | "beginner"
  | "limited"
  | "event"
  | "quest"
  | "high-money"
  | "high-luck"
  | "best-passive"
  | "best-overall";

export type WishAvailabilityStatus =
  | "Eligible — Wish of the Sky"
  | "Unobtainable — Seasonal Event"
  | "Permanent Quest"
  | "Level Milestone";

export interface SourceReference {
  name: string;
  url: string;
  lastVerified: string;
  confidence: ConfidenceLevel;
  status: VerificationStatus;
}

export interface RodImageAsset {
  localPath: string;
  sourceUrl: string;
  sourcePageUrl: string;
  attribution: string;
  dateRetrieved: string;
  verified: boolean;
}

export interface RodGalleryItem {
  type: "model" | "ui" | "passive" | "effect";
  caption: string;
  localPath: string;
  sourceUrl: string;
  attribution: string;
  dateRetrieved: string;
}

export interface RodVideo {
  id: string;
  title: string;
  creator: string;
  thumbnail: string;
  embedUrl: string;
  watchUrl: string;
  videoType: "showcase" | "how-to-get" | "review" | "comparison";
  duration: string;
  views: string;
}

export interface RodStats {
  lureSpeed: number | "inf";
  luck: number;
  control: number;
  controlMin?: number | null;
  controlHardCap?: number | null;
  controlNote?: string;
  resilience: number | "-inf";
  maxKg: number | "inf";
  durability: number | null;
  durabilityStatus: VerificationStatus;
  durabilityNote?: string;
  progressSpeed: number | null;
  progressSpeedNote?: string;
  forcedProgressSpeed: number | null;
  fishWeightBonus: number | null;
  disturbance: number | null;
  lineDistance: number | null;
  specialStats: string[];
}

export interface PassiveMechanic {
  name: string;
  trigger: string;
  chance: string;
  effect: string;
  verificationStatus: VerificationStatus;
  note?: string;
}

export interface DiscrepancyNote {
  field: string;
  previousClaim: string;
  verifiedFinding: string;
  status: VerificationStatus;
  impact: string;
}

export interface RodMastery {
  levelRequired: number;
  grandReward: string;
  enhancements: string[];
}

export interface RodMutation {
  name: string;
  chancePercent: number;
  multiplier: number;
  priority: number;
  condition?: string;
  verificationStatus: VerificationStatus;
}

export interface EnchantBuildSlot {
  label: string;
  primary: string;
  secondary?: string;
  keeperbound?: string;
  relicTiers: string[];
  rationale: string;
}

export interface AntiTrapWarning {
  enchants: string[];
  reason: string;
}

export interface PerformanceScores {
  overall: number;
  moneyMaking: number;
  bossFishing: number;
  mutationValue: number;
  afkPotential: number;
  bestiary: number;
  shinySparkling: number;
  beginnerFriendliness: number;
}

export interface WishCriteriaBreakdown {
  overallPerformance: number; // 25%
  passiveStrength: number; // 20%
  moneyMaking: number; // 15%
  progressPerformance: number; // 15%
  versatility: number; // 10%
  longTermValue: number; // 10%
  accessibility: number; // 5%
}

export interface RodAcquisition {
  method: string;
  npc: string;
  location: string;
  cost: string;
  weather: string;
  timeOfDay: string;
  materials: string[];
  questSummary: string;
  wishRequirements: string;
  verificationStatus: VerificationStatus;
}

export interface RodVerdict {
  worthWishing: boolean;
  wishDecision: "Must Wish" | "Highly Recommended" | "Strong Pick" | "Situational" | "Obtain Directly";
  prioritySummary: string;
  bestFor: string;
  strengths: string[];
  weaknesses: string[];
  alternatives: string[];
}

export interface FishingRod {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  category: "Endgame" | "Beginner / Versatile" | "Wish Archive" | "Progression";
  tags: RodFilterTag[];
  levelRequirement: number;
  levelNote: string;
  wishStatus: WishAvailabilityStatus;
  wishTier: WishTier;
  wishPriority: number;
  distinctionBadges: string[];
  acquisition: RodAcquisition;
  image: RodImageAsset;
  gallery: RodGalleryItem[];
  videos: RodVideo[];
  stats: RodStats;
  passive: {
    summary: string;
    hasMovementSlash: boolean;
    hasTimedSlash: boolean;
    losesExternalSlashOnMiss?: boolean;
    mechanics: PassiveMechanic[];
    mastery?: RodMastery;
    discrepancyNotes: DiscrepancyNote[];
  };
  mutations: RodMutation[];
  baseMutationEV: number | null;
  effectiveEVNote: string;
  enchantRecommendations: {
    relicInvestmentPriority: number | null;
    bestOverall: EnchantBuildSlot;
    maxMoney: EnchantBuildSlot;
    bossComfort: EnchantBuildSlot;
    specialized: EnchantBuildSlot;
    budget: EnchantBuildSlot;
    antiTraps: AntiTrapWarning[];
  };
  performance: PerformanceScores;
  ratings: {
    criteria: WishCriteriaBreakdown;
    weightedScore: number;
    explanation: string;
  };
  verdict: RodVerdict;
  sources: SourceReference[];
  lastVerified: string;
}
