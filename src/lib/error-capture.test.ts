import { describe, it, expect, vi, beforeEach } from "vitest";
import { consumeLastCapturedError } from "./error-capture";

describe("consumeLastCapturedError", () => {
  beforeEach(() => {
    // Drain any previously captured error
    consumeLastCapturedError();
  });

  it("returns undefined when no error has been captured", () => {
    expect(consumeLastCapturedError()).toBeUndefined();
  });

  it("captures and returns errors dispatched via globalThis error event", () => {
    const testError = new Error("test error");
    globalThis.dispatchEvent(new ErrorEvent("error", { error: testError }));

    expect(consumeLastCapturedError()).toBe(testError);
  });

  it("consumes the error so the next call returns undefined", () => {
    const testError = new Error("consumed");
    globalThis.dispatchEvent(new ErrorEvent("error", { error: testError }));

    expect(consumeLastCapturedError()).toBe(testError);
    expect(consumeLastCapturedError()).toBeUndefined();
  });

  it("captures unhandled rejection events", () => {
    const reason = new Error("rejection");
    const event = new Event("unhandledrejection") as PromiseRejectionEvent;
    // Manually attach the reason property, since jsdom's Event constructor
    // doesn't support PromiseRejectionEvent natively.
    (event as unknown as Record<string, unknown>).reason = reason;
    globalThis.dispatchEvent(event);

    expect(consumeLastCapturedError()).toBe(reason);
  });

  it("returns undefined for expired errors (TTL exceeded)", () => {
    const testError = new Error("expired");
    globalThis.dispatchEvent(new ErrorEvent("error", { error: testError }));

    // Fast-forward time beyond TTL (5000ms)
    vi.useFakeTimers();
    vi.advanceTimersByTime(6000);

    expect(consumeLastCapturedError()).toBeUndefined();

    vi.useRealTimers();
  });
});
