import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Cable, Cpu, HardDrive, Shield, Info, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cai-dat")({
  head: () => ({ meta: [{ title: "Cài đặt — Sức Khỏe Tài Khoản" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const [connected, setConnected] = useState(false);
  const [testing, setTesting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const testConnection = useCallback(() => {
    setTesting(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      setTesting(false);
      const ok = Math.random() > 0.3;
      setConnected(ok);
      ok ? toast.success("Kết nối AdsPower thành công") : toast.error("Không thể kết nối AdsPower");
    }, 900);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Cài đặt</h1>
        <p className="text-sm text-muted-foreground">Cấu hình kết nối, tự động hóa, lưu trữ và an toàn vận hành.</p>
      </div>

      <Card icon={Cable} title="Kết nối AdsPower" description="Cấu hình Local API của AdsPower trên máy bạn.">
        <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
          <div className="space-y-1.5">
            <Label className="text-xs">URL Local API</Label>
            <Input defaultValue="http://local.adspower.net:50325" />
          </div>
          <Button onClick={testConnection} disabled={testing}>{testing ? "Đang kiểm tra…" : "Kiểm tra kết nối"}</Button>
        </div>
        <div className={cn("mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
          connected ? "border-success/30 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>
          {connected ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
          {connected ? "Đã kết nối" : "Chưa kết nối"}
        </div>
      </Card>

      <Card icon={Cpu} title="Tự động hóa" description="Tham số mặc định khi chạy kiểm tra.">
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Timeout mặc định mỗi hồ sơ (giây)"><Input type="number" defaultValue={30} /></Field>
          <Field label="Số hồ sơ chạy đồng thời tối đa"><Input type="number" defaultValue={3} /></Field>
          <Field label="Khoảng nghỉ tối thiểu giữa các hồ sơ (giây)"><Input type="number" defaultValue={3} /></Field>
          <Field label="Khoảng nghỉ tối đa giữa các hồ sơ (giây)"><Input type="number" defaultValue={10} /></Field>
        </div>
        <ToggleRow label="Thử lại khi lỗi" defaultChecked />
        <ToggleRow label="Tự động đóng trình duyệt sau khi kiểm tra" defaultChecked />
      </Card>

      <Card icon={HardDrive} title="Lưu trữ" description="Đường dẫn lưu ảnh và database local.">
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Thư mục lưu ảnh chụp"><Input defaultValue="./screenshots" /></Field>
          <Field label="Đường dẫn database local"><Input defaultValue="./data/app.db" /></Field>
          <Field label="Giữ log trong bao nhiêu ngày"><Input type="number" defaultValue={30} /></Field>
        </div>
        <Button variant="outline" className="mt-3" onClick={() => toast.success("Đã dọn log cũ")}>Dọn log cũ</Button>
      </Card>

      <Card icon={Shield} title="An toàn vận hành" description="Các giới hạn để đảm bảo vận hành an toàn.">
        <ToggleRow label="Chế độ chỉ đọc (không thực hiện hành động ghi)" />
        <ToggleRow label="Giới hạn tốc độ chạy" defaultChecked />
        <ToggleRow label="Cảnh báo trước khi chạy hàng loạt" defaultChecked />
        <ToggleRow label="Không tự động submit form" defaultChecked />
        <ToggleRow label="Không tự động vượt checkpoint" defaultChecked />
        <ToggleRow label="Không xử lý captcha" defaultChecked />
      </Card>

      <Card icon={Info} title="Thông tin sản phẩm" description="Trạng thái các thành phần.">
        <dl className="grid gap-3 text-sm md:grid-cols-2">
          <Info2 k="Phiên bản app" v="1.0.0 — MVP" />
          <Info2 k="Trạng thái backend local" v={<span className="inline-flex items-center gap-1.5 text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />Chưa kết nối</span>} />
          <Info2 k="Trạng thái AdsPower" v={connected ? <span className="inline-flex items-center gap-1.5 text-success"><span className="h-1.5 w-1.5 rounded-full bg-success" />Đã kết nối</span> : <span className="inline-flex items-center gap-1.5 text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />Chưa kết nối</span>} />
          <Info2 k="Tài liệu hướng dẫn" v={<a className="text-primary hover:underline" href="#">Mở tài liệu</a>} />
        </dl>
      </Card>
    </div>
  );
}

function Card({ icon: Icon, title, description, children }: { icon: any; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border bg-card p-5">
      <div className="mb-4 flex items-start gap-3">
        <div className="rounded-lg bg-primary/10 p-2 text-primary"><Icon className="h-5 w-5" /></div>
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </section>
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

function Info2({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-md border bg-background px-3 py-2">
      <dt className="text-muted-foreground">{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
