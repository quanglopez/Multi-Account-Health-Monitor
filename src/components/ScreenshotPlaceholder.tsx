import type { Platform, AccountStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Image as ImageIcon } from "lucide-react";

const platformGradient: Record<Platform, string> = {
  Facebook: "from-blue-500/20 to-indigo-500/20",
  TikTok:   "from-pink-500/20 to-cyan-500/20",
  Shopee:   "from-orange-500/20 to-red-500/20",
  Gmail:    "from-red-500/20 to-amber-500/20",
  Zalo:     "from-sky-500/20 to-blue-500/20",
  "Khác":   "from-slate-500/20 to-slate-400/20",
};

export function ScreenshotPlaceholder({
  platform, profileName, status, className,
}: { platform: Platform; profileName: string; status?: AccountStatus; className?: string }) {
  return (
    <div className={cn("relative w-full overflow-hidden rounded-lg border bg-gradient-to-br", platformGradient[platform], className)}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <div className="rounded-md bg-background/70 px-2 py-1 text-[10px] font-medium text-foreground backdrop-blur">
          {platform}
        </div>
        <ImageIcon className="h-8 w-8 text-foreground/40" />
        <p className="text-xs font-medium text-foreground/70">{profileName}</p>
        {status && <p className="text-[10px] text-muted-foreground">Ảnh chụp màn hình mô phỏng</p>}
      </div>
    </div>
  );
}
