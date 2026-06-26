import { describe, it, expect } from "vitest";
import {
  mockProfiles,
  mockHealthChecks,
  mockTasks,
  mockScreenshots,
  recentActivity,
} from "./mockData";

describe("mockProfiles", () => {
  it("generates 32 profiles", () => {
    expect(mockProfiles).toHaveLength(32);
  });

  it("assigns unique ids", () => {
    const ids = mockProfiles.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("assigns the correct platform based on name prefix", () => {
    const fb = mockProfiles.find((p) => p.name.startsWith("FB"));
    expect(fb?.platform).toBe("Facebook");

    const tt = mockProfiles.find((p) => p.name.startsWith("TikTok"));
    expect(tt?.platform).toBe("TikTok");

    const shopee = mockProfiles.find((p) => p.name.startsWith("Shopee"));
    expect(shopee?.platform).toBe("Shopee");

    const gmail = mockProfiles.find((p) => p.name.startsWith("Gmail"));
    expect(gmail?.platform).toBe("Gmail");

    const zalo = mockProfiles.find((p) => p.name.startsWith("Zalo"));
    expect(zalo?.platform).toBe("Zalo");
  });

  it("has valid status values", () => {
    const validStatuses = ["OK", "NEED_LOGIN", "WARNING", "CHECKPOINT", "ERROR", "UNKNOWN"];
    for (const p of mockProfiles) {
      expect(validStatuses).toContain(p.status);
    }
  });

  it("has valid platform values", () => {
    const validPlatforms = ["Facebook", "TikTok", "Shopee", "Gmail", "Zalo", "Khác"];
    for (const p of mockProfiles) {
      expect(validPlatforms).toContain(p.platform);
    }
  });

  it("has valid ISO date strings for lastCheckedAt", () => {
    for (const p of mockProfiles) {
      expect(new Date(p.lastCheckedAt).toISOString()).toBe(p.lastCheckedAt);
    }
  });

  it("assigns adsPowerId for each profile", () => {
    for (const p of mockProfiles) {
      expect(p.adsPowerId).toMatch(/^ads_\d+$/);
    }
  });

  it("sets note only on every 5th profile (index % 5 === 0)", () => {
    mockProfiles.forEach((p, i) => {
      if (i % 5 === 0) {
        expect(p.note).toBe("Cần ưu tiên kiểm tra");
      } else {
        expect(p.note).toBeUndefined();
      }
    });
  });
});

describe("mockHealthChecks", () => {
  it("generates 20 health checks", () => {
    expect(mockHealthChecks).toHaveLength(20);
  });

  it("references valid profile ids", () => {
    const profileIds = new Set(mockProfiles.map((p) => p.id));
    for (const hc of mockHealthChecks) {
      expect(profileIds.has(hc.profileId)).toBe(true);
    }
  });

  it("has logs array with 7 entries each", () => {
    for (const hc of mockHealthChecks) {
      expect(hc.logs).toHaveLength(7);
    }
  });

  it("has signals array with 2 entries each", () => {
    for (const hc of mockHealthChecks) {
      expect(hc.signals).toHaveLength(2);
    }
  });

  it("sets error only for ERROR status", () => {
    for (const hc of mockHealthChecks) {
      if (hc.status === "ERROR") {
        expect(hc.error).toBeDefined();
      } else {
        expect(hc.error).toBeUndefined();
      }
    }
  });

  it("has positive durationMs", () => {
    for (const hc of mockHealthChecks) {
      expect(hc.durationMs).toBeGreaterThan(0);
    }
  });
});

describe("mockTasks", () => {
  it("has 5 tasks", () => {
    expect(mockTasks).toHaveLength(5);
  });

  it("has valid task statuses", () => {
    const validStatuses = ["WAITING", "RUNNING", "DONE", "FAILED", "CANCELED"];
    for (const t of mockTasks) {
      expect(validStatuses).toContain(t.status);
    }
  });

  it("DONE task has 100% progress", () => {
    const done = mockTasks.find((t) => t.status === "DONE");
    expect(done?.progress).toBe(100);
  });

  it("WAITING task has 0% progress", () => {
    const waiting = mockTasks.find((t) => t.status === "WAITING");
    expect(waiting?.progress).toBe(0);
  });
});

describe("mockScreenshots", () => {
  it("has same length as mockHealthChecks", () => {
    expect(mockScreenshots).toHaveLength(mockHealthChecks.length);
  });

  it("has unique ids", () => {
    const ids = mockScreenshots.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("references valid profile ids from health checks", () => {
    const hcProfileIds = new Set(mockHealthChecks.map((h) => h.profileId));
    for (const s of mockScreenshots) {
      expect(hcProfileIds.has(s.profileId)).toBe(true);
    }
  });
});

describe("recentActivity", () => {
  it("has 6 activity items", () => {
    expect(recentActivity).toHaveLength(6);
  });

  it("has unique ids", () => {
    const ids = recentActivity.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has valid status values", () => {
    const validStatuses = ["OK", "NEED_LOGIN", "WARNING", "CHECKPOINT", "ERROR", "UNKNOWN"];
    for (const a of recentActivity) {
      expect(validStatuses).toContain(a.status);
    }
  });
});
