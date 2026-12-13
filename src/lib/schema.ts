import { z } from "zod";

const VerificationStatusSchema = z.enum([
  "Verified",
  "Cross-Checked",
  "Unverified",
  "Needs In-game Testing",
  "Outdated",
]);

export const SourceReferenceSchema = z.object({
  name: z.string().min(1),
  url: z.string().url(),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  confidence: z.enum(["High", "Medium", "Low"]),
  status: VerificationStatusSchema,
});

export const RodVideoSchema = z.object({
  id: z.string().min(5),
  title: z.string().min(1),
  creator: z.string().min(1),
  thumbnail: z.string().url(),
  embedUrl: z.string().startsWith("https://www.youtube.com/embed/"),
  watchUrl: z.string().startsWith("https://www.youtube.com/watch?v="),
  videoType: z.enum(["showcase", "how-to-get", "review", "comparison"]),
  duration: z.string(),
  views: z.string(),
});

export const RodStatsSchema = z.object({
  lureSpeed: z.union([z.number(), z.literal("inf")]),
  luck: z.number(),
  control: z.number(),
  controlMin: z.number().nullable().optional(),
  controlHardCap: z.number().nullable().optional(),
  controlNote: z.string().optional(),
  resilience: z.union([z.number(), z.literal("-inf")]),
  maxKg: z.union([z.number(), z.literal("inf")]),
  durability: z.number().nullable(),
  durabilityStatus: VerificationStatusSchema,
  durabilityNote: z.string().optional(),
  progressSpeed: z.number().nullable(),
  progressSpeedNote: z.string().optional(),
  forcedProgressSpeed: z.number().nullable(),
  fishWeightBonus: z.number().nullable(),
  disturbance: z.number().nullable(),
  lineDistance: z.number().nullable(),
  specialStats: z.array(z.string()),
});

