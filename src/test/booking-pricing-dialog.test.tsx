import { describe, expect, it, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter, useLocation } from "react-router-dom";
import BookingPricingDialog from "../components/BookingPricingDialog";

function Destination() {
  const location = useLocation();
  return <output aria-label="Booking destination">{location.pathname}{location.hash}|{location.state?.preferredPackage}</output>;
}
let root: Root | undefined;
let container: HTMLDivElement | undefined;
(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
function click(name: string) {
  const button = Array.from(document.querySelectorAll("button")).find(item => item.textContent?.trim() === name);
  if (!button) throw new Error(`Missing ${name}`);
  act(() => button.click());
}
afterEach(() => { act(() => root?.unmount()); container?.remove(); delete (window as Window & { dataLayer?: unknown[] }).dataLayer; });
describe("pricing popup booking handoff", () => {
  it.each(["Good", "Better", "Best"])("carries %s to booking without a payment conversion", async tier => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => { root?.render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><BookingPricingDialog /><Destination /></MemoryRouter>); });
    click("Book a Podcast Room Now");
    const action = Array.from(document.querySelectorAll("button")).find(item => item.textContent?.trim() === "Continue to book");
    if (!action) throw new Error("Missing continue action");
    expect(action.disabled).toBe(true);
    const name = { Good: "Self-Record", Better: "Assisted", Best: "Done For You" }[tier];
    click(`Select ${name}`);
    click("Continue to book");
    expect(document.querySelector("output")?.textContent).toBe(`/book#booking-calendar|${tier}`);
    const events = (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer ?? [];
    expect(events.filter(e => e.event === "select_podcast_package")).toHaveLength(1);
    expect(events.some(e => e.event === "podcast_booking_complete" || e.event === "deposit_payment_success")).toBe(false);
  });
});