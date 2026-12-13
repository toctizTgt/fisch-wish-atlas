import Link from "next/link";
import { assetUrl } from "@/lib/assets";
import {
  ArrowRight,
  Award,
  BookOpen,
  Coins,
  Compass,
  Film,
  Shield,
  Sparkles,
  Trophy,
  TrendingUp,
} from "lucide-react";
import { FISHING_RODS, ROLE_DISTINCTIONS, getFeaturedRods, getRodBySlug } from "@/data/rods";
import { FISCH_UPDATES } from "@/data/updates";
import { TIER_DEFINITIONS } from "@/lib/scoring";
import { VerificationBadge } from "@/components/VerificationBadge";
import { HomeSearchBar } from "@/features/home/HomeSearchBar";
import { T } from "@/components/LanguageProvider";

const QUICK_NAV = [
  {
    title: "Best Rods to Wish",
    desc: "Ranked S+ to D across 7 weighted criteria",
    href: "/tier-list",
    icon: Trophy,
  },
  {
    title: "Endgame Rods",
    desc: "Lv 1000 & late-game boss slayers",
    href: "/rods?tag=endgame",
    icon: Award,
  },
  {
    title: "Beginner Friendly",
    desc: "Lv 0 permanent & accessible picks",
    href: "/rods?tag=beginner",
    icon: Shield,
  },
  {
    title: "Money Making",
    desc: "Highest EV mutations & Souls scaling",
    href: "/rods?tag=high-money",
    icon: Coins,
  },
  {
    title: "Rod Showcase",
    desc: "Real models, UI GIFs & 48 verified videos",
    href: "/rods?sort=highest-rating",
    icon: Film,
  },
  {
    title: "Enchant Guide",
    desc: "Dual-Slot & Keeperbound Builder + Anti-Trap",
    href: "/enchants",
    icon: Sparkles,
  },
];

