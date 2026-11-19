// @vitest-environment node
import { describe, expect, it } from "vitest";
import { studioDetails } from "../lib/studio-details";
import { pageSchema } from "../lib/public-pages";

describe("confirmed public studio facts", () => {
  it("exposes only the suburb, state, postcode and country, never a street address", () => {
    expect(studioDetails.address).toEqual({ addressLocality: "Bellambi", addressRegion: "NSW", postalCode: "2518", addressCountry: "Australia" });
    expect(studioDetails.address).not.toHaveProperty("streetAddress");
    for (const route of ["/studio-hire", "/book"]) {
      expect(JSON.stringify(pageSchema(route, "Studio"))).not.toContain("streetAddress");
    }
  });
  it("has 24-hour, seven-day opening subject to appointments", () => {
    expect(studioDetails.hoursPerDay).toBe(24);
    expect(studioDetails.daysPerWeek).toBe(7);
    expect(studioDetails.appointmentOnly).toBe(true);
  });
  it("withholds the studio phone until Taylah confirms it", () => {
    expect(studioDetails).not.toHaveProperty("telephone");
    expect(studioDetails).not.toHaveProperty("displayTelephone");
  });
});