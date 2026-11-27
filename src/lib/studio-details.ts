// Public facts only: never add the private street address to this client bundle.
export const studioDetails = {
  address: {
    addressLocality: "Wollongong",
    addressRegion: "NSW",
    addressCountry: "Australia",
  },
  hoursPerDay: 24,
  daysPerWeek: 7,
  appointmentOnly: true,
} as const;

export const studioLocation = "Wollongong · Illawarra · South Coast NSW";
export const studioBrand = { name: "Wollongong Podcast Studio", attribution: "Marketed by Digital Grace Marketing" } as const;
export const studioHours = "Available by appointment. View our booking calendar for available sessions.";
export const studioAddressNote = `${studioLocation}. Full address shared privately after your booking and deposit payment are confirmed.`;
export const studioEquipment = [
  "Sony ZV-E10 II camera", "Two-person recording setup", "Acoustic panelling", "Studio curtains",
] as const;

// Populate only with verified, approved actual studio media; no stock or generated substitutes.
export type StudioPhoto = { url: string; alt: string; width: number; height: number };
export const studioPhotos: readonly StudioPhoto[] = [];
export const studioTour: { url: string; title: string } | null = null;

export const studioSocialLinks = [
  { name: "Facebook", url: "https://www.facebook.com/wollongongpodcaststudio/" },
  { name: "Instagram", url: "https://www.instagram.com/wollongong_podcast_studio/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/144199047/" },
  { name: "TikTok", url: "https://www.tiktok.com/@wollongongpodcaststudio" },
  { name: "YouTube", url: "https://www.youtube.com/@WollongongsPodcastMedia" },
  { name: "Pinterest", url: "https://www.pinterest.com/Wollongong_Podcast_Studio/" },
  { name: "X (Twitter)", url: "https://x.com/podcaststudio95" },
] as const;