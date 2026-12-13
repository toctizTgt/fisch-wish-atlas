import { Suspense } from "react";
import type { Metadata } from "next";
import { FISHING_RODS } from "@/data/rods";
import { ENCHANTMENTS } from "@/data/enchants";
import { EnchantsClient } from "@/features/enchants/EnchantsClient";
import { T } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Enchant Database & Builder",
  description:
    "Interactive Roblox Fisch Enchant Builder supporting Dual-Slot and Keeperbound/Sovereign mechanics with wasted-stat detection, Hard Cap alerts, and Mutation Priority conflict checks.",
};

export default function EnchantsPage() {
  return (
    <div className="space-y-6">
      <header className="border-b border-[var(--border)] pb-4">
        <p className="text-xs font-semibold tracking-wider uppercase text-[#B99A62]">
          <T
            en="Dual-Slot & Keeperbound / Sovereign Architecture"
            vi="Kiến trúc Dual-Slot & Keeperbound / Sovereign"
          />
        </p>
        <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--navy)] sm:text-3xl">
          <T en="Enchant Database & Build Analyzer" vi="Thư viện Enchant & Bộ dựng Build" />
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[var(--text-secondary)]">
          <T
            en="Test Primary + Secondary or Keeperbound Sovereign + Pillar Affix builds on any rod. Automatically flags redundant Lure/Max Kg/Durability lines, Control Hard Caps (0.15 / 0.60), Mutation Priority overrides, and Cryogenic movement-slash conflicts."
            vi="Thử nghiệm cấu hình Primary + Secondary hoặc Keeperbound Sovereign + Pillar Affixes trên mọi cây cần. Tự động phát hiện chỉ số thừa (Lure/Max Kg/Durability), trần cứng Control (0.15 / 0.60), xung đột Mutation Priority và lỗi Cryogenic chặn Slash."
          />
        </p>
      </header>

      <Suspense
        fallback={
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-secondary)]">
            <T en="Loading enchant builder..." vi="Đang tải bộ dựng Enchant..." />
          </div>
        }
      >
        <EnchantsClient rods={FISHING_RODS} enchants={ENCHANTMENTS} />
      </Suspense>
    </div>
  );
}
