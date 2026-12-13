import Link from "next/link";
import { assetUrl } from "@/lib/assets";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  GitCompare,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { FISHING_RODS, getRodBySlug } from "@/data/rods";
import { TIER_DEFINITIONS, WISH_CRITERIA_META } from "@/lib/scoring";
import { VerificationBadge } from "@/components/VerificationBadge";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { T } from "@/components/LanguageProvider";

export function generateStaticParams() {
  return FISHING_RODS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rod = getRodBySlug(slug);
  if (!rod) return { title: "Rod Not Found" };
  return {
    title: `${rod.name} — Stats, Passive, Enchants & Wish Verdict`,
    description: rod.shortDescription,
  };
}

function StatBar({
  label,
  display,
  percent,
  subtext,
  accent = "teal",
}: {
  label: string;
  display: string;
  percent: number | null;
  subtext?: string;
  accent?: "teal" | "gold" | "warn";
}) {
  const fillClass =
    accent === "gold"
      ? "bg-[#B99A62]"
      : accent === "warn"
      ? "bg-amber-600"
      : "bg-[#287C78]";
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--text-main)]">{label}</span>
        <span className="tabular-nums font-bold text-[var(--navy)]">{display}</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-xs bg-[var(--surface-subtle)]">
        {percent !== null ? (
          <div
            className={`h-full ${fillClass}`}
            style={{ width: `${Math.max(4, Math.min(100, percent))}%` }}
          />
        ) : (
          <div className="h-full w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,var(--border)_4px,var(--border)_8px)]" />
        )}
      </div>
      {subtext && <p className="text-[11px] leading-snug text-[var(--text-secondary)]">{subtext}</p>}
    </div>
  );
}

