export async function trackEvent(input: {
  eventName: string;
  locale?: string;
  path?: string;
  metadata?: Record<string, unknown>;
}) {
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(input)
    });
  } catch {
    // no-op
  }
}
