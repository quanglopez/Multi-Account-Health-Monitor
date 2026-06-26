import type { Profile, HealthCheck, Task, Screenshot, AccountStatus, Platform } from "./types";
import { PLATFORMS } from "./constants";

const groups = [
  "Team Agency",
  "Shop chính",
  "Tài khoản dự phòng",
  "Chiến dịch tháng này",
  "Khách hàng A",
  "Khách hàng B",
];
const countries = ["Việt Nam", "Singapore", "Thái Lan", "Hoa Kỳ", "Indonesia", "Philippines"];
const statuses: AccountStatus[] = [
  "OK",
  "OK",
  "OK",
  "OK",
  "NEED_LOGIN",
  "WARNING",
  "CHECKPOINT",
  "ERROR",
  "UNKNOWN",
  "OK",
];

const names = [
  "FB_Agency_01",
  "FB_Agency_02",
  "FB_Agency_03",
  "FB_ThanhLy_01",
  "FB_KhachHangA_01",
  "FB_KhachHangA_02",
  "FB_KhachHangB_01",
  "FB_KhachHangB_02",
  "FB_Agency_12",
  "TikTok_Shop_01",
  "TikTok_Shop_02",
  "TikTok_Shop_07",
  "TikTok_Shop_08",
  "Shopee_Main_01",
  "Shopee_Main_02",
  "Shopee_AnGia_03",
  "Shopee_AnGia_04",
  "Gmail_Backup_01",
  "Gmail_Backup_02",
  "Gmail_Backup_03",
  "Zalo_CSKH_01",
  "Zalo_CSKH_02",
  "FB_DuPhong_01",
  "FB_DuPhong_02",
  "TikTok_DuPhong_01",
  "Shopee_DuPhong_01",
  "FB_ChienDich_01",
  "FB_ChienDich_02",
  "TikTok_ChienDich_01",
  "Gmail_ChienDich_01",
  "Zalo_ChienDich_01",
  "FB_Agency_15",
];

const platformFromName = (n: string): Platform => {
  if (n.startsWith("FB")) return "Facebook";
  if (n.startsWith("TikTok")) return "TikTok";
  if (n.startsWith("Shopee")) return "Shopee";
  if (n.startsWith("Gmail")) return "Gmail";
  if (n.startsWith("Zalo")) return "Zalo";
  return "Khác";
};

const seed = (i: number) => ((i * 9301 + 49297) % 233280) / 233280;

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000).toISOString();

export const mockProfiles: Profile[] = names.map((name, i) => ({
  id: `p_${i + 1}`,
  name,
  adsPowerId: `ads_${(100000 + i * 37).toString()}`,
  platform: platformFromName(name),
  group: groups[Math.floor(seed(i) * groups.length)],
  proxyCountry: countries[Math.floor(seed(i + 7) * countries.length)],
  status: statuses[Math.floor(seed(i + 3) * statuses.length)],
  lastCheckedAt: hoursAgo(Math.floor(seed(i + 11) * 72)),
  note: i % 5 === 0 ? "Cần ưu tiên kiểm tra" : undefined,
}));

const signalsPool = [
  "Đã đăng nhập",
  "Có form đăng nhập",
  "Có trang xác minh danh tính",
  "Có cảnh báo bảo mật",
  "Trang tải chậm",
  "Không xác định được trạng thái",
];

export const mockHealthChecks: HealthCheck[] = mockProfiles.slice(0, 20).map((p, i) => ({
  id: `hc_${i + 1}`,
  profileId: p.id,
  profileName: p.name,
  platform: p.platform,
  status: p.status,
  checkedAt: hoursAgo(i * 2),
  durationMs: 3000 + Math.floor(seed(i) * 8000),
  finalUrl: `https://${p.platform.toLowerCase()}.com/home`,
  pageTitle: `${p.platform} — ${p.name}`,
  signals: [signalsPool[i % signalsPool.length], signalsPool[(i + 2) % signalsPool.length]],
  error: p.status === "ERROR" ? "Không thể tải trang sau 30s" : undefined,
  logs: [
    { time: "00:00", message: "Đang mở hồ sơ AdsPower" },
    { time: "00:01", message: "Đã kết nối trình duyệt" },
    { time: "00:02", message: `Đang truy cập ${p.platform}` },
    { time: "00:04", message: "Đã đọc URL và tiêu đề trang" },
    {
      time: "00:05",
      message: `Đã phát hiện trạng thái: ${p.status === "OK" ? "Hoạt động tốt" : "Cần xử lý"}`,
    },
    { time: "00:06", message: "Đã lưu ảnh chụp màn hình" },
    { time: "00:07", message: "Đã đóng hồ sơ" },
  ],
  screenshotUrl: "",
}));

export const mockTasks: Task[] = [
  {
    id: "t1",
    name: "Kiểm tra hàng loạt FB Agency",
    platform: "Facebook",
    profileCount: 12,
    status: "DONE",
    progress: 100,
    success: 10,
    failed: 2,
    startedAt: hoursAgo(5),
    endedAt: hoursAgo(4),
  },
  {
    id: "t2",
    name: "Quét TikTok Shop sáng thứ 2",
    platform: "TikTok",
    profileCount: 8,
    status: "RUNNING",
    progress: 62,
    success: 4,
    failed: 1,
    startedAt: hoursAgo(0.2),
  },
  {
    id: "t3",
    name: "Kiểm tra Shopee chiến dịch",
    platform: "Shopee",
    profileCount: 6,
    status: "WAITING",
    progress: 0,
    success: 0,
    failed: 0,
  },
  {
    id: "t4",
    name: "Quét Gmail backup",
    platform: "Gmail",
    profileCount: 5,
    status: "FAILED",
    progress: 40,
    success: 1,
    failed: 4,
    startedAt: hoursAgo(20),
    endedAt: hoursAgo(19),
  },
  {
    id: "t5",
    name: "Kiểm tra toàn bộ khách hàng A",
    platform: "Tất cả",
    profileCount: 15,
    status: "CANCELED",
    progress: 25,
    success: 3,
    failed: 1,
    startedAt: hoursAgo(48),
    endedAt: hoursAgo(47),
  },
];

export const mockScreenshots: Screenshot[] = mockHealthChecks.map((h, i) => ({
  id: `s_${i + 1}`,
  profileId: h.profileId,
  profileName: h.profileName,
  platform: h.platform,
  status: h.status,
  capturedAt: h.checkedAt,
  url: "",
}));

export const recentActivity = [
  {
    id: "a1",
    text: "Profile FB_ThanhLy_01 hoạt động tốt",
    status: "OK" as AccountStatus,
    time: "2 phút trước",
  },
  {
    id: "a2",
    text: "Profile TikTok_Shop_07 cần đăng nhập lại",
    status: "NEED_LOGIN" as AccountStatus,
    time: "8 phút trước",
  },
  {
    id: "a3",
    text: "Profile Shopee_AnGia_03 có cảnh báo",
    status: "WARNING" as AccountStatus,
    time: "15 phút trước",
  },
  {
    id: "a4",
    text: "Profile FB_Agency_12 bị checkpoint",
    status: "CHECKPOINT" as AccountStatus,
    time: "22 phút trước",
  },
  {
    id: "a5",
    text: "Profile Gmail_Backup_02 hoạt động tốt",
    status: "OK" as AccountStatus,
    time: "30 phút trước",
  },
  {
    id: "a6",
    text: "Profile Zalo_CSKH_01 lỗi kiểm tra",
    status: "ERROR" as AccountStatus,
    time: "45 phút trước",
  },
];
