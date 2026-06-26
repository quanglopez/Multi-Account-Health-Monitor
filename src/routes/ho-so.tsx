import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  PlayCircle,
  ExternalLink,
  FileText,
  StickyNote,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StatusBadge, statusLabel } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, TableHead, TableBody } from "@/components/DataTable";
import { mockProfiles } from "@/lib/mockData";
import { toast } from "sonner";
import { formatDateVN } from "@/lib/utils";
import { PLATFORMS, STATUSES } from "@/lib/constants";

export const Route = createFileRoute("/ho-so")({
  head: () => ({ meta: [{ title: "Hồ sơ — Sức Khỏe Tài Khoản" }] }),
  component: ProfilesPage,
});

const PAGE_SIZE = 10;

function ProfilesPage() {
  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [group, setGroup] = useState<string>("all");
  const [country, setCountry] = useState<string>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return mockProfiles.filter((p) => {
      if (
        search &&
        !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.adsPowerId.includes(search)
      )
        return false;
      if (platform !== "all" && p.platform !== platform) return false;
      if (status !== "all" && p.status !== status) return false;
      if (group !== "all" && p.group !== group) return false;
      if (country !== "all" && p.proxyCountry !== country) return false;
      return true;
    });
  }, [search, platform, status, group, country]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageData = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleAll = (v: boolean) => {
    const next = new Set(selected);
    pageData.forEach((p) => (v ? next.add(p.id) : next.delete(p.id)));
    setSelected(next);
  };
  const toggleOne = (id: string, v: boolean) => {
    const next = new Set(selected);
    if (v) {
      next.add(id);
    } else {
      next.delete(id);
    }
    setSelected(next);
  };

  const groups = Array.from(new Set(mockProfiles.map((p) => p.group)));
  const countries = Array.from(new Set(mockProfiles.map((p) => p.proxyCountry)));

  return (
    <div className="space-y-6">
      <PageHeader title="Hồ sơ" description="Danh sách hồ sơ AdsPower đang được theo dõi.">
        <Button
          variant="outline"
          onClick={() => toast.success("Đã đồng bộ hồ sơ từ AdsPower (mô phỏng)")}
        >
          <RefreshCw className="mr-2 h-4 w-4" /> Đồng bộ hồ sơ
        </Button>
      </PageHeader>

      <div className="rounded-xl border bg-card p-4">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Tìm theo tên hồ sơ hoặc ID AdsPower…"
              className="pl-9"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <Select
            value={platform}
            onValueChange={(v) => {
              setPlatform(v);
              setPage(1);
            }}
          >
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
          <Select
            value={status}
            onValueChange={(v) => {
              setStatus(v);
              setPage(1);
            }}
          >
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
          <Select
            value={group}
            onValueChange={(v) => {
              setGroup(v);
              setPage(1);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Nhóm" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả nhóm</SelectItem>
              {groups.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-5">
          <Select
            value={country}
            onValueChange={(v) => {
              setCountry(v);
              setPage(1);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Quốc gia proxy" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả quốc gia</SelectItem>
              {countries.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selected.size > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-accent/40 p-3">
          <p className="text-sm font-medium">Đã chọn {selected.size} hồ sơ</p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              onClick={() => toast.success(`Bắt đầu kiểm tra ${selected.size} hồ sơ`)}
            >
              <PlayCircle className="mr-2 h-4 w-4" /> Chạy kiểm tra
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast("Đang mở các hồ sơ đã chọn")}>
              <ExternalLink className="mr-2 h-4 w-4" /> Mở hồ sơ đã chọn
            </Button>
            <Button size="sm" variant="outline" onClick={() => toast.success("Đã xuất danh sách")}>
              <Download className="mr-2 h-4 w-4" /> Xuất danh sách
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast("Mở hộp thoại ghi chú (mô phỏng)")}
            >
              <StickyNote className="mr-2 h-4 w-4" /> Gắn ghi chú
            </Button>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title="Chưa có hồ sơ nào"
          description="Hãy đồng bộ hồ sơ từ AdsPower để bắt đầu."
          actionLabel="Đồng bộ hồ sơ"
          onAction={() => toast.success("Đã đồng bộ hồ sơ (mô phỏng)")}
        />
      ) : (
        <DataTable
          minWidth="1000px"
          footer={
            <div className="flex items-center justify-between border-t px-4 py-3 text-sm text-muted-foreground">
              <span>
                Hiển thị {pageData.length} / {filtered.length} hồ sơ
              </span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={safePage <= 1}
                  onClick={() => setPage(safePage - 1)}
                >
                  Trước
                </Button>
                <span>
                  Trang {safePage} / {totalPages}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage(safePage + 1)}
                >
                  Sau
                </Button>
              </div>
            </div>
          }
        >
          <TableHead>
            <tr>
              <th className="w-10 px-4 py-3 text-left">
                <Checkbox
                  checked={pageData.every((p) => selected.has(p.id)) && pageData.length > 0}
                  onCheckedChange={(v) => toggleAll(!!v)}
                />
              </th>
              <th className="px-4 py-3 text-left">Tên hồ sơ</th>
              <th className="px-4 py-3 text-left">ID AdsPower</th>
              <th className="px-4 py-3 text-left">Nền tảng</th>
              <th className="px-4 py-3 text-left">Nhóm</th>
              <th className="px-4 py-3 text-left">Quốc gia proxy</th>
              <th className="px-4 py-3 text-left">Trạng thái</th>
              <th className="px-4 py-3 text-left">Lần kiểm tra cuối</th>
              <th className="px-4 py-3 text-left">Ghi chú</th>
              <th className="px-4 py-3 text-right">Hành động</th>
            </tr>
          </TableHead>
          <TableBody>
            {pageData.map((p) => (
              <tr key={p.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selected.has(p.id)}
                    onCheckedChange={(v) => toggleOne(p.id, !!v)}
                  />
                </td>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                  {p.adsPowerId}
                </td>
                <td className="px-4 py-3">{p.platform}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.group}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.proxyCountry}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatDateVN(p.lastCheckedAt)}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.note || "—"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast("Đang mở hồ sơ trong AdsPower")}
                    >
                      <ExternalLink className="mr-1 h-3.5 w-3.5" /> Mở
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast.success("Đã bắt đầu kiểm tra")}
                    >
                      <PlayCircle className="mr-1 h-3.5 w-3.5" /> Kiểm tra
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => toast("Mở log kiểm tra")}>
                      <FileText className="mr-1 h-3.5 w-3.5" /> Xem log
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </TableBody>
        </DataTable>
      )}
    </div>
  );
}
