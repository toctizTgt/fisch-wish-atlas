import type { Lang } from "@/components/LanguageProvider";
import type { RodFilterTag, WishAvailabilityStatus, WishTier } from "@/types/rod";

export function tr(lang: Lang, en: string, vi: string): string {
  return lang === "vi" ? vi : en;
}

export const TIER_SUBTITLE_I18N: Record<WishTier, { en: string; vi: string }> = {
  "S+": { en: "Exceptional / Must Wish", vi: "Xuất sắc / Bắt buộc Wish" },
  S: { en: "Highly Recommended", vi: "Rất đáng chọn" },
  A: { en: "Excellent", vi: "Tốt / Đáng dùng" },
  B: { en: "Situational", vi: "Tùy tình huống" },
  C: { en: "Low Priority", vi: "Ưu tiên thấp" },
  D: { en: "Not Recommended", vi: "Không khuyến nghị" },
};

export const WISH_DECISION_I18N: Record<string, { en: string; vi: string }> = {
  "Must Wish": { en: "Must Wish", vi: "Bắt buộc Wish" },
  "Highly Recommended": { en: "Highly Recommended", vi: "Rất đáng Wish" },
  "Strong Pick": { en: "Strong Pick", vi: "Lựa chọn mạnh" },
  Situational: { en: "Situational", vi: "Tùy tình huống" },
  "Obtain Directly": { en: "Obtain Directly", vi: "Cày trực tiếp (Không Wish)" },
};

export const WISH_STATUS_I18N: Record<WishAvailabilityStatus, { en: string; vi: string }> = {
  "Eligible — Wish of the Sky": {
    en: "Eligible — Wish of the Sky",
    vi: "Hợp lệ — Wish of the Sky",
  },
  "Unobtainable — Seasonal Event": {
    en: "Unobtainable — Seasonal Event",
    vi: "Đã hết hạn — Sự kiện mùa",
  },
  "Permanent Quest": {
    en: "Permanent Quest",
    vi: "Quest vĩnh viễn",
  },
  "Level Milestone": {
    en: "Level Milestone",
    vi: "Mốc Level 1000 miễn phí",
  },
};

export const FILTER_TAG_I18N: Record<"all" | RodFilterTag, { en: string; vi: string }> = {
  all: { en: "All Rods", vi: "Tất cả Rod" },
  "best-to-wish": { en: "Best to Wish", vi: "Đáng Wish nhất" },
  endgame: { en: "Endgame", vi: "Endgame" },
  beginner: { en: "Beginner", vi: "Tân thủ / Lv 0" },
  limited: { en: "Limited", vi: "Limited" },
  event: { en: "Event", vi: "Sự kiện" },
  quest: { en: "Quest", vi: "Nhiệm vụ (Quest)" },
  "high-money": { en: "High Money Making", vi: "Kiếm tiền cao" },
  "high-luck": { en: "High Luck", vi: "Luck cao" },
  "best-passive": { en: "Best Passive", vi: "Passive mạnh nhất" },
  "best-overall": { en: "Best Overall", vi: "Mạnh toàn diện" },
};

export const ROLE_I18N: Record<string, { roleVi: string; reasonVi: string }> = {
  "Strongest Overall Rod": {
    roleVi: "Rod Mạnh Nhất Toàn Diện",
    reasonVi:
      "Điểm tổng hợp cao nhất (9.53/10): +16% Forced PS (#1 diệt Scylla), 200 Durability mọi hồ, +65% Fish Weight và EV 10.44x kèm Lost Souls.",
  },
  "Best Rod to Wish (#1 Limited)": {
    roleVi: "Rod Đáng Wish Nhất (#1 Limited)",
    reasonVi:
      "Trần sức mạnh cao nhất nhóm Wish of the Sky: 390% Luck, Lure vô hạn, 50% nhân đôi cá (TB 10.08x), hợp Cryogenic và Mastery +200 Durability.",
  },
  "Best Money Making EV": {
    roleVi: "Rod Kiếm Tiền EV Cao Nhất",
    reasonVi:
      "EV đột biến gốc #1 game (8.89x Mastery, Priority +1 Rhythmic 11x & Soultorn 8.5x) kèm 35% Ghost tặng cá Legendary+ nặng 1.85x.",
  },
  "Most Versatile Lv 0 Rod": {
    roleVi: "Rod Lv 0 Đa Dụng Nhất",
    reasonVi:
      "Dùng từ Lv 0, 200 Durability mọi hồ, +5 Disturbance (#1 gọi Hunt Boss), 300% Lure, 310% Luck, +10% Forced PS và BiS 0 RNG (Empyrean + Crested).",
  },
};

export const CRITERIA_I18N: Record<string, { labelVi: string; descVi: string }> = {
  overallPerformance: {
    labelVi: "Hiệu năng Tổng thể",
    descVi: "Độ ổn định khi kéo cá, trần chỉ số, cân bằng Control/Resilience và khả năng câu đa địa hình.",
  },
  passiveStrength: {
    labelVi: "Sức mạnh Passive",
    descVi: "Tác động thực chiến của Slash, nhân đôi cá, Souls, Parry, Flurry of Stars, Eye hoặc Crows.",
  },
  moneyMaking: {
    labelVi: "Khả năng Kiếm tiền",
    descVi: "Thu nhập C$/giờ bền vững kết hợp giữa EV đột biến, Fish Weight gốc và tốc độ ra cá.",
  },
  progressPerformance: {
    labelVi: "Tốc độ Kéo (Progress)",
    descVi: "Progress Speed, Forced Progress Speed và khả năng xuyên Boss khóa tốc độ như Scylla -95%.",
  },
  versatility: {
    labelVi: "Độ Đa dụng",
    descVi: "Độ bền câu Lava/Brine/Noxious, gọi Hunt (Disturbance), săn Shiny/Sparkling, XP và Bestiary.",
  },
  longTermValue: {
    labelVi: "Giá trị Dài hạn",
    descVi: "Độ bền vững qua các bản cập nhật, sức mạnh Mastery và độ hiếm khi đầu tư slot Wish.",
  },
  accessibility: {
    labelVi: "Độ Dễ Tiếp cận",
    descVi: "Yêu cầu Level (Lv 0 hay Lv 1000), độ dễ làm quen và chi phí Relic để phát huy sức mạnh.",
  },
};
