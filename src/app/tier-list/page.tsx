import type { Metadata } from "next";
import { FISHING_RODS } from "@/data/rods";
import { WishTierListClient } from "@/features/tier-list/WishTierListClient";
import { T } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Wish Tier List",
  description:
    "Interactive Roblox Fisch Wish Tier List (S+ to D) built on a transparent 7-criteria weighted scoring system with verified Wish requirements and video guides.",
};

export default function TierListPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-[var(--border)] pb-4">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A62]">
          <T
            en="Wish Intelligence · Version 2.0–2.13 Meta"
            vi="Phân tích Xếp hạng Wish · Meta Version 2.0–2.13"
          />
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          <T en="Fisch Wish Tier List" vi="Bảng Xếp Hạng Wish Tier List" />
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--text-secondary)]">
          <T
            en="Interactive Wish ranking separating limited Wish-of-the-Sky targets from permanent quest powerhouses. Click any rod to view verified Wish conditions, NPCs, costs, trade-offs, and showcase footage."
            vi="Bảng xếp hạng tương tác phân tách rõ nhóm Rod giới hạn thuộc Wish of the Sky và nhóm Rod cày Quest vĩnh viễn. Nhấn vào từng Rod để xem điều kiện Wish, NPC, chi phí, ưu/nhược điểm và video hướng dẫn."
          />
        </p>
      </header>

      <WishTierListClient rods={FISHING_RODS} />
    </div>
  );
}
