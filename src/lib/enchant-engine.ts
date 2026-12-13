import type { Enchantment } from "@/types/enchant";
import type { FishingRod } from "@/types/rod";

export type BuilderMode = "dual-slot" | "keeperbound";

export interface BuildWarning {
  severity: "critical" | "warning" | "info" | "synergy";
  category: "Wasted Stat" | "Mutation Conflict" | "Mechanic Conflict" | "Hard Cap" | "Lure Break" | "Synergy" | "Unverified";
  title: string;
  detail: string;
}

export interface StatDeltaRow {
  label: string;
  baseDisplay: string;
  deltaDisplay: string;
  resultDisplay: string;
  status: "improved" | "penalty" | "capped" | "wasted" | "neutral";
  note?: string;
}

export interface BuildEvaluation {
  mode: BuilderMode;
  activeEnchants: Enchantment[];
  statRows: StatDeltaRow[];
  warnings: BuildWarning[];
  grade: "S+" | "S" | "A" | "B" | "C" | "Trap";
  verdictTitle: string;
  verdictSummary: string;
  formulaDisclaimer: string;
}

function fmtNum(v: number, suffix = ""): string {
  const rounded = Math.round(v * 1000) / 1000;
  return `${rounded}${suffix}`;
}

export function evaluateEnchantBuild(params: {
  rod: FishingRod;
  mode: BuilderMode;
  primary?: Enchantment | null;
  secondary?: Enchantment | null;
  sovereign?: Enchantment | null;
  affixTwisted?: Enchantment | null;
  affixQuest?: Enchantment | null;
  powerLevel?: number; // 0 to 100 for Keeperbound
}): BuildEvaluation {
  const { rod, mode, primary, secondary, sovereign, affixTwisted, affixQuest } = params;
  const powerLevel = params.powerLevel ?? 100;
  // Verified Wiki rule: at 0% Power Level, Keeperbound effects are halved (including negative ones)
  const powerScale = mode === "keeperbound" && powerLevel <= 0 ? 0.5 : 1.0;

  const activeEnchants: Enchantment[] =
    mode === "dual-slot"
      ? [primary, secondary].filter((e): e is Enchantment => Boolean(e))
      : [sovereign, affixTwisted, affixQuest].filter((e): e is Enchantment => Boolean(e));

  const warnings: BuildWarning[] = [];

  if (mode === "keeperbound") {
    warnings.push({
      severity: "info",
      category: "Synergy",
      title: "Keeperbound Replaces Dual-Slot (Not Stacked)",
      detail:
        "Activating a Sovereign Enchantment temporarily disables Primary + Secondary slots without deleting them. Toggle back anytime via Keeper Warden.",
    });
    if (powerLevel <= 0) {
      warnings.push({
        severity: "critical",
        category: "Mechanic Conflict",
        title: "0% Power Level Penalty Active (50% Halved Effects)",
        detail:
          "Verified Fisch Wiki rule: when Keeperbound Power Level reaches 0%, all Sovereign & Affix effects are halved. Recharge with Enchant Relics at Keepers Altar or equip Relic Construct.",
      });
    }
  }

  // Sum modifiers
  let addLure = 0;
  let addLuck = 0;
  let addControl = 0;
  let addRes = 0;
  let addPS = 0;
  let addForcedPS = 0;
  let addTruePS = 0;
  let addWeight = 0;
  let addDur = 0;
  let addDist = 0;
  let addsInfKg = false;
  let addsFlatKg = 0;

  for (const e of activeEnchants) {
    const s = e.stats;
    if (typeof s.lureSpeed === "number") addLure += s.lureSpeed * powerScale;
    if (typeof s.luck === "number") addLuck += s.luck * powerScale;
    if (typeof s.control === "number") addControl += s.control * powerScale;
    if (typeof s.resilience === "number") addRes += s.resilience * powerScale;
    if (typeof s.progressSpeed === "number") addPS += s.progressSpeed * powerScale;
    if (typeof s.forcedProgressSpeed === "number") addForcedPS += s.forcedProgressSpeed * powerScale;
    if (typeof s.trueProgressSpeed === "number") addTruePS += s.trueProgressSpeed * powerScale;
    if (typeof s.fishWeight === "number") addWeight += s.fishWeight * powerScale;
    if (typeof s.durability === "number") addDur += s.durability * powerScale;
    if (typeof s.disturbance === "number") addDist += s.disturbance * powerScale;
    if (s.maxKg === "inf") addsInfKg = true;
    else if (typeof s.maxKg === "number") addsFlatKg += s.maxKg;
  }

  const statRows: StatDeltaRow[] = [];

  // 1. LURE SPEED CHECK
  const baseLure = rod.stats.lureSpeed;
  if (baseLure === "inf") {
    if (addLure > 0) {
      warnings.push({
        severity: "warning",
        category: "Wasted Stat",
        title: `Lure Speed (+${fmtNum(addLure)}%) is Redundant`,
        detail: `${rod.name} already has Infinite Lure Speed (0s Instant Catch). Positive Lure Speed lines provide zero benefit.`,
      });
    } else if (addLure < 0) {
      warnings.push({
        severity: "synergy",
        category: "Synergy",
        title: "Immune to Greed Lure Penalty",
        detail: `${rod.name} has Infinite Lure Speed, completely ignoring the ${fmtNum(addLure)}% Lure Speed penalty without needing Lure Bait.`,
      });
    }
    statRows.push({
      label: "Lure Speed",
      baseDisplay: "Infinity",
      deltaDisplay: addLure !== 0 ? `${addLure > 0 ? "+" : ""}${fmtNum(addLure)}%` : "0%",
      resultDisplay: "Infinity (0s Instant)",
      status: addLure > 0 ? "wasted" : "neutral",
      note: addLure > 0 ? "Already capped at 0s Instant Catch" : undefined,
    });
  } else {
    const newLure = baseLure + addLure;
    if (baseLure >= 100 && addLure > 0) {
      warnings.push({
        severity: "warning",
        category: "Wasted Stat",
        title: `Lure Speed (+${fmtNum(addLure)}%) Wasted Above 100%`,
        detail: `${rod.name} already has ${baseLure}% Lure Speed (Instant Catch 0s at 100%). Only choose enchants with +Lure if their secondary effects justify the slot.`,
      });
    }
    if (baseLure >= 100 && newLure < 100) {
      const baitNeeded = Math.ceil(100 - newLure);
      warnings.push({
        severity: "warning",
        category: "Lure Break",
        title: `Instant Catch Broken (${newLure}% Lure — Needs >= +${baitNeeded}% Lure Bait)`,
        detail: `Lure Speed dropped from ${baseLure}% to ${newLure}%. Equip a Bait providing at least +${baitNeeded}% Lure Speed to restore 0s Instant Catch.`,
      });
    }
    statRows.push({
      label: "Lure Speed",
      baseDisplay: `${baseLure}%`,
      deltaDisplay: addLure !== 0 ? `${addLure > 0 ? "+" : ""}${fmtNum(addLure)}%` : "0%",
      resultDisplay: `${fmtNum(newLure)}%${newLure >= 100 ? " (Instant)" : " (<100%)"}`,
      status: newLure < 100 && baseLure >= 100 ? "penalty" : addLure > 0 && baseLure >= 100 ? "wasted" : addLure > 0 ? "improved" : "neutral",
    });
  }

  // 2. CONTROL & HARD CAP CHECK
  const baseCtrl = rod.stats.control;
  const hardCap = rod.stats.controlHardCap ?? null;
  let rawCtrl = baseCtrl + addControl;
  let effCtrl = rawCtrl;
  let ctrlStatus: StatDeltaRow["status"] = addControl > 0 ? "improved" : addControl < 0 ? "penalty" : "neutral";
  let ctrlNote: string | undefined;

  if (hardCap !== null && addControl > 0 && rawCtrl > hardCap) {
    const allowedGain = Math.max(0, hardCap - baseCtrl);
    const wastedPct = Math.round(((addControl - allowedGain) / addControl) * 100);
    effCtrl = hardCap;
    ctrlStatus = "capped";
    ctrlNote = `Hard-capped at ${hardCap} (${wastedPct}% of +${fmtNum(addControl)} Control wasted)`;
    warnings.push({
      severity: wastedPct >= 50 ? "critical" : "warning",
      category: "Hard Cap",
      title: `Control Hard Cap Hit (${hardCap}) — ${wastedPct}% Control Wasted`,
      detail: `${rod.name} has a verified hard Control limit of ${hardCap} (${Math.round((0.3 + hardCap) * 100)}% bar). Adding +${fmtNum(addControl)} Control wastes ${wastedPct}% of the stat. Patch stability with Crested or Resilience instead.`,
    });
  }

  if (rod.slug === "nates-blade" && addControl > 0) {
    warnings.push({
      severity: "warning",
      category: "Wasted Stat",
      title: "Control Enchant Redundant on Nate's Blade",
      detail: "Nate's Blade automatically expands Control by +0.045 every 0.6s (reaching 100% bar after 9.6s). Investing a Primary slot into Control wastes huge DPS.",
    });
    ctrlStatus = "wasted";
  }

  // Negative Control / Night / Miss danger checks
  const hasNegCtrlEnchant = activeEnchants.some((e) => typeof e.stats.control === "number" && e.stats.control < 0);
  const worstBase = rod.stats.controlMin !== undefined && rod.stats.controlMin !== null ? rod.stats.controlMin : baseCtrl;
  if (addControl < 0 || (hasNegCtrlEnchant && worstBase <= -0.15)) {
    const worstResult = worstBase + addControl;
    const worstBarPct = Math.max(0, Math.round((0.3 + worstResult) * 100));
    if (worstResult <= -0.25) {
      warnings.push({
        severity: "critical",
        category: "Mechanic Conflict",
        title: `Catastrophic Bar Collapse (${fmtNum(worstResult)} Control = ${worstBarPct}% Bar)`,
        detail: `Applying ${fmtNum(addControl)} Control collapses ${rod.name}'s minimum bar to ${worstBarPct}% width! Avoid Tryhard, Fractured, and Twisted Affix here.`,
      });
    } else if (hasNegCtrlEnchant && worstBase <= -0.15) {
      warnings.push({
        severity: "warning",
        category: "Mechanic Conflict",
        title: `Counter-Productive Control Penalty on ${rod.name} (Min Floor ${fmtNum(worstResult)} = ${worstBarPct}% Bar)`,
        detail: `Using a -0.10 Control enchant (Tryhard / Fractured / Twisted) undoes half of your Control rescue on ${rod.name}'s low-bar state (${worstBase}). Swap to Sea Prince, Overclocked, or Crested instead.`,
      });
    } else if (rod.slug === "noiseform" || rod.slug === "black-fairy" || rod.slug === "omniscient-spinecaster") {
      warnings.push({
        severity: "critical",
        category: "Mechanic Conflict",
        title: `Dangerous Negative Control (${fmtNum(effCtrl)} Control = ${Math.round((0.3 + effCtrl) * 100)}% Bar)`,
        detail: `${rod.name} relies on Perfect Catch streaks or precision timing (Zones / Soul Judgement / Crown of Bones). A ${fmtNum(addControl)} Control penalty severely hurts real consistency.`,
      });
    } else if (baseCtrl >= 0.3 || rod.slug === "nates-blade") {
      warnings.push({
        severity: "synergy",
        category: "Synergy",
        title: "Cleanly Absorbs Negative Control Penalty",
        detail:
          rod.slug === "nates-blade"
            ? "Nate's Blade auto-expanding Control (+0.045/0.6s) recovers -0.10 Control in just 1.8 seconds!"
            : `${rod.name}'s wide base bar (${Math.round((0.3 + baseCtrl) * 100)}%) absorbs ${fmtNum(addControl)} Control while keeping a comfortable ${Math.round((0.3 + effCtrl) * 100)}% bar.`,
      });
    }
  }

  statRows.push({
    label: "Control (Bar Width)",
    baseDisplay: `${baseCtrl} (${Math.round((0.3 + baseCtrl) * 100)}%)`,
    deltaDisplay: addControl !== 0 ? `${addControl > 0 ? "+" : ""}${fmtNum(addControl)}` : "0",
    resultDisplay: `${fmtNum(effCtrl)} (${Math.max(0, Math.round((0.3 + effCtrl) * 100))}%)`,
    status: ctrlStatus,
    note: ctrlNote,
  });

  // 3. RESILIENCE CHECK
  if (rod.stats.resilience === "-inf") {
    if (addRes !== 0) {
      warnings.push({
        severity: "warning",
        category: "Wasted Stat",
        title: "Resilience Modifiers Have No Effect on -Infinity Resilience",
        detail: `${rod.name} has -Infinity Resilience; Resilience-boosting enchants make zero difference. Use Slash stuns (Piercing/Rage) or Control instead.`,
      });
    }
    statRows.push({
      label: "Resilience",
      baseDisplay: "-Infinity",
      deltaDisplay: addRes !== 0 ? `${addRes > 0 ? "+" : ""}${fmtNum(addRes)}%` : "0%",
      resultDisplay: "-Infinity (Unchanged)",
      status: addRes > 0 ? "wasted" : "neutral",
    });
  } else {
    const newRes = rod.stats.resilience + addRes;
    if (rod.stats.resilience >= 100 && addRes > 0) {
      warnings.push({
        severity: "warning",
        category: "Wasted Stat",
        title: `Resilience Already Saturated (${rod.stats.resilience}%)`,
        detail: `${rod.name} already starts at ${rod.stats.resilience}% Resilience. Dedicated Resilience enchants (Resilient, Mystical, Stonewake Crown) waste your slot in normal pools.`,
      });
    }
    statRows.push({
      label: "Resilience",
      baseDisplay: `${rod.stats.resilience}%`,
      deltaDisplay: addRes !== 0 ? `${addRes > 0 ? "+" : ""}${fmtNum(addRes)}%` : "0%",
      resultDisplay: `${fmtNum(newRes)}%`,
      status: rod.stats.resilience >= 100 && addRes > 0 ? "wasted" : addRes > 0 ? "improved" : addRes < 0 ? "penalty" : "neutral",
    });
  }

  // 4. LUCK
  statRows.push({
    label: "Luck",
    baseDisplay: `${rod.stats.luck}%`,
    deltaDisplay: addLuck !== 0 ? `${addLuck > 0 ? "+" : ""}${fmtNum(addLuck)}%` : "0%",
    resultDisplay: `${fmtNum(rod.stats.luck + addLuck)}%`,
    status: addLuck > 0 ? "improved" : addLuck < 0 ? "penalty" : "neutral",
  });

  // 5. PROGRESS SPEED, FORCED PS, TRUE PS
  const basePS = rod.stats.progressSpeed ?? 0;
  statRows.push({
    label: "Progress Speed",
    baseDisplay: rod.stats.progressSpeed !== null ? `+${rod.stats.progressSpeed}%` : "0% (Base)",
    deltaDisplay: addPS !== 0 ? `${addPS > 0 ? "+" : ""}${fmtNum(addPS)}%` : "0%",
    resultDisplay: `${basePS + addPS >= 0 ? "+" : ""}${fmtNum(basePS + addPS)}%`,
    status: addPS > 0 ? "improved" : addPS < 0 ? "penalty" : "neutral",
  });

  const baseForced = rod.stats.forcedProgressSpeed ?? 0;
  if (baseForced > 0 || addForcedPS > 0) {
    statRows.push({
      label: "Forced Progress Speed",
      baseDisplay: baseForced > 0 ? `+${baseForced}%` : "0%",
      deltaDisplay: addForcedPS > 0 ? `+${fmtNum(addForcedPS)}%` : "0%",
      resultDisplay: `+${fmtNum(baseForced + addForcedPS)}%`,
      status: addForcedPS > 0 ? "improved" : "neutral",
      note: baseForced + addForcedPS >= 15 ? "Bypasses Progress-Locked bosses (e.g. Scylla -95%)" : undefined,
    });
  }

  if (addTruePS > 0) {
    statRows.push({
      label: "True Progress Speed",
      baseDisplay: "0%",
      deltaDisplay: `+${fmtNum(addTruePS)}%`,
      resultDisplay: `+${fmtNum(addTruePS)}%`,
      status: "improved",
      note: "Effect on Progress-Locked fish is marked [Needs In-game Testing]",
    });
  }

  // 6. FISH WEIGHT (Additive Check & Diminishing Returns)
  const baseWt = rod.stats.fishWeightBonus ?? 0;
  if (baseWt > 0 || addWeight !== 0) {
    const baseMult = 1 + baseWt / 100;
    const newMult = 1 + (baseWt + addWeight) / 100;
    const netGainPct = Math.round(((newMult / baseMult) - 1) * 1000) / 10;
    if (baseWt >= 100 && addWeight >= 40) {
      warnings.push({
        severity: "info",
        category: "Wasted Stat",
        title: `Fish Weight Diminishing Returns (+${fmtNum(addWeight)}% = +${netGainPct}% Net)`,
        detail: `${rod.name} already has +${baseWt}% innate Fish Weight (${baseMult}x). Because standard Weight bonuses stack additively, +${fmtNum(addWeight)}% only yields +${netGainPct}% net weight gain.`,
      });
    }
    statRows.push({
      label: "Fish Weight Multiplier",
      baseDisplay: `${baseMult.toFixed(2)}x (+${baseWt}%)`,
      deltaDisplay: addWeight !== 0 ? `${addWeight > 0 ? "+" : ""}${fmtNum(addWeight)}%` : "0%",
      resultDisplay: `${newMult.toFixed(2)}x (${netGainPct >= 0 ? "+" : ""}${netGainPct}% net)`,
      status: addWeight > 0 ? "improved" : addWeight < 0 ? "penalty" : "neutral",
    });
  }

  // 7. MAX KG & DURABILITY REDUNDANCY
  if (rod.stats.maxKg === "inf" && (addsInfKg || addsFlatKg > 0)) {
    const kgHolders = activeEnchants.filter((e) => e.stats.maxKg !== undefined).map((e) => e.name);
    warnings.push({
      severity: "info",
      category: "Wasted Stat",
      title: `Max Kg Line Ignored on ${kgHolders.join(", ")}`,
      detail: `${rod.name} already has Infinite Max Kg. Only keep ${kgHolders.join(" / ")} if you want its other stats (e.g. Control, Progress Speed, or Durability).`,
    });
  }

  if (addDur > 0) {
    if (rod.stats.durability !== null && rod.stats.durability >= 200) {
      warnings.push({
        severity: "critical",
        category: "Wasted Stat",
        title: `Durability (+${addDur}) Completely Wasted`,
        detail: `${rod.name} already has ${rod.stats.durability} Durability (can fish Lava, Noxious, and Brine pools natively). Do not waste your slot on Invincible / Unshakeable!`,
      });
    } else if (rod.stats.durability === null) {
      warnings.push({
        severity: "info",
        category: "Unverified",
        title: "Base Durability Unconfirmed on Wiki",
        detail: `${rod.name} does not list a Durability stat on Official Fisch Wiki (default fallback 0). Verify in-game before spending an Invincible Relic.`,
      });
    } else {
      warnings.push({
        severity: "synergy",
        category: "Synergy",
        title: "Unlocks All Hazardous Liquid Pools",
        detail: `Raises Durability from ${rod.stats.durability} to ${rod.stats.durability + addDur}, unlocking Roslit Volcano, Scoria Reach, Toxic Grove, and Brine Pool.`,
      });
    }
    statRows.push({
      label: "Durability",
      baseDisplay: rod.stats.durability !== null ? `${rod.stats.durability}` : "Unknown (Fallback 0)",
      deltaDisplay: `+${fmtNum(addDur)}`,
      resultDisplay: rod.stats.durability !== null ? `${rod.stats.durability + addDur}` : `>= ${addDur}`,
      status: rod.stats.durability !== null && rod.stats.durability >= 200 ? "wasted" : "improved",
    });
  }

  // 8. MUTATION CONFLICT & PRIORITY DETECTION
  const innateTotalChance = rod.mutations.reduce((acc, m) => acc + m.chancePercent, 0);
  const minInnateMult = rod.mutations.length > 0 ? Math.min(...rod.mutations.map((m) => m.multiplier)) : 0;

  for (const e of activeEnchants) {
    const me = e.mutationEffect;
    if (!me) continue;
    if (me.isDuplicate) {
      warnings.push({
        severity: "synergy",
        category: "Synergy",
        title: `${e.name} Duplicate Pool Does Not Overwrite Innate Mutations`,
        detail: `${me.chancePercent}% duplicate ${me.name} (${me.multiplier}x) rolls on an independent bonus catch — zero conflict with ${rod.name}'s ${innateTotalChance}% innate mutations.`,
      });
      continue;
    }

    if (me.priority > 0 && me.multiplier < 1) {
      warnings.push({
        severity: "critical",
        category: "Mutation Conflict",
        title: `${e.name} (Priority +${me.priority}, ${me.multiplier}x) Destroys Innate Mutations!`,
        detail: `Under Fisch Mutation Priority rules, higher Priority always overrides lower Priority regardless of multiplier. ${me.name} overwrites high-value rod mutations and turns fish value negative!`,
      });
    } else if (innateTotalChance >= 100 && me.multiplier <= minInnateMult) {
      warnings.push({
        severity: "critical",
        category: "Mutation Conflict",
        title: `${e.name} (${me.multiplier}x) Clipped to 0% by Mutation Overflow`,
        detail: `${rod.name}'s innate mutations already total ${innateTotalChance}% (lowest ${minInnateMult}x). Because total chance exceeds 100%, Fisch clips the lowest-multiplier mutation (${me.name} ${me.multiplier}x) directly to 0% — zero EV gain!`,
      });
    } else if (rod.baseMutationEV !== null && me.multiplier < rod.baseMutationEV) {
      warnings.push({
        severity: "warning",
        category: "Mutation Conflict",
        title: `Weak Mutation Enchant (${me.name} ${me.multiplier}x vs ${rod.baseMutationEV}x Base EV)`,
        detail: `${rod.name} already averages ${rod.baseMutationEV}x from innate mutations. Spending your Primary slot on ${e.name} underperforms Empyrean, Greed, or Sea Overlord.`,
      });
    }
  }

  // 9. SPECIAL MECHANIC CONFLICTS (Cryogenic vs Movement Slash, Castbound External Slash loss)
  const hasFreeze = activeEnchants.some((e) => e.freezesFish);
  const hasExternalMovementSlash = activeEnchants.some((e) => e.isMovementSlash);

  if (hasFreeze && rod.passive.hasMovementSlash) {
    warnings.push({
      severity: "critical",
      category: "Mechanic Conflict",
      title: "Freeze Blocks Movement-Triggered Rod Slashes!",
      detail: `${rod.name}'s slashes trigger when the fish moves. Freezing the fish completely halts those movement slashes — swap Cryogenic for Crested (-30% movement speed without freezing).`,
    });
  } else if (hasFreeze && rod.passive.hasTimedSlash && !rod.passive.hasMovementSlash) {
    warnings.push({
      severity: "synergy",
      category: "Synergy",
      title: "Freeze + Timed Slash Synergy Verified",
      detail: `${rod.name}'s slashes trigger on a timer (not fish movement), so freezing the fish keeps Perfect Catch locked without stopping your slashes!`,
    });
  }

  if (hasFreeze && hasExternalMovementSlash) {
    warnings.push({
      severity: "warning",
      category: "Mechanic Conflict",
      title: "Anti-Synergy: Freeze Cancels Movement Slash Enchant",
      detail: "Freezing the fish stops movement-based slashes from Piercing, Rage, or Chaotic.",
    });
  }

  if (rod.passive.losesExternalSlashOnMiss && hasExternalMovementSlash) {
    warnings.push({
      severity: "critical",
      category: "Mechanic Conflict",
      title: "External Slashes Removed Upon Losing Perfect Catch",
      detail: `${rod.name} strips all external slash sources (Piercing/Rage/Chaotic) if the fish exits the bar once.`,
    });
  }

  if (rod.slug === "oppressor" && activeEnchants.some((e) => e.id === "crested")) {
    warnings.push({
      severity: "info",
      category: "Unverified",
      title: "Crested Anti-Slash Interaction [Needs In-game Testing]",
      detail: "Oppressor's auto-slash reduces Control by -0.005 per slash. Whether this triggers Crested Secondary's -30% -> -15% anti-slash reduction requires in-game verification.",
    });
  }

  // Grade calculation
  const criticalCount = warnings.filter((w) => w.severity === "critical").length;
  const warningCount = warnings.filter((w) => w.severity === "warning").length;
  const synergyCount = warnings.filter((w) => w.severity === "synergy").length;

  let grade: BuildEvaluation["grade"] = "A";
  let verdictTitle = "Viable Configuration";
  let verdictSummary =
    "Solid combination with manageable trade-offs. Review stat deltas and warnings below.";

  if (activeEnchants.length === 0) {
    grade = "C";
    verdictTitle = "Select Enchantments to Evaluate";
    verdictSummary = "Pick at least one enchantment above to simulate stat deltas, hard caps, and mutation conflicts.";
  } else if (criticalCount >= 1) {
    grade = "Trap";
    verdictTitle = "Anti-Trap Alert — Critical Conflict Detected";
    verdictSummary =
      "This combo triggers a severe mechanic conflict, hard-cap waste, mutation override, or bar collapse. Reconsider before spending Relics.";
  } else if (warningCount >= 2) {
    grade = "C";
    verdictTitle = "Suboptimal — Multiple Redundant Stats";
    verdictSummary =
      "Too many wasted stats or broken thresholds (such as Lure < 100%). Check the rod's recommended BiS or Budget builds.";
  } else if (
    (mode === "keeperbound" && sovereign?.id === "starforged-spirit" && powerLevel > 0 && warningCount === 0) ||
    (mode === "keeperbound" && sovereign?.id === "magnitude-might" && (rod.slug === "castbound" || rod.slug === "wingripper") && powerLevel > 0) ||
    (mode === "dual-slot" &&
      activeEnchants.length === 2 &&
      warningCount === 0 &&
      (primary?.id === "empyrean" || primary?.id === "greed" || primary?.id === "herculean" || primary?.id === "mystical"))
  ) {
    grade = synergyCount >= 1 || mode === "keeperbound" ? "S+" : "S";
    verdictTitle = grade === "S+" ? "Meta BiS Synergy" : "High-Efficiency Meta Build";
    verdictSummary =
      "Zero critical conflicts and high value per Relic invested. Matches current v2.08-2.13 Fischipedia & community meta standards.";
  } else if (warningCount === 1) {
    grade = "B";
    verdictTitle = "Workable with Caveat";
    verdictSummary =
      "Functional configuration, though one stat line is partially redundant or requires specific Bait compensation.";
  } else {
    grade = "A";
    verdictTitle = "Clean & Effective Build";
    verdictSummary =
      "No mechanic or mutation conflicts detected. Well-suited for progression or specialized farming.";
  }

  return {
    mode,
    activeEnchants,
    statRows,
    warnings,
    grade,
    verdictTitle,
    verdictSummary,
    formulaDisclaimer:
      "Stat totals show verified additive modifiers from Official Fisch Wiki (fischipedia.org). Unconfirmed hidden interactions (such as True Progress Speed on Progress-Locked fish or Empyrean clones proccing Souls) are explicitly flagged as [Needs In-game Testing] rather than presented as official formulas.",
  };
}
