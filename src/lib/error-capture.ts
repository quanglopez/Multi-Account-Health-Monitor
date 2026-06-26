// Captures the original Error out-of-band so server.ts can recover the stack
// when h3 has already swallowed the throw into a generic 500 Response.

let lastCapturedError: { error: unknown; at: number } | undefined;
const TTL_MS = 5_000;
const MAX_OVERFLOW = 20;
let overflowErrors: { error: unknown; at: number }[] = [];

function record(error: unknown) {
  if (lastCapturedError) {
    if (overflowErrors.length < MAX_OVERFLOW) {
      overflowErrors.push(lastCapturedError);
    }
  }
  lastCapturedError = { error, at: Date.now() };
}

if (typeof globalThis.addEventListener === "function") {
  globalThis.addEventListener("error", (event) => record((event as ErrorEvent).error ?? event));
  globalThis.addEventListener("unhandledrejection", (event) =>
    record((event as PromiseRejectionEvent).reason),
  );
}

export function consumeLastCapturedError(): unknown {
  if (!lastCapturedError) return undefined;
  if (Date.now() - lastCapturedError.at > TTL_MS) {
    console.warn(
      "Captured error expired (older than %dms), discarding:",
      TTL_MS,
      lastCapturedError.error,
    );
    lastCapturedError = undefined;
    overflowErrors = [];
    return undefined;
  }
  const { error } = lastCapturedError;
  lastCapturedError = undefined;

  for (const entry of overflowErrors) {
    console.error("Suppressed concurrent error:", entry.error);
  }
  overflowErrors = [];

  return error;
}
