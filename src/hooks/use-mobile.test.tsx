import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useIsMobile } from "./use-mobile";

describe("useIsMobile", () => {
  let listeners: Map<string, (() => void)[]>;
  let mockMatchMedia: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    listeners = new Map();

    mockMatchMedia = vi.fn().mockImplementation(() => ({
      addEventListener: (event: string, handler: () => void) => {
        const existing = listeners.get(event) ?? [];
        existing.push(handler);
        listeners.set(event, existing);
      },
      removeEventListener: (event: string, handler: () => void) => {
        const existing = listeners.get(event) ?? [];
        listeners.set(
          event,
          existing.filter((h) => h !== handler),
        );
      },
    }));

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: mockMatchMedia,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns false for desktop width (>= 768)", () => {
    Object.defineProperty(window, "innerWidth", { writable: true, value: 1024 });
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("returns true for mobile width (< 768)", () => {
    Object.defineProperty(window, "innerWidth", { writable: true, value: 375 });
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it("updates when window is resized across the breakpoint", () => {
    Object.defineProperty(window, "innerWidth", { writable: true, value: 1024 });
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    // Simulate resize to mobile
    Object.defineProperty(window, "innerWidth", { writable: true, value: 500 });
    act(() => {
      const changeHandlers = listeners.get("change") ?? [];
      changeHandlers.forEach((h) => h());
    });
    expect(result.current).toBe(true);
  });

  it("cleans up event listener on unmount", () => {
    Object.defineProperty(window, "innerWidth", { writable: true, value: 1024 });
    const { unmount } = renderHook(() => useIsMobile());

    const changeHandlersBefore = listeners.get("change") ?? [];
    expect(changeHandlersBefore).toHaveLength(1);

    unmount();

    const changeHandlersAfter = listeners.get("change") ?? [];
    expect(changeHandlersAfter).toHaveLength(0);
  });
});
