import type { AccountStatus, Platform } from "./types";

export const PLATFORMS: Platform[] = ["Facebook", "TikTok", "Shopee", "Gmail", "Zalo", "Khác"];

export const STATUSES: AccountStatus[] = [
  "OK",
  "NEED_LOGIN",
  "WARNING",
  "CHECKPOINT",
  "ERROR",
  "UNKNOWN",
];

export const NON_OK_STATUSES: AccountStatus[] = ["NEED_LOGIN", "WARNING", "CHECKPOINT", "ERROR"];
