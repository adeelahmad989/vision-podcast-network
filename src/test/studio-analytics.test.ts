import { beforeEach, describe, expect, it, vi } from "vitest";

const dataLayer = () => (window as Window & { dataLayer?: unknown[] }).dataLayer;

describe("studio analytics confirmation rules", () => {
  beforeEach(() => {
    vi.resetModules();
    delete (window as Window & { dataLayer?: unknown[] }).dataLayer;
  });
  it("records Good's approved price as a selection, never a booking or payment", async () => {
    const { singleSessions } = await import("../lib/studio-booking");
    const { trackPackageSelection, trackStudioEvent } = await import("../lib/studio-analytics");
    trackPackageSelection(singleSessions[0]);
    trackStudioEvent({ event: "booking_calendar_open", package: "Good" });
    expect(dataLayer()).toEqual([
      { event: "select_podcast_package", package: "Good", package_name: "Self-Record", value: 199, currency: "AUD" },
      { event: "booking_calendar_open", package: "Good" },
    ]);
  });
  it.each(["podcast_booking_complete", "deposit_payment_success"] as const)("requires verified provider confirmation for %s", async event => {
    const { trackVerifiedStudioConversion } = await import("../lib/studio-analytics");
    trackVerifiedStudioConversion(event, { provider: "ghl", verified: false, reference: "test-confirmation" });
    trackVerifiedStudioConversion(event, { provider: "ghl", verified: true, reference: " " });
    expect(dataLayer()).toBeUndefined();
  });
  it.each(["podcast_booking_complete", "deposit_payment_success"] as const)("deduplicates %s without leaking customer identifiers", async event => {
    const { trackVerifiedStudioConversion } = await import("../lib/studio-analytics");
    const confirmation = { provider: "ghl" as const, verified: true, reference: "test-confirmation" };
    trackVerifiedStudioConversion(event, confirmation);
    trackVerifiedStudioConversion(event, confirmation);
    expect(dataLayer()).toEqual([{ event, provider: "ghl" }]);
  });
});