export default async function RodDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rod = getRodBySlug(slug);
  if (!rod) notFound();

  const tierMeta = TIER_DEFINITIONS[rod.wishTier];
  const perfEntries: { label: string; score: number }[] = [
    { label: "Overall Performance", score: rod.performance.overall },
    { label: "Money Making", score: rod.performance.moneyMaking },
    { label: "Boss Fishing", score: rod.performance.bossFishing },
    { label: "Mutation Value", score: rod.performance.mutationValue },
    { label: "AFK Potential", score: rod.performance.afkPotential },
    { label: "Bestiary", score: rod.performance.bestiary },
    { label: "Shiny / Sparkling", score: rod.performance.shinySparkling },
    { label: "Beginner Friendliness", score: rod.performance.beginnerFriendliness },
  ];

  const lurePct =
    rod.stats.lureSpeed === "inf" ? 100 : Math.min(100, (rod.stats.lureSpeed / 200) * 100);
  const luckPct = Math.min(100, (rod.stats.luck / 400) * 100);
  const ctrlPct = Math.max(5, Math.min(100, (0.3 + rod.stats.control) * 100));
  const resPct =
    rod.stats.resilience === "-inf" ? 4 : Math.max(4, Math.min(100, rod.stats.resilience));
  const durPct =
    rod.stats.durability === null ? null : Math.min(100, (rod.stats.durability / 200) * 100);
  const psPct =
    rod.stats.progressSpeed === null
      ? 0
      : Math.min(100, (rod.stats.progressSpeed / 180) * 100);

  return (
    <div className="space-y-10">
      {/* Breadcrumb & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3 text-xs">
        <Link
          href="/rods"
          className="inline-flex items-center gap-1.5 font-semibold text-[var(--teal)] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <T en="Back to Rod Database" vi="Quay lại Thư viện Rod" />
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/compare?rods=${rod.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xs border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 font-semibold text-[var(--text-main)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
            <T en="Compare This Rod" vi="So sánh Rod này" />
          </Link>
          <Link
            href={`/enchants?rod=${rod.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xs bg-[#102A35] px-2.5 py-1 font-semibold text-[#F5F4EF] hover:bg-[#173F49] dark:bg-[#287C78]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <T en="Open in Enchant Builder" vi="Mở trong Bộ dựng Enchant" />
          </Link>
        </div>
      </div>

      {/* SECTION 1: ROD IDENTITY */}
      <section className="grid grid-cols-1 gap-6 border border-[var(--border)] bg-[var(--surface)] p-5 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col items-center justify-center border border-[var(--border)] bg-[var(--bg)] p-6 lg:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl(rod.image.localPath)}
            alt={`${rod.name} official fishing rod model`}
            className="max-h-56 w-auto object-contain"
          />
          <p className="mt-4 text-center text-[11px] text-[var(--text-secondary)]">
            {rod.image.attribution} · Retrieved {rod.image.dateRetrieved}
          </p>
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-xs border px-2 py-0.5 text-xs font-bold ${tierMeta.badgeClass}`}>
              Wish Tier {rod.wishTier} — {tierMeta.subtitle}
            </span>
            <span className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-xs font-medium text-[var(--text-main)]">
              {rod.category}
            </span>
            <VerificationBadge status={rod.acquisition.verificationStatus} />
          </div>

          <div>
            <h1 className="font-display text-3xl font-extrabold text-[var(--navy)]">{rod.name}</h1>
            <p className="mt-1 text-sm font-semibold text-[var(--teal)]">{rod.tagline}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {rod.shortDescription}
            </p>
          </div>

          {rod.distinctionBadges.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {rod.distinctionBadges.map((b) => (
                <span
                  key={b}
                  className="rounded-xs border border-[#B99A62]/45 bg-[#B99A62]/10 px-2 py-0.5 text-xs font-semibold text-[#6D562D] dark:text-[#E6CFA3]"
                >
                  {b}
                </span>
              ))}
            </div>
          )}

          <dl className="grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="font-semibold uppercase text-[var(--text-secondary)]">Wish Status</dt>
              <dd className="mt-0.5 font-bold text-[var(--navy)]">{rod.wishStatus}</dd>
            </div>
            <div>
              <dt className="font-semibold uppercase text-[var(--text-secondary)]">Level Requirement</dt>
              <dd className="mt-0.5 font-bold text-[var(--navy)]">Level {rod.levelRequirement}</dd>
              <dd className="text-[11px] text-[var(--text-secondary)]">{rod.levelNote}</dd>
            </div>
            <div>
              <dt className="font-semibold uppercase text-[var(--text-secondary)]">Atlas Weighted Score</dt>
              <dd className="tabular-nums mt-0.5 text-base font-extrabold text-[var(--navy)]">
                {rod.ratings.weightedScore.toFixed(2)} / 10
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase text-[var(--text-secondary)]">Acquisition / NPC</dt>
              <dd className="mt-0.5 font-medium text-[var(--text-main)]">{rod.acquisition.npc}</dd>
              <dd className="text-[11px] text-[var(--text-secondary)]">{rod.acquisition.location}</dd>
            </div>
            <div>
              <dt className="font-semibold uppercase text-[var(--text-secondary)]">Cost / Conditions</dt>
              <dd className="mt-0.5 font-medium text-[var(--text-main)]">{rod.acquisition.cost}</dd>
              <dd className="text-[11px] text-[var(--text-secondary)]">
                {rod.acquisition.weather} · {rod.acquisition.timeOfDay}
              </dd>
            </div>
            <div>
              <dt className="font-semibold uppercase text-[var(--text-secondary)]">Wish Note</dt>
              <dd className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
                {rod.acquisition.wishRequirements}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Discrepancy Audit Callout (if present — e.g. Omniscient Spinecaster, Noiseform, Black Fairy) */}
      {rod.passive.discrepancyNotes.length > 0 && (
        <section className="border border-[#B99A62] bg-[#B99A62]/10 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#8F6F36] dark:text-[#E6CFA3]" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-[var(--navy)]">
                Data Verification Audit — Discrepancy Resolved / Flagged
              </h2>
              {rod.passive.discrepancyNotes.map((d) => (
                <div key={d.field} className="space-y-1 text-xs leading-relaxed">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[var(--navy)]">Field: {d.field}</span>
                    <VerificationBadge status={d.status} compact />
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    <strong>Older claim:</strong> {d.previousClaim}
                  </p>
                  <p className="text-[var(--text-main)]">
                    <strong>Verified finding:</strong> {d.verifiedFinding}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    <strong>Practical impact:</strong> {d.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2: ROD SHOWCASE (Gallery + Verified YouTube Videos) */}
      <section aria-labelledby="showcase-heading" className="space-y-4">
        <div className="border-b border-[var(--border)] pb-2">
          <h2 id="showcase-heading" className="font-display text-xl font-bold text-[var(--navy)]">
            2. Visual & Video Showcase
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Verified rod artwork, custom minigame UI/passive animations (where published on Wiki),
            and lazy-loaded YouTube gameplay/guide embeds.
          </p>
        </div>

        {rod.gallery.length > 1 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rod.gallery.map((item) => (
              <figure
                key={item.localPath}
                className="flex flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-3"
              >
                <div className="flex h-40 items-center justify-center bg-[var(--bg)] p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetUrl(item.localPath)}
                    alt={item.caption}
                    loading="lazy"
                    className="max-h-36 w-auto object-contain"
                  />
                </div>
                <figcaption className="mt-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--teal)]">
                    {item.type}
                  </span>
                  <p className="text-xs font-medium text-[var(--text-main)]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rod.videos.map((v) => (
            <YouTubeEmbed key={v.id} video={v} />
          ))}
        </div>
      </section>

      {/* SECTION 3: ROD STATS + SECTION 4: PASSIVE & MUTATION ANALYSIS */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <div className="border-b border-[var(--border)] pb-2">
            <h2 className="font-display text-xl font-bold text-[var(--navy)]">3. Verified Rod Stats</h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Direct Fischipedia RodInfobox values — unconfirmed fields are never defaulted blindly.
            </p>
          </div>

          <div className="space-y-4 border border-[var(--border)] bg-[var(--surface)] p-4">
            <StatBar
              label="Lure Speed"
              display={rod.stats.lureSpeed === "inf" ? "Infinity (0s Instant)" : `${rod.stats.lureSpeed}%`}
              percent={lurePct}
              subtext={
                rod.stats.lureSpeed === "inf" || rod.stats.lureSpeed >= 100
                  ? "Hits 0s Instant Catch threshold (>= 100%)."
                  : `Below 100% — needs +${100 - rod.stats.lureSpeed}% Lure Bait or Swift/Hasty.`
              }
            />
            <StatBar label="Luck" display={`${rod.stats.luck}%`} percent={luckPct} accent="gold" />
            <StatBar
              label="Control (Bar Width)"
              display={`${rod.stats.control} (${Math.round((0.3 + rod.stats.control) * 100)}% bar)`}
              percent={ctrlPct}
              subtext={rod.stats.controlNote}
              accent={rod.stats.control <= 0.05 ? "warn" : "teal"}
            />
            <StatBar
              label="Resilience"
              display={rod.stats.resilience === "-inf" ? "-Infinity" : `${rod.stats.resilience}%`}
              percent={resPct}
              accent={rod.stats.resilience === "-inf" || rod.stats.resilience < 25 ? "warn" : "teal"}
            />
            <StatBar
              label="Durability"
              display={
                rod.stats.durability !== null
                  ? `${rod.stats.durability}`
                  : "Unknown (Not listed on Wiki)"
              }
              percent={durPct}
              subtext={rod.stats.durabilityNote}
              accent={rod.stats.durability === null ? "warn" : "teal"}
            />
            <StatBar
              label="Innate Progress Speed"
              display={rod.stats.progressSpeed !== null ? `+${rod.stats.progressSpeed}%` : "0%"}
              percent={psPct}
              subtext={rod.stats.progressSpeedNote}
            />

            <dl className="tabular-nums grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-3 text-xs">
              <div>
                <dt className="text-[var(--text-secondary)]">Max Kg</dt>
                <dd className="font-bold text-[var(--navy)]">
                  {rod.stats.maxKg === "inf" ? "Infinity" : rod.stats.maxKg.toLocaleString()}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-secondary)]">Forced Progress Speed</dt>
                <dd className="font-bold text-[var(--navy)]">
                  {rod.stats.forcedProgressSpeed ? `+${rod.stats.forcedProgressSpeed}%` : "0%"}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-secondary)]">Innate Fish Weight</dt>
                <dd className="font-bold text-[var(--navy)]">
                  {rod.stats.fishWeightBonus ? `+${rod.stats.fishWeightBonus}%` : "0%"}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-secondary)]">Disturbance / Line Dist</dt>
                <dd className="font-bold text-[var(--navy)]">
                  {rod.stats.disturbance !== null ? `+${rod.stats.disturbance}` : "0"} ·{" "}
                  {rod.stats.lineDistance ?? "—"}m
                </dd>
              </div>
            </dl>

            {rod.stats.specialStats.length > 0 && (
              <div className="border-t border-[var(--border)] pt-3">
                <div className="text-[11px] font-bold uppercase text-[var(--text-secondary)]">
                  Special Attributes
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-[var(--text-main)]">
                  {rod.stats.specialStats.map((s) => (
                    <li key={s} className="flex items-start gap-1.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--teal)]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="border-b border-[var(--border)] pb-2">
            <h2 className="font-display text-xl font-bold text-[var(--navy)]">
              4. Passive & Mutation Analysis
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Verified mechanics separated clearly from interactions marked [Needs In-game Testing].
            </p>
          </div>

          <p className="border-l-2 border-[var(--teal)] bg-[var(--surface)] p-3.5 text-sm leading-relaxed text-[var(--text-main)]">
            {rod.passive.summary}
          </p>

          <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
            {rod.passive.mechanics.map((m) => (
              <div key={m.name} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--navy)]">{m.name}</h3>
                  <VerificationBadge status={m.verificationStatus} compact />
                </div>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
                  <span>
                    <strong>Trigger:</strong> {m.trigger}
                  </span>
                  <span>
                    <strong>Chance:</strong> {m.chance}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-main)]">{m.effect}</p>
                {m.note && (
                  <p className="mt-1.5 text-[11px] font-medium text-[#8F6F36] dark:text-[#E6CFA3]">
                    Note: {m.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Mutation Table */}
          <div className="overflow-x-auto border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                Innate Mutation Table
              </h3>
              <span className="tabular-nums text-xs font-bold text-[var(--teal)]">
                {rod.baseMutationEV !== null
                  ? `Base EV: ${rod.baseMutationEV.toFixed(2)}x`
                  : "Base EV: Cross-check required"}
              </span>
            </div>
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] text-[11px] uppercase text-[var(--text-secondary)]">
                  <th className="px-4 py-2">Mutation</th>
                  <th className="px-4 py-2">Chance</th>
                  <th className="px-4 py-2">Multiplier</th>
                  <th className="px-4 py-2">Priority</th>
                  <th className="px-4 py-2">Condition</th>
                </tr>
              </thead>
              <tbody className="tabular-nums divide-y divide-[var(--border)]">
                {rod.mutations.map((mut) => (
                  <tr key={mut.name}>
                    <td className="px-4 py-2 font-semibold text-[var(--navy)]">{mut.name}</td>
                    <td className="px-4 py-2">{mut.chancePercent}%</td>
                    <td className="px-4 py-2 font-bold text-[var(--teal)]">{mut.multiplier}x</td>
                    <td className="px-4 py-2">+{mut.priority}</td>
                    <td className="px-4 py-2 text-[var(--text-secondary)]">{mut.condition ?? "Always"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-[var(--border)] px-4 py-2 text-[11px] text-[var(--text-secondary)]">
              {rod.effectiveEVNote}
            </p>
          </div>

          {rod.passive.mastery && (
            <div className="border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                  Rod Mastery (Level {rod.passive.mastery.levelRequired})
                </h3>
                <span className="text-xs font-medium text-[#B99A62]">
                  Grand Reward: {rod.passive.mastery.grandReward}
                </span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[var(--text-main)]">
                {rod.passive.mastery.enhancements.map((enh) => (
                  <li key={enh} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                    <span>{enh}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5: PERFORMANCE ANALYSIS & WISH SCORE BREAKDOWN */}
      <section aria-labelledby="performance-heading" className="space-y-4">
        <div className="border-b border-[var(--border)] pb-2">
          <h2 id="performance-heading" className="font-display text-xl font-bold text-[var(--navy)]">
            5. Performance & Wish Score Breakdown
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">{rod.ratings.explanation}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 sm:grid-cols-2 lg:col-span-7">
            {perfEntries.map((p) => (
              <StatBar
                key={p.label}
                label={p.label}
                display={`${p.score.toFixed(1)} / 10`}
                percent={p.score * 10}
                accent={p.score >= 9 ? "gold" : "teal"}
              />
            ))}
          </div>

          <div className="border border-[var(--border)] bg-[var(--surface)] p-4 lg:col-span-5">
            <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--navy)]">
                7-Criteria Wish Weighting
              </h3>
              <span className="tabular-nums text-sm font-extrabold text-[var(--teal)]">
                {rod.ratings.weightedScore.toFixed(2)} / 10
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-xs">
              {WISH_CRITERIA_META.map((c) => {
                const val = rod.ratings.criteria[c.key];
                return (
                  <li key={c.key} className="flex items-center justify-between gap-2">
                    <span className="text-[var(--text-secondary)]">
                      {c.label} ({c.weightPercent}%)
                    </span>
                    <span className="tabular-nums font-bold text-[var(--navy)]">
                      {val.toFixed(1)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 6: ENCHANT RECOMMENDATIONS + ANTI-TRAP */}
      <section aria-labelledby="enchants-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border)] pb-2">
          <div>
            <h2 id="enchants-heading" className="font-display text-xl font-bold text-[var(--navy)]">
              6. Enchant Recommendations & Anti-Trap Warnings
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Covers both Dual-Slot (Primary + Secondary) and Keeperbound Endgame setups.
              {rod.enchantRecommendations.relicInvestmentPriority !== null && (
                <>
                  {" "}
                  Rare Relic Investment Priority:{" "}
                  <strong className="text-[var(--navy)]">
                    {rod.enchantRecommendations.relicInvestmentPriority.toFixed(1)}/10
                  </strong>
                  .
                </>
              )}
            </p>
          </div>
          <Link
            href={`/enchants?rod=${rod.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--teal)] hover:underline"
          >
            <span>Test custom combos in Enchant Builder</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            rod.enchantRecommendations.bestOverall,
            rod.enchantRecommendations.maxMoney,
            rod.enchantRecommendations.bossComfort,
            rod.enchantRecommendations.specialized,
            rod.enchantRecommendations.budget,
          ].map((b) => (
            <div
              key={b.label}
              className="flex flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#B99A62]">
                  {b.label}
                </div>
                <div className="mt-1.5 text-sm font-bold text-[var(--navy)]">
                  {b.primary}
                  {b.secondary ? ` + ${b.secondary}` : ""}
                </div>
                {b.keeperbound && (
                  <div className="mt-1 rounded-xs bg-[var(--surface-subtle)] px-2 py-1 text-xs text-[var(--text-main)]">
                    <strong>Keeperbound:</strong> {b.keeperbound}
                  </div>
                )}
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {b.rationale}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1 border-t border-[var(--border)] pt-2">
                {b.relicTiers.map((t) => (
                  <span
                    key={t}
                    className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]"
                  >
                    [{t}]
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Anti-Trap Box */}
          <div className="border border-red-800/35 bg-red-900/[0.04] p-4 dark:bg-red-950/25">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-800 dark:text-red-300">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Anti-Trap — Avoid These Enchants</span>
            </div>
            <ul className="mt-2.5 space-y-2 text-xs">
              {rod.enchantRecommendations.antiTraps.map((trap) => (
                <li key={trap.enchants.join("-")}>
                  <div className="font-bold text-[var(--navy)]">{trap.enchants.join(" / ")}</div>
                  <p className="text-[var(--text-secondary)]">{trap.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL VERDICT & SOURCES */}
      <section aria-labelledby="verdict-heading" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
            <h2 id="verdict-heading" className="font-display text-xl font-bold text-[var(--navy)]">
              7. Final Verdict — Should You Wish for {rod.name}?
            </h2>
            <span className={`rounded-xs border px-2.5 py-1 text-xs font-bold ${tierMeta.badgeClass}`}>
              {rod.verdict.wishDecision}
            </span>
          </div>

          <p className="text-sm font-semibold text-[var(--navy)]">{rod.verdict.prioritySummary}</p>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            <strong>Best suited for:</strong> {rod.verdict.bestFor}
          </p>

          <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--teal)]">
                Key Strengths
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-main)]">
                {rod.verdict.strengths.map((s) => (
                  <li key={s} className="flex items-start gap-1.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--teal)]" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-red-800 dark:text-red-300">
                Key Drawbacks
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-main)]">
                {rod.verdict.weaknesses.map((w) => (
                  <li key={w} className="flex items-start gap-1.5">
                    <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-[var(--border)] pt-3">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              Notable Alternatives:{" "}
            </span>
            <span className="inline-flex flex-wrap gap-1.5">
              {rod.verdict.alternatives.map((altName) => {
                const match = FISHING_RODS.find(
                  (r) => r.name.toLowerCase() === altName.toLowerCase()
                );
                return match ? (
                  <Link
                    key={altName}
                    href={`/rods/${match.slug}`}
                    className="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-xs font-semibold text-[var(--teal)] hover:border-[var(--teal)]"
                  >
                    {altName}
                  </Link>
                ) : (
                  <span
                    key={altName}
                    className="rounded-xs border border-[var(--border)] px-2 py-0.5 text-xs"
                  >
                    {altName}
                  </span>
                );
              })}
            </span>
          </div>
        </div>

        {/* Sources & Provenance */}
        <aside className="min-w-0 space-y-3 border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-4">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--navy)]">
            Verification & Sources
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Last verified: <strong className="text-[var(--text-main)]">{rod.lastVerified}</strong>
          </p>
          <ul className="divide-y divide-[var(--border)] text-xs">
            {rod.sources.map((src) => (
              <li key={src.url} className="py-2.5">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--teal)] hover:underline"
                >
                  <span>{src.name}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                  <span>Confidence: {src.confidence}</span>
                  <span>·</span>
                  <VerificationBadge status={src.status} compact />
                </div>
              </li>
            ))}
          </ul>
          <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
            Community wikis (Fischipedia) are independent community-maintained references and are
            not treated as official developer documentation unless corroborated by patch notes.
          </p>
        </aside>
      </section>
    </div>
  );
}
