import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  LogIn,
  ShieldAlert,
  TrendingUp,
  XCircle,
  PlayCircle,
  RefreshCw,
} from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { mockProfiles, recentActivity } from "@/lib/mockData";
import { toast } from "sonner";
import { countByStatus, getProfilesNeedingHandling } from "@/lib/utils";
import type { AccountStatus } from "@/lib/types";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Tổng quan — Sức Khỏe Tài Khoản" }] }),
  component: OverviewPage,
});

function OverviewPage() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const total = mockProfiles.length;
  const ok = countByStatus(mockProfiles, "OK");
  const need = countByStatus(mockProfiles, "NEED_LOGIN");
  const warn = countByStatus(mockProfiles, "WARNING");
  const cp = countByStatus(mockProfiles, "CHECKPOINT");
  const err = countByStatus(mockProfiles, "ERROR");
  const stable = Math.round((ok / total) * 100);

  const needHandling = getProfilesNeedingHandling(mockProfiles).slice(0, 6);

  const distribution = [
    { key: "OK", label: "Hoạt động tốt", value: ok, color: "bg-success" },
    { key: "NEED_LOGIN", label: "Cần đăng nhập", value: need, color: "bg-info" },
    { key: "WARNING", label: "Cảnh báo", value: warn, color: "bg-warning" },
    { key: "CHECKPOINT", label: "Checkpoint", value: cp, color: "bg-destructive" },
    { key: "ERROR", label: "Lỗi", value: err, color: "bg-destructive/70" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tổng quan"
        description="Theo dõi, kiểm tra và báo cáo trạng thái nhiều tài khoản từ một dashboard duy nhất."
      >
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => toast.success("Đã đồng bộ hồ sơ từ AdsPower (mô phỏng)")}
          >
            <RefreshCw className="mr-2 h-4 w-4" /> Đồng bộ hồ sơ từ AdsPower
          </Button>
          <Button onClick={() => setConfirmOpen(true)}>
            <PlayCircle className="mr-2 h-4 w-4" /> Chạy kiểm tra ngay
          </Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Tổng hồ sơ" value={total} icon={Activity} />
        <StatCard label="Hoạt động tốt" value={ok} tone="success" icon={CheckCircle2} />
        <StatCard label="Cần đăng nhập" value={need} tone="info" icon={LogIn} />
        <StatCard label="Có cảnh báo" value={warn} tone="warning" icon={AlertTriangle} />
        <StatCard label="Checkpoint" value={cp} tone="danger" icon={ShieldAlert} />
        <StatCard label="Lỗi kiểm tra" value={err} tone="danger" icon={XCircle} />
        <StatCard
          label="Tỷ lệ ổn định"
          value={`${stable}%`}
          tone="success"
          icon={TrendingUp}
          hint="Trên tổng số hồ sơ"
        />
        <StatCard
          label="Lần kiểm tra gần nhất"
          value="2 phút trước"
          icon={Clock}
          hint="Tự động cập nhật"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="rounded-xl border bg-card p-5 lg:col-span-2">
          <h2 className="text-base font-semibold">Phân bổ trạng thái</h2>
          <p className="text-xs text-muted-foreground">Tỷ lệ các trạng thái hiện tại của hồ sơ.</p>
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-muted">
            {distribution.map((d) => (
              <div
                key={d.key}
                className={d.color}
                style={{ width: `${(d.value / total) * 100}%` }}
                title={`${d.label}: ${d.value}`}
              />
            ))}
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3">
            {distribution.map((d) => (
              <li
                key={d.key}
                className="flex items-center justify-between rounded-md border bg-background px-3 py-2 text-sm"
              >
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${d.color}`} />
                  {d.label}
                </span>
                <span className="font-semibold">{d.value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-base font-semibold">Hoạt động gần đây</h2>
          <ul className="mt-4 space-y-3">
            {recentActivity.map((a) => (
              <li
                key={a.id}
                className="flex items-start justify-between gap-3 border-b pb-3 last:border-b-0 last:pb-0"
              >
                <div>
                  <p className="text-sm text-foreground">{a.text}</p>
                  <p className="text-xs text-muted-foreground">{a.time}</p>
                </div>
                <StatusBadge status={a.status} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="text-base font-semibold">Hồ sơ cần xử lý</h2>
            <p className="text-xs text-muted-foreground">
              Ưu tiên xử lý các hồ sơ sau để khôi phục hoạt động.
            </p>
          </div>
        </div>
        <div className="divide-y">
          {needHandling.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">
                  {p.platform} · {p.group} · {p.proxyCountry}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={p.status} />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast("Đang mở hồ sơ trong AdsPower (mô phỏng)")}
                >
                  Mở hồ sơ
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Chạy kiểm tra hàng loạt?</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc muốn chạy kiểm tra cho toàn bộ {total} hồ sơ? Tác vụ sẽ chạy ngầm và bạn
              có thể theo dõi tiến độ ở trang Tác vụ.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => toast.success("Đã khởi tạo tác vụ kiểm tra hàng loạt")}
            >
              Chạy kiểm tra
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
