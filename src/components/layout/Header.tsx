import { Bell, RefreshCw, Search, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur md:px-6">
      <div className="relative hidden flex-1 max-w-md md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Tìm hồ sơ, tác vụ, log…" className="pl-9" />
      </div>
      <div className="flex-1 md:hidden" />
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.success("Đã đồng bộ hồ sơ từ AdsPower (mô phỏng)")}
      >
        <RefreshCw className="mr-2 h-4 w-4" />
        Đồng bộ hồ sơ
      </Button>
      <Button size="sm" onClick={() => toast("Đang kiểm tra…", { description: "Hệ thống sẽ thông báo khi hoàn tất." })}>
        <PlayCircle className="mr-2 h-4 w-4" />
        Chạy kiểm tra
      </Button>
      <button className="relative rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Thông báo">
        <Bell className="h-4 w-4" />
        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-destructive" />
      </button>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
        VH
      </div>
    </header>
  );
}
