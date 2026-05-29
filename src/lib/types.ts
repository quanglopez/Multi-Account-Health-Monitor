export type AccountStatus = "OK" | "NEED_LOGIN" | "WARNING" | "CHECKPOINT" | "ERROR" | "UNKNOWN";

export type Platform = "Facebook" | "TikTok" | "Shopee" | "Gmail" | "Zalo" | "Khác";

export interface Profile {
  id: string;
  name: string;
  adsPowerId: string;
  platform: Platform;
  group: string;
  proxyCountry: string;
  status: AccountStatus;
  lastCheckedAt: string;
  note?: string;
}

export interface HealthCheck {
  id: string;
  profileId: string;
  profileName: string;
  platform: Platform;
  status: AccountStatus;
  checkedAt: string;
  durationMs: number;
  finalUrl: string;
  pageTitle: string;
  signals: string[];
  error?: string;
  logs: { time: string; message: string }[];
  screenshotUrl: string;
}

export type TaskStatus = "WAITING" | "RUNNING" | "DONE" | "FAILED" | "CANCELED";

export interface Task {
  id: string;
  name: string;
  platform: Platform | "Tất cả";
  profileCount: number;
  status: TaskStatus;
  progress: number;
  success: number;
  failed: number;
  startedAt?: string;
  endedAt?: string;
}

export interface Screenshot {
  id: string;
  profileId: string;
  profileName: string;
  platform: Platform;
  status: AccountStatus;
  capturedAt: string;
  url: string;
}
