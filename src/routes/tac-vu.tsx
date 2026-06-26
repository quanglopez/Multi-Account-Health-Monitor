import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/PageHeader";
import { DataTable, TableHead, TableBody } from "@/components/DataTable";
import { FormField } from "@/components/FormField";
import { ToggleRow } from "@/components/ToggleRow";
import { mockTasks } from "@/lib/mockData";
import { formatDateVN } from "@/lib/utils";
import type { Task, TaskStatus } from "@/lib/types";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tac-vu")({
  head: () => ({ meta: [{ title: "Tác vụ — Sức Khỏe Tài Khoản" }] }),
  component: TasksPage,
});

const taskStatusLabel: Record<TaskStatus, string> = {
  WAITING: "Đang chờ",
  RUNNING: "Đang chạy",
  DONE: "Hoàn tất",
  FAILED: "Thất bại",
  CANCELED: "Đã hủy",
};

const taskStatusCls: Record<TaskStatus, string> = {
  WAITING: "bg-muted text-muted-foreground",
  RUNNING: "bg-info/15 text-info",
  DONE: "bg-success/15 text-success",
  FAILED: "bg-destructive/15 text-destructive",
  CANCELED: "bg-muted text-muted-foreground",
};

function TasksPage() {
  const [open, setOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const createTask = () => {
    const t: Task = {
      id: `t${Date.now()}`,
      name: "Tác vụ mới",
      platform: "Facebook",
      profileCount: 5,
      status: "RUNNING",
      progress: 0,
      success: 0,
      failed: 0,
      startedAt: new Date().toISOString(),
    };
    setTasks([t, ...tasks]);
    setOpen(false);
    toast.success("Đã tạo và bắt đầu tác vụ");
    let p = 0;
    const iv = setInterval(() => {
      p += 10;
      setTasks((cur) =>
        cur.map((x) =>
          x.id === t.id
            ? { ...x, progress: p, success: Math.floor(p / 20), failed: p > 80 ? 1 : 0 }
            : x,
        ),
      );
      if (p >= 100) {
        clearInterval(iv);
        setTasks((cur) =>
          cur.map((x) =>
            x.id === t.id ? { ...x, status: "DONE", endedAt: new Date().toISOString() } : x,
          ),
        );
        toast.success("Kiểm tra hoàn tất");
      }
    }, 700);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Tác vụ" description="Quản lý các tác vụ kiểm tra hàng loạt.">
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Tạo tác vụ mới
        </Button>
      </PageHeader>

      <DataTable minWidth="1100px">
        <TableHead>
          <tr>
            <th className="px-4 py-3 text-left">Tên tác vụ</th>
            <th className="px-4 py-3 text-left">Nền tảng</th>
            <th className="px-4 py-3 text-left">Số hồ sơ</th>
            <th className="px-4 py-3 text-left">Trạng thái</th>
            <th className="px-4 py-3 text-left w-56">Tiến độ</th>
            <th className="px-4 py-3 text-left">Thành công</th>
            <th className="px-4 py-3 text-left">Lỗi</th>
            <th className="px-4 py-3 text-left">Bắt đầu</th>
            <th className="px-4 py-3 text-left">Kết thúc</th>
            <th className="px-4 py-3 text-right">Hành động</th>
          </tr>
        </TableHead>
        <TableBody>
          {tasks.map((t) => (
            <tr key={t.id} className="hover:bg-muted/30">
              <td className="px-4 py-3 font-medium">{t.name}</td>
              <td className="px-4 py-3">{t.platform}</td>
              <td className="px-4 py-3">{t.profileCount}</td>
              <td className="px-4 py-3">
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                    taskStatusCls[t.status],
                  )}
                >
                  {taskStatusLabel[t.status]}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Progress value={t.progress} className="h-2" />
                  <span className="w-10 text-right text-xs text-muted-foreground">
                    {t.progress}%
                  </span>
                </div>
              </td>
              <td className="px-4 py-3 text-success">{t.success}</td>
              <td className="px-4 py-3 text-destructive">{t.failed}</td>
              <td className="px-4 py-3 text-muted-foreground">
                {t.startedAt ? formatDateVN(t.startedAt) : "—"}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {t.endedAt ? formatDateVN(t.endedAt) : "—"}
              </td>
              <td className="px-4 py-3 text-right">
                <Button size="sm" variant="ghost" onClick={() => toast("Mở chi tiết tác vụ")}>
                  Chi tiết
                </Button>
              </td>
            </tr>
          ))}
        </TableBody>
      </DataTable>

      <NewTaskModal open={open} onOpenChange={setOpen} onCreate={createTask} />
    </div>
  );
}

function NewTaskModal({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreate: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Tạo tác vụ mới</DialogTitle>
          <DialogDescription>Cấu hình thông số chạy kiểm tra hàng loạt.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <FormField label="Tên tác vụ">
            <Input placeholder="VD: Kiểm tra TikTok Shop tháng 5" />
          </FormField>
          <div className="grid gap-3 md:grid-cols-2">
            <FormField label="Chọn nền tảng">
              <Select defaultValue="Facebook">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Facebook", "TikTok", "Shopee", "Gmail", "Zalo", "Tất cả"].map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
            <FormField label="Chọn nhóm hồ sơ">
              <Select defaultValue="Team Agency">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Team Agency", "Shop chính", "Khách hàng A", "Khách hàng B", "Tất cả"].map(
                    (g) => (
                      <SelectItem key={g} value={g}>
                        {g}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </FormField>
          </div>
          <FormField label="Chọn hồ sơ cụ thể (tùy chọn)">
            <Input placeholder="VD: FB_Agency_01, FB_Agency_02" />
          </FormField>
          <div className="grid gap-3 md:grid-cols-2">
            <FormField label="Hồ sơ chạy đồng thời tối đa">
              <Input type="number" defaultValue={3} />
            </FormField>
            <FormField label="Timeout mỗi hồ sơ (giây)">
              <Input type="number" defaultValue={30} />
            </FormField>
          </div>
          <FormField label="Khoảng nghỉ giữa các hồ sơ (giây)">
            <Input type="number" defaultValue={5} />
          </FormField>
          <ToggleRow label="Thử lại một lần nếu lỗi" defaultChecked />
          <ToggleRow label="Đóng trình duyệt sau khi kiểm tra" defaultChecked />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Hủy
          </Button>
          <Button onClick={onCreate}>Tạo và chạy tác vụ</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
