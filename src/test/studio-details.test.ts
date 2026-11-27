// @vitest-environment node
import { describe, expect, it } from "vitest";
import { studioDetails, studioEquipment, studioPhotos, studioTour, studioShareImage, studioBrand, studioHours, studioLocation } from "../lib/studio-details";
import { pageSchema, publicPage } from "../lib/public-pages";

describe("confirmed public studio facts", () => {
  it("exposes only the broad Wollongong location, never the suburb, postcode or street address", () => {
    expect(studioDetails.address).toEqual({ addressLocality: "Wollongong", addressRegion: "NSW", addressCountry: "Australia" });
    expect(studioDetails.address).not.toHaveProperty("streetAddress");
    for (const route of ["/studio-hire", "/book"]) {
      expect(JSON.stringify(pageSchema(route, "Studio"))).not.toContain("streetAddress");
      expect(JSON.stringify([pageSchema(route, "Studio"), publicPage(route)])).not.toMatch(/Bellambi|2518/);
    }
  });
  it("uses Wollongong, Illawarra and South Coast NSW in public location wording", () => {
    expect(studioLocation).toBe("Wollongong · Illawarra · South Coast NSW");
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
  it("limits equipment to the four approved studio features", () => {
    expect([...studioEquipment]).toEqual(["Sony ZV-E10 II camera", "Two-person recording setup", "Acoustic panelling", "Studio curtains"]);
  });
  it("includes exactly the two user-confirmed actual studio photographs and supplied video", () => {
    expect(studioPhotos).toHaveLength(2);
    expect(studioPhotos.map(photo => [photo.width, photo.height])).toEqual([[1280, 720], [1280, 720]]);
    expect(studioTour.url).toMatch(/^\/__l5e\/assets-v1\/.+\/studio-tour\.mp4$/);
    expect(studioTour.poster).toBe(studioPhotos[0]?.url);
    expect([studioShareImage.width, studioShareImage.height]).toEqual([1200, 630]);
  });
  it("does not assert guaranteed all-hours booking availability", () => {
    expect(studioHours).toBe("Available by appointment. View our booking calendar for available sessions.");
  });
  it.each(["/book", "/studio-hire"])("uses the approved primary studio identity without private data in %s schema", route => {
    const schema = pageSchema(route, "Studio");
    expect(schema.about?.name).toBe(studioBrand.name);
    expect(schema.about?.description).toBe(studioBrand.attribution);
    expect(schema.about?.address).toEqual({ "@type": "PostalAddress", ...studioDetails.address });
  });
});