import type { AccountStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const map: Record<AccountStatus, { label: string; cls: string; dot: string }> = {
  OK:          { label: "Hoạt động tốt", cls: "bg-success/10 text-success border-success/20", dot: "bg-success" },
  NEED_LOGIN:  { label: "Cần đăng nhập", cls: "bg-info/10 text-info border-info/20", dot: "bg-info" },
  WARNING:     { label: "Cảnh báo",      cls: "bg-warning/15 text-warning-foreground border-warning/30", dot: "bg-warning" },
  CHECKPOINT:  { label: "Checkpoint",    cls: "bg-destructive/10 text-destructive border-destructive/20", dot: "bg-destructive" },
  ERROR:       { label: "Lỗi",           cls: "bg-destructive/15 text-destructive border-destructive/30", dot: "bg-destructive" },
  UNKNOWN:     { label: "Chưa kiểm tra", cls: "bg-muted text-muted-foreground border-border", dot: "bg-muted-foreground" },
};

export function StatusBadge({ status, className }: { status: AccountStatus; className?: string }) {
  const m = map[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", m.cls, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", m.dot)} />
      {m.label}
    </span>
  );
}

export const statusLabel = (s: AccountStatus) => map[s].label;
