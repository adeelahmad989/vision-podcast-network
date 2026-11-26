import type { StudioPackage } from "./studio-booking";

type StudioEvent =
  | { event: "select_podcast_package"; package: StudioPackage["tier"]; package_name: string; value: number; currency: "AUD" }
  | { event: "booking_calendar_open"; package?: StudioPackage["tier"] }
  | { event: "click_to_call" | "email_click" };
type ConversionEvent = "podcast_booking_complete" | "deposit_payment_success";
const confirmations = new Set<string>();

function pushEvent(event: StudioEvent | { event: ConversionEvent; provider: "ghl" }) {
  if (typeof window === "undefined") return;
  const target = window as Window & { dataLayer?: unknown[] };
  target.dataLayer = target.dataLayer ?? [];
  target.dataLayer.push(event);
}

export function trackStudioEvent(event: StudioEvent) { pushEvent(event); }
export function trackPackageSelection(session: StudioPackage) {
  trackStudioEvent({ event: "select_podcast_package", package: session.tier, package_name: session.name, value: session.price, currency: "AUD" });
}

// Reserved for a future verified provider integration. Never called by a booking button,
// iframe load, or untrusted cross-origin message; no provider listener is configured yet.
export function trackVerifiedStudioConversion(event: ConversionEvent, confirmation: { provider: "ghl"; verified: boolean; reference: string }) {
  if (typeof window === "undefined" || !confirmation.verified || !confirmation.reference.trim()) return;
  const key = `${event}:${confirmation.provider}:${confirmation.reference}`;
  if (confirmations.has(key)) return;
  confirmations.add(key);
  // Do not disclose booking/customer identifiers to the analytics layer.
  pushEvent({ event, provider: confirmation.provider });
}