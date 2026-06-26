import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Image as ImageIcon, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { StatusBadge, statusLabel } from "@/components/StatusBadge";
import { ScreenshotPlaceholder } from "@/components/ScreenshotPlaceholder";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { mockScreenshots } from "@/lib/mockData";
import { formatDateVN } from "@/lib/utils";
import { PLATFORMS, STATUSES } from "@/lib/constants";
import type { Screenshot } from "@/lib/types";

export const Route = createFileRoute("/anh-chup")({
  head: () => ({ meta: [{ title: "Ảnh chụp màn hình — Sức Khỏe Tài Khoản" }] }),
  component: ScreenshotsPage,
});

function ScreenshotsPage() {
  const [platform, setPlatform] = useState("all");
  const [status, setStatus] = useState("all");
  const [date, setDate] = useState("");
  const [zoom, setZoom] = useState<Screenshot | null>(null);

  const filtered = useMemo(
    () =>
      mockScreenshots.filter((s) => {
        if (platform !== "all" && s.platform !== platform) return false;
        if (status !== "all" && s.status !== status) return false;
        if (date && !s.capturedAt.startsWith(date)) return false;
        return true;
      }),
    [platform, status, date],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ảnh chụp màn hình"
        description="Thư viện ảnh chụp được lưu sau mỗi lần kiểm tra."
      />

      <div className="rounded-xl border bg-card p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <Select value={platform} onValueChange={setPlatform}>
            <SelectTrigger>
              <SelectValue placeholder="Nền tảng" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả nền tảng</SelectItem>
              {PLATFORMS.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {statusLabel(s)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue placeholder="Nhóm" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả nhóm</SelectItem>
              {["Team Agency", "Shop chính", "Khách hàng A", "Khách hàng B"].map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="Chưa có ảnh chụp nào"
          description="Ảnh sẽ xuất hiện sau khi bạn chạy kiểm tra sức khỏe."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md"
            >
              <ScreenshotPlaceholder
                platform={s.platform}
                profileName={s.profileName}
                status={s.status}
                className="aspect-video"
              />
              <div className="space-y-2 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium">{s.profileName}</p>
                  <StatusBadge status={s.status} />
                </div>
                <p className="text-xs text-muted-foreground">
                  {s.platform} · {formatDateVN(s.capturedAt)}
                </p>
                <Button size="sm" variant="outline" className="w-full" onClick={() => setZoom(s)}>
                  <Maximize2 className="mr-2 h-3.5 w-3.5" /> Xem ảnh lớn
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={!!zoom} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="max-w-3xl">
          {zoom && (
            <>
              <DialogHeader>
                <DialogTitle>{zoom.profileName}</DialogTitle>
              </DialogHeader>
              <ScreenshotPlaceholder
                platform={zoom.platform}
                profileName={zoom.profileName}
                status={zoom.status}
                className="aspect-video"
              />
              <p className="text-xs text-muted-foreground">
                {zoom.platform} · {formatDateVN(zoom.capturedAt)}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
