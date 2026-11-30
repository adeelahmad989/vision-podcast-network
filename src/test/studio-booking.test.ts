// @vitest-environment node
import { describe, expect, it } from "vitest";
import { bookingCalendar, singleSessions, sessionHours, subscriptionPlans, subscriptionTerms, addOns, bookingTerms, getBookingUrl, packageBookingLinks } from "../lib/studio-booking";

describe("confirmed booking rules", () => {
  it("uses Taylah's existing calendar in Sydney time", () => {
    expect(bookingCalendar).toEqual({ url: "https://link.digitalgracemarketing.com.au/widget/bookings/global-podcast-network", timezone: "Australia/Sydney" });
  });
  it("sets single sessions to one hour", () => {
    expect(sessionHours).toBe(1);
  });
  it.each([["Good", 199], ["Better", 399], ["Best", 599]] as const)("prices %s at $%i before GST", (tier, price) => {
    expect(singleSessions.find(session => session.tier === tier)?.price).toBe(price);
  });
  it("includes three clips in Better and an episode edit plus five clips in Best", () => {
    expect(singleSessions.map(s => [s.captionedClips, s.episodeEdit])).toEqual([[0, false], [3, false], [5, true]]);
  });
  it("preserves the confirmed subscription frequencies and prices", () => {
    expect(subscriptionPlans.map(p => [p.sessionsPerMonth, [...p.prices]])).toEqual([[2, [169, 509, 849]], [4, [319, 959, 1599]]]);
  });
  it("requires three months and gives priority booking with one-month rollover", () => {
    expect(subscriptionTerms).toEqual({ minimumMonths: 3, rolloverMonths: 1, priorityBooking: true });
  });
  it("preserves all three add-on prices", () => { expect(addOns.map(a => a.price)).toEqual([50, 45, 199]); });
  it("adds GST rather than including it in published prices", () => { expect(bookingTerms.gstIncluded).toBe(false); });
  it("requires non-refundable deposits without inventing an amount", () => {
    expect(bookingTerms.depositRefundable).toBe(false);
    expect(bookingTerms.depositAmount).toBeNull();
  });
  it("requires the balance on the session day", () => { expect(bookingTerms.balanceDue).toBe("session-day"); });
  it("allows one free reschedule only with more than 48 hours notice", () => {
    expect(bookingTerms.freeRescheduleNoticeHours).toBe(48);
    expect(bookingTerms.freeReschedules).toBe(1);
  });
  it("charges in full under 24 hours or for no-shows without inventing the intermediate rule", () => {
    expect(bookingTerms.fullChargeUnderHours).toBe(24);
    expect(bookingTerms.noShowCharge).toBe("full");
    expect(bookingTerms.between24And48Hours).toBeNull();
  });
  it("offers refund or free reschedule if the studio cancels", () => { expect(bookingTerms.studioCancellationOptions).toEqual(["refund", "free-reschedule"]); });
  it("does not extend the end time for late arrivals", () => { expect(bookingTerms.lateArrivalExtendsSession).toBe(false); });
  it("requires both booking and deposit confirmation before privately sharing the address", () => { expect(bookingTerms.addressRelease).toEqual(["booking-confirmed", "deposit-confirmed"]); });
  it("does not assume promotional consent", () => { expect(bookingTerms.promotionalConsentApproved).toBe(false); });
  it.each(["Good", "Better", "Best"] as const)("keeps %s on the verified Sydney calendar without speculative package parameters", tier => {
    expect(packageBookingLinks).toEqual({});
    const url = new URL(getBookingUrl(tier));
    expect(`${url.origin}${url.pathname}`).toBe(bookingCalendar.url);
    expect([...url.searchParams.entries()]).toEqual([["timezone", "Australia/Sydney"]]);
  });
});describe("booking terms acceptance", () => {
  it("requires acceptance and allows early arrival without inventing a time", () => {
    expect(bookingTerms.termsAcceptanceRequired).toBe(true);
    expect(bookingTerms.earlyArrivalAllowed).toBe(true);
    expect(bookingTerms.earlyArrivalMinutes).toBeNull();
  });
});
