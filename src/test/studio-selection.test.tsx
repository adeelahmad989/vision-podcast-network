import { afterEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import BookPage from "../pages/BookPage";

vi.mock("@/components/Navbar", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));
(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
let root: Root | undefined;
let container: HTMLDivElement | undefined;
function renderBookingPage() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root?.render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><BookPage /></MemoryRouter>));
  return (name: string) => {
    const link = Array.from(container?.querySelectorAll("a") ?? []).find(anchor => anchor.textContent === name);
    if (!link) throw new Error(`Missing booking action: ${name}`);
    link.addEventListener("click", event => event.preventDefault(), { once: true });
    act(() => link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })));
  };
}
afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  delete (window as Window & { dataLayer?: unknown[] }).dataLayer;
});

describe("preferred booking package selection", () => {
  it("opens the calendar immediately without recording terms acceptance or a booking conversion", () => {
    renderBookingPage();
    expect(container?.querySelector('input[type="checkbox"]')).toBeNull();
    expect(container?.querySelector("iframe")?.getAttribute("src")).toBe("https://link.digitalgracemarketing.com.au/widget/bookings/global-podcast-network?timezone=Australia%2FSydney");
    expect(container?.querySelector('a[target="_blank"]')?.getAttribute("href")).toBe("https://link.digitalgracemarketing.com.au/widget/bookings/global-podcast-network?timezone=Australia%2FSydney");
    const events = (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer ?? [];
    expect(events).toEqual([]);
  });
  it.each([["Good", "Self-Record", 199], ["Better", "Assisted", 399], ["Best", "Done For You", 599]] as const)("selects %s and its approved price without claiming a provider booking", (tier, name, price) => {
    const click = renderBookingPage();
    click(`Book ${tier}`);
    const events = (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer ?? [];
    expect(events.filter(event => event.event === "select_podcast_package")).toEqual([
      { event: "select_podcast_package", package: tier, package_name: name, value: price, currency: "AUD" },
    ]);
    expect(events.filter(event => event.event === "booking_calendar_open")).toEqual([{ event: "booking_calendar_open", package: tier }]);
    expect(events.some(event => event.event === "podcast_booking_complete" || event.event === "deposit_payment_success")).toBe(false);
    click(`Book ${tier}`);
    expect(events.filter(event => event.event === "select_podcast_package")).toHaveLength(1);
  });
  it("records a new preference when switching from Good to Best", () => {
    const click = renderBookingPage();
    click("Book Good");
    click("Book Best");
    const events = (window as Window & { dataLayer?: Array<Record<string, unknown>> }).dataLayer ?? [];
    expect(events.filter(event => event.event === "select_podcast_package").map(event => [event.package, event.value])).toEqual([["Good", 199], ["Best", 599]]);
  });
});