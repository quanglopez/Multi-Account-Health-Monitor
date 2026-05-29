import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { StatusBadge } from "@/components/StatusBadge";
import { ScreenshotPlaceholder } from "@/components/ScreenshotPlaceholder";
import { mockHealthChecks } from "@/lib/mockData";
import type { HealthCheck } from "@/lib/types";

export const Route = createFileRoute("/kiem-tra")({
  head: () => ({ meta: [{ title: "Kiểm tra sức khỏe — Sức Khỏe Tài Khoản" }] }),
  component: HealthChecksPage,
});

function HealthChecksPage() {
  const [detail, setDetail] = useState<HealthCheck | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Kiểm tra sức khỏe</h1>
        <p className="text-sm text-muted-foreground">Lịch sử các lần kiểm tra tự động đối với từng hồ sơ.</p>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Thời gian</th>
                <th className="px-4 py-3 text-left">Hồ sơ</th>
                <th className="px-4 py-3 text-left">Nền tảng</th>
                <th className="px-4 py-3 text-left">Trạng thái</th>
                <th className="px-4 py-3 text-left">Thời lượng</th>
                <th className="px-4 py-3 text-left">Tín hiệu phát hiện</th>
                <th className="px-4 py-3 text-left">Lỗi</th>
                <th className="px-4 py-3 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {mockHealthChecks.map((h) => (
                <tr key={h.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 text-muted-foreground">{new Date(h.checkedAt).toLocaleString("vi-VN")}</td>
                  <td className="px-4 py-3 font-medium">{h.profileName}</td>
                  <td className="px-4 py-3">{h.platform}</td>
                  <td className="px-4 py-3"><StatusBadge status={h.status} /></td>
                  <td className="px-4 py-3 text-muted-foreground">{(h.durationMs / 1000).toFixed(1)}s</td>
                  <td className="px-4 py-3 text-muted-foreground">{h.signals.join(", ")}</td>
                  <td className="px-4 py-3 text-destructive">{h.error || "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <Button size="sm" variant="outline" onClick={() => setDetail(h)}>
                      <Eye className="mr-1.5 h-3.5 w-3.5" /> Xem chi tiết
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-3xl">
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle>Chi tiết kiểm tra — {detail.profileName}</DialogTitle>
                <DialogDescription>ID AdsPower: ads_{detail.profileId.replace("p_", "")} · {detail.platform}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 md:grid-cols-2">
                <ScreenshotPlaceholder platform={detail.platform} profileName={detail.profileName} status={detail.status} className="aspect-video" />
                <div className="space-y-2 text-sm">
                  <Row k="Trạng thái cuối" v={<StatusBadge status={detail.status} />} />
                  <Row k="URL cuối cùng" v={<span className="font-mono text-xs break-all">{detail.finalUrl}</span>} />
                  <Row k="Tiêu đề trang" v={detail.pageTitle} />
                  <Row k="Thời lượng" v={`${(detail.durationMs / 1000).toFixed(1)}s`} />
                  <Row k="Tín hiệu" v={detail.signals.join(", ")} />
                  {detail.error && <Row k="Lỗi" v={<span className="text-destructive">{detail.error}</span>} />}
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-sm font-semibold">Dòng thời gian log</h4>
                <ol className="space-y-2 border-l-2 border-border pl-4">
                  {detail.logs.map((l, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-primary" />
                      <p className="text-xs font-mono text-muted-foreground">{l.time}</p>
                      <p className="text-sm">{l.message}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b py-1.5 last:border-b-0">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-right">{v}</span>
    </div>
  );
}
