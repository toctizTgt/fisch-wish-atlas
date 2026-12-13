import { AlertTriangle, CheckCircle2, HelpCircle, ShieldCheck, Clock } from "lucide-react";
import type { VerificationStatus } from "@/types/rod";

const CONFIG: Record<
  VerificationStatus,
  { icon: typeof CheckCircle2; classes: string; label: string }
> = {
  Verified: {
    icon: CheckCircle2,
    classes:
      "border-[#287C78]/35 bg-[#287C78]/10 text-[#173F49] dark:text-[#7AD1CC]",
    label: "Verified",
  },
  "Cross-Checked": {
    icon: ShieldCheck,
    classes:
      "border-[#102A35]/30 bg-[#102A35]/8 text-[#102A35] dark:border-[#7AD1CC]/30 dark:bg-[#7AD1CC]/10 dark:text-[#CFE8E6]",
    label: "Cross-Checked",
  },
  "Needs In-game Testing": {
    icon: AlertTriangle,
    classes:
      "border-[#B99A62]/55 bg-[#B99A62]/15 text-[#6D562D] dark:text-[#E6CFA3]",
    label: "Needs In-game Testing",
  },
  Unverified: {
    icon: HelpCircle,
    classes: "border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--text-secondary)]",
    label: "Unverified",
  },
  Outdated: {
    icon: Clock,
    classes: "border-red-700/35 bg-red-900/10 text-red-800 dark:text-red-300",
    label: "Outdated",
  },
};

export function VerificationBadge({
  status,
  compact = false,
}: {
  status: VerificationStatus;
  compact?: boolean;
}) {
  const { icon: Icon, classes, label } = CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-xs border font-medium ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs"
      } ${classes}`}
    >
      <Icon className={compact ? "h-2.5 w-2.5" : "h-3 w-3"} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
