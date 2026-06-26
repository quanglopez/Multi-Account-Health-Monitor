import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { mockTasks } from "@/lib/mockData";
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
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const createTask = useCallback(() => {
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
    setTasks((prev) => [t, ...prev]);
    setOpen(false);
    toast.success("Đã tạo và bắt đầu tác vụ");
    let p = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      p += 10;
      setTasks((cur) => cur.map((x) => x.id === t.id ? { ...x, progress: p, success: Math.floor(p / 20), failed: p > 80 ? 1 : 0 } : x));
      if (p >= 100) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setTasks((cur) => cur.map((x) => x.id === t.id ? { ...x, status: "DONE", endedAt: new Date().toISOString() } : x));
        toast.success("Kiểm tra hoàn tất");
      }
    }, 700);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tác vụ</h1>
          <p className="text-sm text-muted-foreground">Quản lý các tác vụ kiểm tra hàng loạt.</p>
        </div>
        <Button onClick={() => setOpen(true)}><Plus className="mr-2 h-4 w-4" /> Tạo tác vụ mới</Button>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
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
            </thead>
            <tbody className="divide-y">
              {tasks.map((t) => (
                <tr key={t.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{t.name}</td>
                  <td className="px-4 py-3">{t.platform}</td>
                  <td className="px-4 py-3">{t.profileCount}</td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", taskStatusCls[t.status])}>
                      {taskStatusLabel[t.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Progress value={t.progress} className="h-2" />
                      <span className="w-10 text-right text-xs text-muted-foreground">{t.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-success">{t.success}</td>
                  <td className="px-4 py-3 text-destructive">{t.failed}</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.startedAt ? new Date(t.startedAt).toLocaleString("vi-VN") : "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">{t.endedAt ? new Date(t.endedAt).toLocaleString("vi-VN") : "—"}</td>
                  <td className="px-4 py-3 text-right">
                    <Button size="sm" variant="ghost" onClick={() => toast("Mở chi tiết tác vụ")}>Chi tiết</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <NewTaskModal open={open} onOpenChange={setOpen} onCreate={createTask} />
    </div>
  );
}

function NewTaskModal({ open, onOpenChange, onCreate }: { open: boolean; onOpenChange: (v: boolean) => void; onCreate: () => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Tạo tác vụ mới</DialogTitle>
          <DialogDescription>Cấu hình thông số chạy kiểm tra hàng loạt.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <Field label="Tên tác vụ"><Input placeholder="VD: Kiểm tra TikTok Shop tháng 5" /></Field>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Chọn nền tảng">
              <Select defaultValue="Facebook">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Facebook","TikTok","Shopee","Gmail","Zalo","Tất cả"].map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Chọn nhóm hồ sơ">
              <Select defaultValue="Team Agency">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Team Agency","Shop chính","Khách hàng A","Khách hàng B","Tất cả"].map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="Chọn hồ sơ cụ thể (tùy chọn)"><Input placeholder="VD: FB_Agency_01, FB_Agency_02" /></Field>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="Hồ sơ chạy đồng thời tối đa"><Input type="number" defaultValue={3} /></Field>
            <Field label="Timeout mỗi hồ sơ (giây)"><Input type="number" defaultValue={30} /></Field>
          </div>
          <Field label="Khoảng nghỉ giữa các hồ sơ (giây)"><Input type="number" defaultValue={5} /></Field>
          <ToggleRow label="Thử lại một lần nếu lỗi" defaultChecked />
          <ToggleRow label="Đóng trình duyệt sau khi kiểm tra" defaultChecked />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Hủy</Button>
          <Button onClick={onCreate}>Tạo và chạy tác vụ</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-md border bg-background px-3 py-2">
      <span className="text-sm">{label}</span>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
