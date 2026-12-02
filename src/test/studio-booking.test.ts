// @vitest-environment node
import { describe, expect, it } from "vitest";
import { bookingCalendar, singleSessions, sessionHours, subscriptionPlans, subscriptionTerms, addOns, bookingTerms, getBookingUrl, packageBookingLinks, getMembershipSavings } from "../lib/studio-booking";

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
  it("sets weekly membership prices for four sessions", () => {
    expect(subscriptionPlans.find(p => p.frequency === "Weekly")).toEqual({ frequency: "Weekly", sessionsPerMonth: 4, prices: [699, 1399, 2099] });
  });
  it("sets monthly membership prices for one session and removes fortnightly", () => {
    expect(subscriptionPlans.map(p => p.frequency)).toEqual(["Weekly", "Monthly"]);
    expect(subscriptionPlans.find(p => p.frequency === "Monthly")).toEqual({ frequency: "Monthly", sessionsPerMonth: 1, prices: [179, 359, 539] });
  });
  it("calculates weekly savings against casual rates", () => {
    expect([getMembershipSavings(699, 4, 199), getMembershipSavings(1399, 4, 399), getMembershipSavings(2099, 4, 599)]).toEqual([97, 197, 297]);
  });
  it("calculates monthly savings against casual rates", () => {
    expect([getMembershipSavings(179, 1, 199), getMembershipSavings(359, 1, 399), getMembershipSavings(539, 1, 599)]).toEqual([20, 40, 60]);
  });
  it("requires three months and gives priority booking with one-month rollover", () => {
    expect(subscriptionTerms).toEqual({ minimumMonths: 3, rolloverMonths: 1, priorityBooking: true });
  });
  it("requires quotes for all three add-ons without fixed prices", () => { expect(addOns.map(a => [a.name, a.price])).toEqual([["Extra hour", null], ["Extra captioned clip", null], ["Full episode editing", null]]); });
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
  it("requires acceptance and allows arrival up to 15 minutes early", () => {
    expect(bookingTerms.termsAcceptanceRequired).toBe(true);
    expect(bookingTerms.earlyArrivalAllowed).toBe(true);
    expect(bookingTerms.earlyArrivalMinutes).toBe(15);
  });
});