export const FishingRodSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  tagline: z.string().min(1),
  shortDescription: z.string().min(10),
  category: z.enum(["Endgame", "Beginner / Versatile", "Wish Archive", "Progression"]),
  tags: z.array(
    z.enum([
      "best-to-wish",
      "endgame",
      "beginner",
      "limited",
      "event",
      "quest",
      "high-money",
      "high-luck",
      "best-passive",
      "best-overall",
    ])
  ),
  levelRequirement: z.number().min(0),
  levelNote: z.string().min(1),
  wishStatus: z.enum([
    "Eligible — Wish of the Sky",
    "Unobtainable — Seasonal Event",
    "Permanent Quest",
    "Level Milestone",
  ]),
  wishTier: z.enum(["S+", "S", "A", "B", "C", "D"]),
  wishPriority: z.number().int().min(1),
  distinctionBadges: z.array(z.string()),
  acquisition: z.object({
    method: z.string().min(1),
    npc: z.string().min(1),
    location: z.string().min(1),
    cost: z.string().min(1),
    weather: z.string().min(1),
    timeOfDay: z.string().min(1),
    materials: z.array(z.string()),
    questSummary: z.string().min(1),
    wishRequirements: z.string().min(1),
    verificationStatus: VerificationStatusSchema,
  }),
  image: z.object({
    localPath: z.string().startsWith("/images/rods/"),
    sourceUrl: z.string().url(),
    sourcePageUrl: z.string().url(),
    attribution: z.string().min(1),
    dateRetrieved: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    verified: z.boolean(),
  }),
  gallery: z.array(
    z.object({
      type: z.enum(["model", "ui", "passive", "effect"]),
      caption: z.string().min(1),
      localPath: z.string().startsWith("/images/"),
      sourceUrl: z.string().url(),
      attribution: z.string().min(1),
      dateRetrieved: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    })
  ),
  videos: z.array(RodVideoSchema).min(1),
  stats: RodStatsSchema,
  passive: z.object({
    summary: z.string().min(1),
    hasMovementSlash: z.boolean(),
    hasTimedSlash: z.boolean(),
    losesExternalSlashOnMiss: z.boolean().optional(),
    mechanics: z
      .array(
        z.object({
          name: z.string().min(1),
          trigger: z.string().min(1),
          chance: z.string().min(1),
          effect: z.string().min(1),
          verificationStatus: VerificationStatusSchema,
          note: z.string().optional(),
        })
      )
      .min(1),
    mastery: z
      .object({
        levelRequired: z.number(),
        grandReward: z.string(),
        enhancements: z.array(z.string()),
      })
      .optional(),
    discrepancyNotes: z.array(
      z.object({
        field: z.string(),
        previousClaim: z.string(),
        verifiedFinding: z.string(),
        status: VerificationStatusSchema,
        impact: z.string(),
      })
    ),
  }),
  mutations: z.array(
    z.object({
      name: z.string().min(1),
      chancePercent: z.number().min(0).max(100),
      multiplier: z.number(),
      priority: z.number().int(),
      condition: z.string().optional(),
      verificationStatus: VerificationStatusSchema,
    })
  ),
  baseMutationEV: z.number().nullable(),
  effectiveEVNote: z.string(),
  enchantRecommendations: z.object({
    relicInvestmentPriority: z.number().min(0).max(10).nullable(),
    bestOverall: z.object({
      label: z.string(),
      primary: z.string(),
      secondary: z.string().optional(),
      keeperbound: z.string().optional(),
      relicTiers: z.array(z.string()),
      rationale: z.string(),
    }),
    maxMoney: z.object({
      label: z.string(),
      primary: z.string(),
      secondary: z.string().optional(),
      keeperbound: z.string().optional(),
      relicTiers: z.array(z.string()),
      rationale: z.string(),
    }),
    bossComfort: z.object({
      label: z.string(),
      primary: z.string(),
      secondary: z.string().optional(),
      keeperbound: z.string().optional(),
      relicTiers: z.array(z.string()),
      rationale: z.string(),
    }),
    specialized: z.object({
      label: z.string(),
      primary: z.string(),
      secondary: z.string().optional(),
      keeperbound: z.string().optional(),
      relicTiers: z.array(z.string()),
      rationale: z.string(),
    }),
    budget: z.object({
      label: z.string(),
      primary: z.string(),
      secondary: z.string().optional(),
      keeperbound: z.string().optional(),
      relicTiers: z.array(z.string()),
      rationale: z.string(),
    }),
    antiTraps: z.array(
      z.object({
        enchants: z.array(z.string()).min(1),
        reason: z.string().min(1),
      })
    ),
  }),
  performance: z.object({
    overall: z.number().min(1).max(10),
    moneyMaking: z.number().min(1).max(10),
    bossFishing: z.number().min(1).max(10),
    mutationValue: z.number().min(1).max(10),
    afkPotential: z.number().min(1).max(10),
    bestiary: z.number().min(1).max(10),
    shinySparkling: z.number().min(1).max(10),
    beginnerFriendliness: z.number().min(1).max(10),
  }),
  ratings: z.object({
    criteria: z.object({
      overallPerformance: z.number().min(0).max(10),
      passiveStrength: z.number().min(0).max(10),
      moneyMaking: z.number().min(0).max(10),
      progressPerformance: z.number().min(0).max(10),
      versatility: z.number().min(0).max(10),
      longTermValue: z.number().min(0).max(10),
      accessibility: z.number().min(0).max(10),
    }),
    weightedScore: z.number().min(0).max(10),
    explanation: z.string().min(10),
  }),
  verdict: z.object({
    worthWishing: z.boolean(),
    wishDecision: z.enum([
      "Must Wish",
      "Highly Recommended",
      "Strong Pick",
      "Situational",
      "Obtain Directly",
    ]),
    prioritySummary: z.string().min(1),
    bestFor: z.string().min(1),
    strengths: z.array(z.string()).min(2),
    weaknesses: z.array(z.string()).min(1),
    alternatives: z.array(z.string()).min(1),
  }),
  sources: z.array(SourceReferenceSchema).min(1),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const EnchantmentSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: z.enum([
    "Regular",
    "Exalted",
    "Cosmic",
    "Twisted",
    "Guaranteed",
    "Sovereign",
    "Affix",
    "Event",
  ]),
  slot: z.enum([
    "Primary",
    "Secondary",
    "Keeperbound",
    "Affix-Twisted",
    "Affix-Quest",
    "Affix-Limited",
  ]),
  relicName: z.string().min(1),
  relicIcon: z.string().optional(),
  poolSize: z.number().int().positive().optional(),
  rollRateText: z.string().min(1),
  sovereignTier: z.enum(["Crown", "Might", "Spirit"]).optional(),
  keeperLevelRequired: z.number().int().optional(),
  effects: z.array(z.string()).min(1),
  stats: z.record(z.union([z.number(), z.literal("inf")])).default({}),
  mutationEffect: z
    .object({
      name: z.string(),
      chancePercent: z.number(),
      multiplier: z.number(),
      priority: z.number(),
      isDuplicate: z.boolean().optional(),
    })
    .optional(),
  specialMechanics: z.array(z.string()),
  freezesFish: z.boolean().optional(),
  isMovementSlash: z.boolean().optional(),
  bestOn: z.string().min(1),
  avoidWhen: z.string().min(1),
  verificationStatus: VerificationStatusSchema,
  sourceUrl: z.string().url(),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
