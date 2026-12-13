import type { FishingRod } from "@/types/rod";
import { ENDGAME_RODS } from "./rods-endgame";
import { VERSATILE_RODS } from "./rods-versatile";
import { EXTENDED_RODS } from "./rods-extended";

export const FISHING_RODS: FishingRod[] = [
  ...VERSATILE_RODS,
  ...ENDGAME_RODS,
  ...EXTENDED_RODS,
].sort((a, b) => b.ratings.weightedScore - a.ratings.weightedScore);

export const ROD_BY_SLUG = new Map<string, FishingRod>(
  FISHING_RODS.map((r) => [r.slug, r])
);

export function getRodBySlug(slug: string): FishingRod | undefined {
  return ROD_BY_SLUG.get(slug);
}

export const FEATURED_ROD_SLUGS = [
  "black-fairy",
  "castbound",
  "noiseform",
  "oppressor",
  "astraeus-serenade",
  "chrysalis",
] as const;

export function getFeaturedRods(): FishingRod[] {
  return FEATURED_ROD_SLUGS.map((slug) => ROD_BY_SLUG.get(slug)).filter(
    (r): r is FishingRod => Boolean(r)
  );
}

export const ROLE_DISTINCTIONS = [
  {
    role: "Strongest Overall Rod",
    rodSlug: "black-fairy",
    reason:
      "Highest composite score (9.53/10): +16% Forced PS (#1 Scylla killer), 200 Durability, +65% Fish Weight, and 10.44x EV with Lost Souls.",
  },
  {
    role: "Best Rod to Wish (#1 Limited)",
    rodSlug: "castbound",
    reason:
      "Top Wish-of-the-Sky limited ceiling: 390% Luck, Infinite Lure, 50% dual-catch (10.08x avg), Cryogenic timed-slash synergy, and Mastery +200 Durability.",
  },
  {
    role: "Best Money Making EV",
    rodSlug: "noiseform",
    reason:
      "#1 innate mutation EV in Fisch (8.89x Mastery, Priority +1 Rhythmic 11x & Soultorn 8.5x) plus 35% Ghost Legendary+ 1.85x Weight catches.",
  },
  {
    role: "Most Versatile Lv 0 Rod",
    rodSlug: "oppressor",
    reason:
      "Lv 0 equip, 200 all-pool Durability, +5 Disturbance (#1 Hunt Spawner), 300% Lure, 310% Luck, +10% Forced PS, and zero-RNG Empyrean + Crested BiS.",
  },
] as const;
