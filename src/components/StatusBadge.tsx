import { clsx } from "clsx";

type StatusType = "live" | "processing" | "completed" | "failed" | "paused";

const STATUS_CONFIG: Record<StatusType, { label: string; bg: string; fg: string; dot: string; dotClass?: string }> = {
  live:        { label: "LIVE",        bg: "#dbeafe", fg: "#1e3a8a", dot: "#60a5fa", dotClass: "animate-live-pulse" },
  processing:  { label: "XỬ LÝ",      bg: "#fef3c7", fg: "#92400e", dot: "#f59e0b", dotClass: "animate-spin-slow" },
  completed:   { label: "HOÀN THÀNH", bg: "#d1fae5", fg: "#065f46", dot: "#10b981" },
  failed:      { label: "THẤT BẠI",   bg: "#fee2e2", fg: "#991b1b", dot: "#ef4444" },
  paused:      { label: "TẠM DỪNG",   bg: "#f1f5f9", fg: "#475569", dot: "#94a3b8" },
};

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={clsx("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider", className)}
      style={{ backgroundColor: cfg.bg, color: cfg.fg }}
    >
      <span
        className={clsx("w-2 h-2 rounded-full", cfg.dotClass)}
        style={{ backgroundColor: cfg.dot }}
      />
      {cfg.label}
    </span>
  );
}
