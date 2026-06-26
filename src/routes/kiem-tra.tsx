import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { StatusBadge } from "@/components/StatusBadge";
import { ScreenshotPlaceholder } from "@/components/ScreenshotPlaceholder";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, TableHead, TableBody } from "@/components/DataTable";
import { KeyValueRow } from "@/components/KeyValueRow";
import { mockHealthChecks } from "@/lib/mockData";
import { formatDateVN } from "@/lib/utils";
import type { HealthCheck } from "@/lib/types";

export const Route = createFileRoute("/kiem-tra")({
  head: () => ({ meta: [{ title: "Kiểm tra sức khỏe — Sức Khỏe Tài Khoản" }] }),
  component: HealthChecksPage,
});

function HealthChecksPage() {
  const [detail, setDetail] = useState<HealthCheck | null>(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kiểm tra sức khỏe"
        description="Lịch sử các lần kiểm tra tự động đối với từng hồ sơ."
      />

      <DataTable minWidth="1000px">
        <TableHead>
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
        </TableHead>
        <TableBody>
          {mockHealthChecks.map((h) => (
            <tr key={h.id} className="hover:bg-muted/30">
              <td className="px-4 py-3 text-muted-foreground">{formatDateVN(h.checkedAt)}</td>
              <td className="px-4 py-3 font-medium">{h.profileName}</td>
              <td className="px-4 py-3">{h.platform}</td>
              <td className="px-4 py-3">
                <StatusBadge status={h.status} />
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {(h.durationMs / 1000).toFixed(1)}s
              </td>
              <td className="px-4 py-3 text-muted-foreground">{h.signals.join(", ")}</td>
              <td className="px-4 py-3 text-destructive">{h.error || "—"}</td>
              <td className="px-4 py-3 text-right">
                <Button size="sm" variant="outline" onClick={() => setDetail(h)}>
                  <Eye className="mr-1.5 h-3.5 w-3.5" /> Xem chi tiết
                </Button>
              </td>
            </tr>
          ))}
        </TableBody>
      </DataTable>

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-3xl">
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle>Chi tiết kiểm tra — {detail.profileName}</DialogTitle>
                <DialogDescription>
                  ID AdsPower: ads_{detail.profileId.replace("p_", "")} · {detail.platform}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 md:grid-cols-2">
                <ScreenshotPlaceholder
                  platform={detail.platform}
                  profileName={detail.profileName}
                  status={detail.status}
                  className="aspect-video"
                />
                <div className="space-y-2 text-sm">
                  <KeyValueRow
                    label="Trạng thái cuối"
                    value={<StatusBadge status={detail.status} />}
                  />
                  <KeyValueRow
                    label="URL cuối cùng"
                    value={<span className="font-mono text-xs break-all">{detail.finalUrl}</span>}
                  />
                  <KeyValueRow label="Tiêu đề trang" value={detail.pageTitle} />
                  <KeyValueRow
                    label="Thời lượng"
                    value={`${(detail.durationMs / 1000).toFixed(1)}s`}
                  />
                  <KeyValueRow label="Tín hiệu" value={detail.signals.join(", ")} />
                  {detail.error && (
                    <KeyValueRow
                      label="Lỗi"
                      value={<span className="text-destructive">{detail.error}</span>}
                    />
                  )}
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
