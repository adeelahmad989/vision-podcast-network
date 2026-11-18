// Public facts only: never add the private street address to this client bundle.
export const studioDetails = {
  address: {
    addressLocality: "Bellambi",
    addressRegion: "NSW",
    postalCode: "2518",
    addressCountry: "Australia",
  },
  hoursPerDay: 24,
  daysPerWeek: 7,
  appointmentOnly: true,
  telephone: "+61421174495",
  displayTelephone: "0421 174 495",
} as const;

export const studioLocation = `${studioDetails.address.addressLocality}, ${studioDetails.address.addressRegion} ${studioDetails.address.postalCode}`;
export const studioHours = `Open ${studioDetails.hoursPerDay}/${studioDetails.daysPerWeek} – Bookings by appointment`;