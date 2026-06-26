import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, FileDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { mockProfiles, mockHealthChecks } from "@/lib/mockData";
import { toast } from "sonner";

export const Route = createFileRoute("/bao-cao")({
  head: () => ({ meta: [{ title: "Báo cáo — Sức Khỏe Tài Khoản" }] }),
  component: ReportsPage,
});

const suggestions: Record<string, string> = {
  NEED_LOGIN: "Cần đăng nhập lại thủ công",
  WARNING: "Kiểm tra cảnh báo bảo mật",
  CHECKPOINT: "Cần xác minh checkpoint trong AdsPower",
  ERROR: "Thử chạy lại kiểm tra sau",
};

const issues: Record<string, string> = {
  NEED_LOGIN: "Phát hiện form đăng nhập",
  WARNING: "Cảnh báo bảo mật hiển thị",
  CHECKPOINT: "Trang xác minh danh tính",
  ERROR: "Không tải được trang",
};

function ReportsPage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const totalChecks = mockHealthChecks.length;
  const okCount = mockHealthChecks.filter((h) => h.status === "OK").length;
  const successRate = totalChecks > 0 ? Math.round((okCount / totalChecks) * 100) : 0;

  const needHandling = mockProfiles.filter((p) => ["NEED_LOGIN","WARNING","CHECKPOINT","ERROR"].includes(p.status));
  const checkpointCount = mockProfiles.filter((p) => p.status === "CHECKPOINT").length;
  const errorCount = mockProfiles.filter((p) => p.status === "ERROR").length;

  const groupWarn: Record<string, number> = {};
  mockProfiles.forEach((p) => {
    if (p.status === "WARNING") groupWarn[p.group] = (groupWarn[p.group] || 0) + 1;
  });
  const topGroups = Object.entries(groupWarn).sort((a,b) => b[1]-a[1]).slice(0,4);

  const platErr: Record<string, number> = {};
  mockProfiles.forEach((p) => {
    if (p.status === "ERROR" || p.status === "CHECKPOINT") platErr[p.platform] = (platErr[p.platform] || 0) + 1;
  });
  const topPlatforms = Object.entries(platErr).sort((a,b) => b[1]-a[1]).slice(0,4);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Báo cáo</h1>
        <p className="text-sm text-muted-foreground">Tổng hợp kết quả kiểm tra theo thời gian.</p>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap gap-3">
          <div className="space-y-1.5"><Label className="text-xs">Từ ngày</Label><Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></div>
          <div className="space-y-1.5"><Label className="text-xs">Đến ngày</Label><Input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast.success("Đã xuất CSV")}><Download className="mr-2 h-4 w-4" /> Xuất CSV</Button>
          <Button variant="outline" onClick={() => toast.success("Đã xuất báo cáo PDF")}><FileText className="mr-2 h-4 w-4" /> Xuất báo cáo PDF</Button>
          <Button onClick={() => toast.success("Đã tải danh sách cần xử lý")}><FileDown className="mr-2 h-4 w-4" /> Tải danh sách cần xử lý</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <StatCard label="Tổng số lần kiểm tra" value={totalChecks} />
        <StatCard label="Tỷ lệ thành công" value={`${successRate}%`} tone="success" />
        <StatCard label="Hồ sơ cần xử lý" value={needHandling.length} tone="warning" />
        <StatCard label="Số checkpoint" value={checkpointCount} tone="danger" />
        <StatCard label="Số lỗi" value={errorCount} tone="danger" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-base font-semibold">Top nhóm có nhiều cảnh báo</h2>
          <ul className="mt-4 space-y-3">
            {topGroups.length === 0 && <li className="text-sm text-muted-foreground">Chưa có dữ liệu.</li>}
            {topGroups.map(([g, n]) => (
              <li key={g} className="flex items-center justify-between">
                <span className="text-sm">{g}</span>
                <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-xs font-medium text-warning-foreground">{n} cảnh báo</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-base font-semibold">Top nền tảng có nhiều lỗi</h2>
          <ul className="mt-4 space-y-3">
            {topPlatforms.length === 0 && <li className="text-sm text-muted-foreground">Chưa có dữ liệu.</li>}
            {topPlatforms.map(([p, n]) => (
              <li key={p} className="flex items-center justify-between">
                <span className="text-sm">{p}</span>
                <span className="rounded-full bg-destructive/15 px-2.5 py-0.5 text-xs font-medium text-destructive">{n} sự cố</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border bg-card">
        <div className="border-b px-5 py-4">
          <h2 className="text-base font-semibold">Hồ sơ cần xử lý</h2>
          <p className="text-xs text-muted-foreground">Danh sách các hồ sơ đang gặp vấn đề và gợi ý xử lý.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Tên hồ sơ</th>
                <th className="px-4 py-3 text-left">Nền tảng</th>
                <th className="px-4 py-3 text-left">Trạng thái</th>
                <th className="px-4 py-3 text-left">Lần kiểm tra cuối</th>
                <th className="px-4 py-3 text-left">Vấn đề phát hiện</th>
                <th className="px-4 py-3 text-left">Gợi ý xử lý</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {needHandling.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">{p.platform}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3 text-muted-foreground">{new Date(p.lastCheckedAt).toLocaleString("vi-VN")}</td>
                  <td className="px-4 py-3 text-muted-foreground">{issues[p.status] || "—"}</td>
                  <td className="px-4 py-3">{suggestions[p.status] || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
