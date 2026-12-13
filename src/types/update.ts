import type { VerificationStatus } from "./rod";

export interface FischUpdateEntry {
  id: string;
  version: string;
  title: string;
  date: string;
  category: "Rod Balance" | "New Rods" | "Passive Adjustment" | "Wish System" | "Enchant / Meta" | "Event";
  summary: string;
  affectedRods: string[];
  highlights: string[];
  sourceName: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
}