export default function HomePage() {
  const featured = getFeaturedRods();
  const heroRod = getRodBySlug("castbound") ?? FISHING_RODS[0];
  const secondaryHeroRod = getRodBySlug("black-fairy") ?? FISHING_RODS[1];

  return (
    <div className="space-y-12">
      {/* Compact Editorial Hero */}
      <section className="grid items-center gap-8 border-b border-[var(--border)] pb-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 border-l-2 border-[#B99A62] pl-2.5 text-xs font-semibold tracking-wider uppercase text-[var(--text-secondary)]">
            <span>Roblox Fisch · Field Reference v2.0–2.13</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--navy)] sm:text-4xl">
            FISCH WISH ATLAS
          </h1>
          <p className="font-display text-lg font-semibold text-[#173F49] dark:text-[#7AD1CC]">
            Discover. Compare. Choose Your Next Rod.
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            <T
              en="An independent fishing rod encyclopedia and wish intelligence platform for Roblox Fisch. Every stat, passive, mutation EV, Wish eligibility rule, and enchant build is cross-checked against Official Fisch Wiki revisions and real showcase footage."
              vi="Nền tảng bách khoa toàn thư và cẩm nang lựa chọn Fishing Rod đáng Wish nhất trong Roblox Fisch. Mọi chỉ số, Passive, EV đột biến, điều kiện Wish và build Enchant đều được đối chiếu trực tiếp từ Official Fisch Wiki và video thực tế."
            />
          </p>

          <div className="pt-1">
            <HomeSearchBar rods={FISHING_RODS} />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/rods"
              className="inline-flex items-center gap-2 rounded-sm bg-[#102A35] px-4 py-2.5 text-sm font-semibold text-[#F5F4EF] transition-colors hover:bg-[#173F49] dark:bg-[#287C78] dark:hover:bg-[#31908b]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <T en="Explore Rods" vi="Khám phá Rod" />
            </Link>
            <Link
              href="/tier-list"
              className="inline-flex items-center gap-2 rounded-sm border border-[#102A35] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[#102A35] transition-colors hover:bg-[var(--surface-subtle)] dark:border-[#7AD1CC]/50 dark:text-[#EDF1F0]"
            >
              <Trophy className="h-4 w-4 text-[#B99A62]" aria-hidden="true" />
              <T en="View Wish Tier List" vi="Xem Wish Tier List" />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[var(--teal)] hover:underline"
            >
              <T en="Compare up to 4 Rods" vi="So sánh tối đa 4 Rod" />
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Real Verified Specimen Plate */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-3 border border-[var(--border)] bg-[var(--surface)] p-3">
            {[
              { rod: heroRod, caption: "Plate 01 · #1 Limited Wish" },
              { rod: secondaryHeroRod, caption: "Plate 02 · #1 Overall Meta" },
            ].map(({ rod, caption }) => (
              <Link
                key={rod.slug}
                href={`/rods/${rod.slug}`}
                className="group flex flex-col justify-between border border-[var(--border)] bg-[var(--bg)] p-3 transition-colors hover:border-[var(--teal)]"
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                  <span className="truncate">{caption}</span>
                  <span className="tabular-nums rounded-xs bg-[#102A35] px-1.5 py-0.5 text-[10px] font-bold text-[#E6CFA3]">
                    {rod.wishTier}
                  </span>
                </div>
                <div className="my-3 flex h-32 items-center justify-center bg-[#102A35]/[0.04] p-2 dark:bg-[#0A1820]/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl(rod.image.localPath)}
                    alt={`${rod.name} official Roblox Fisch rod model`}
                    className="max-h-28 w-auto object-contain"
                  />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[var(--navy)] group-hover:text-[var(--teal)]">
                    {rod.name}
                  </div>
                  <div className="tabular-nums mt-0.5 text-xs text-[var(--text-secondary)]">
                    Luck {rod.stats.luck}% · Score {rod.ratings.weightedScore.toFixed(2)}/10
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-2 text-right text-[11px] text-[var(--text-secondary)]">
            Specimen artwork: Official Fisch Wiki (CC BY-SA 4.0) · Verified 2026-12-13
          </p>
        </div>
      </section>

      {/* Role Distinctions — Clarifying Strongest vs Most Wish-Worthy vs Best Money vs Most Versatile */}
      <section aria-labelledby="distinctions-heading">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2
              id="distinctions-heading"
              className="font-display text-lg font-bold text-[var(--navy)]"
            >
              <T
                en="Atlas Role Leaders — Not Always the Same Rod"
                vi="Phân biệt Vai trò Đầu bảng — Không phải lúc nào cũng là 1 Rod"
              />
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              <T
                en="Distinguishing peak raw power, limited Wish priority, money-making EV, and Lv 0 versatility."
                vi="Phân biệt rõ Rod mạnh nhất, đáng Wish nhất, kiếm tiền EV cao nhất và đa dụng Lv 0 nhất."
              />
            </p>
          </div>
          <Link
            href="/tier-list"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--teal)] hover:underline"
          >
            <T en="See scoring weights" vi="Xem trọng số chấm điểm" />
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {ROLE_DISTINCTIONS.map((item) => {
            const rod = getRodBySlug(item.rodSlug);
            if (!rod) return null;
            return (
              <Link
                key={item.role}
                href={`/rods/${rod.slug}`}
                className="group flex min-w-0 flex-col justify-between p-4 transition-colors hover:bg-[var(--surface-subtle)]/60"
              >
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-[#B99A62]">
                    {item.role}
                  </span>
                  <div className="mt-1.5 flex items-center gap-2.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetUrl(rod.image.localPath)}
                      alt={rod.name}
                      className="h-9 w-9 shrink-0 object-contain"
                    />
                    <div className="min-w-0">
                      <div className="font-display text-base font-bold text-[var(--navy)] group-hover:text-[var(--teal)]">
                        {rod.name}
                      </div>
                      <div className="tabular-nums text-xs text-[var(--text-secondary)]">
                        {rod.ratings.weightedScore.toFixed(2)}/10 · Lv {rod.levelRequirement}
                      </div>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.reason}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--teal)]">
                  <T en="Inspect rod" vi="Xem chi tiết" />
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Rods */}
      <section aria-labelledby="featured-heading">
        <div className="mb-4 flex items-end justify-between border-b border-[var(--border)] pb-3">
          <div>
            <h2
              id="featured-heading"
              className="font-display text-xl font-bold text-[var(--navy)]"
            >
              <T en="Featured Rods" vi="Các Rod Nổi bật" />
            </h2>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
              <T
                en="Highest-impact Endgame and Lv 0 specimens audited for Wish value, passives, and Relic ROI."
                vi="Những cây cần Endgame và Lv 0 có tác động lớn nhất, đã kiểm chứng giá trị Wish, Passive và hiệu suất Relic."
              />
            </p>
          </div>
          <Link
            href="/rods"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[var(--teal)] hover:underline"
          >
            <T en={`All ${FISHING_RODS.length} Rods`} vi={`Tất cả ${FISHING_RODS.length} Rod`} />
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((rod) => {
            const tierMeta = TIER_DEFINITIONS[rod.wishTier];
            return (
              <article
                key={rod.slug}
                className={`flex min-w-0 flex-col justify-between border border-[var(--border)] border-l-3 ${tierMeta.borderClass} bg-[var(--surface)] p-4`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block rounded-xs border px-1.5 py-0.5 text-[11px] font-bold ${tierMeta.badgeClass}`}
                        >
                          Tier {rod.wishTier}
                        </span>
                        <span className="text-xs font-medium text-[var(--text-secondary)]">
                          Lv {rod.levelRequirement}
                        </span>
                      </div>
                      <h3 className="font-display mt-1.5 text-lg font-bold text-[var(--navy)]">
                        <Link href={`/rods/${rod.slug}`} className="hover:text-[var(--teal)]">
                          {rod.name}
                        </Link>
                      </h3>
                      <p className="text-xs font-medium text-[var(--teal)]">{rod.wishStatus}</p>
                    </div>
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xs border border-[var(--border)] bg-[var(--bg)] p-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={assetUrl(rod.image.localPath)}
                        alt={rod.name}
                        loading="lazy"
                        className="max-h-13 w-auto object-contain"
                      />
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {rod.shortDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                  <div className="tabular-nums text-xs text-[var(--text-secondary)]">
                    <T en="Rating:" vi="Điểm:" />{" "}
                    <span className="font-bold text-[var(--navy)]">
                      {rod.ratings.weightedScore.toFixed(2)} / 10
                    </span>
                    <span className="mx-1.5 text-[var(--border-strong)]">|</span>
                    <span>{rod.verdict.wishDecision}</span>
                  </div>
                  <Link
                    href={`/rods/${rod.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#102A35] hover:text-[var(--teal)] dark:text-[#7AD1CC]"
                  >
                    <T en="View Details" vi="Chi tiết" />
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Navigation + Latest Verified Updates Editorial Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <div className="mb-3 flex items-center gap-2 border-b border-[var(--border)] pb-2">
            <Compass className="h-4 w-4 text-[#B99A62]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[var(--navy)]">
              <T en="Quick Navigation" vi="Điều hướng Nhanh" />
            </h2>
          </div>
          <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
            {QUICK_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[var(--surface-subtle)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--navy)] group-hover:text-[var(--teal)]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">{item.desc}</div>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--teal)]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[var(--teal)]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[var(--navy)]">
                <T en="Latest Verified Fisch Updates" vi="Cập nhật Fisch Mới nhất (Đã kiểm chứng)" />
              </h2>
            </div>
            <span className="text-xs text-[var(--text-secondary)]">
              <T en="Source: Fischipedia" vi="Nguồn: Fischipedia" />
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
            {FISCH_UPDATES.slice(0, 5).map((upd) => (
              <div key={upd.id} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="tabular-nums rounded-xs bg-[#102A35] px-1.5 py-0.5 text-[11px] font-bold text-[#E6CFA3]">
                      {upd.version}
                    </span>
                    <span className="text-xs font-semibold text-[var(--teal)]">{upd.category}</span>
                    <span className="tabular-nums text-xs text-[var(--text-secondary)]">
                      {upd.date}
                    </span>
                  </div>
                  <VerificationBadge status={upd.verificationStatus} compact />
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-[var(--navy)]">{upd.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {upd.summary}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {upd.affectedRods.slice(0, 4).map((slug) => {
                      const r = getRodBySlug(slug);
                      if (!r) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/rods/${slug}`}
                          className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-main)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                        >
                          {r.name}
                        </Link>
                      );
                    })}
                  </div>
                  <a
                    href={upd.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-medium text-[var(--teal)] hover:underline"
                  >
                    {upd.sourceName}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
