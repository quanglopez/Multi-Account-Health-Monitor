import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Profile } from "./types";
import { NON_OK_STATUSES } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDateVN(iso: string): string {
  return new Date(iso).toLocaleString("vi-VN");
}

export function getProfilesNeedingHandling(profiles: Profile[]): Profile[] {
  return profiles.filter((p) => NON_OK_STATUSES.includes(p.status));
}

export function countByStatus<T extends { status: string }>(items: T[], status: string): number {
  return items.filter((item) => item.status === status).length;
}

export function groupAndCount<T>(
  items: T[],
  filterFn: (item: T) => boolean,
  keyFn: (item: T) => string,
): Record<string, number> {
  const result: Record<string, number> = {};
  items.forEach((item) => {
    if (filterFn(item)) {
      const key = keyFn(item);
      result[key] = (result[key] || 0) + 1;
    }
  });
  return result;
}

export function topEntries(record: Record<string, number>, limit: number): [string, number][] {
  return Object.entries(record)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}
