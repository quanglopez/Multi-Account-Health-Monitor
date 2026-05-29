import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, HeartPulse, ListChecks, Image, FileBarChart, Settings, ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/",          label: "Tổng quan",         icon: LayoutDashboard },
  { to: "/ho-so",     label: "Hồ sơ",             icon: Users },
  { to: "/kiem-tra",  label: "Kiểm tra sức khỏe", icon: HeartPulse },
  { to: "/tac-vu",    label: "Tác vụ",            icon: ListChecks },
  { to: "/anh-chup",  label: "Ảnh chụp màn hình", icon: Image },
  { to: "/bao-cao",   label: "Báo cáo",           icon: FileBarChart },
  { to: "/cai-dat",   label: "Cài đặt",           icon: Settings },
] as const;

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar md:flex md:flex-col">
      <div className="flex h-16 items-center gap-2.5 border-b px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-sidebar-foreground">Sức Khỏe Tài Khoản</p>
          <p className="text-[11px] text-muted-foreground">Dashboard vận hành</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {items.map((it) => {
          const active = pathname === it.to;
          const Icon = it.icon;
          return (
            <Link
              key={it.to}
              to={it.to}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4 text-[11px] text-muted-foreground">
        <p className="font-medium text-sidebar-foreground">Phiên bản 1.0.0 · MVP</p>
        <p>Dữ liệu hiện đang giả lập.</p>
      </div>
    </aside>
  );
}
