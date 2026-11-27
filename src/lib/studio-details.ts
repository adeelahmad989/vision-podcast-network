import roomPhoto from "@/assets/studio/studio-room-1.webp.asset.json";
import equipmentPhoto from "@/assets/studio/studio-room-2.webp.asset.json";
import sharingPhoto from "@/assets/studio/studio-sharing.jpg.asset.json";
import tourVideo from "@/assets/studio/studio-tour.mp4.asset.json";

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
export const studioPhotos: readonly StudioPhoto[] = [
  { url: roomPhoto.url, alt: "Wollongong Podcast Studio recording room with microphones and seating", width: 1280, height: 720 },
  { url: equipmentPhoto.url, alt: "Camera and lighting overlooking the Wollongong Podcast Studio recording table", width: 1280, height: 720 },
];
export const studioShareImage = { url: sharingPhoto.url, width: 1200, height: 630, alt: studioPhotos[0]?.alt ?? studioBrand.name };
export const studioTour = { url: tourVideo.url, title: "Wollongong Podcast Studio video", poster: roomPhoto.url };

export const studioSocialLinks = [
  { name: "Facebook", url: "https://www.facebook.com/wollongongpodcaststudio/" },
  { name: "Instagram", url: "https://www.instagram.com/wollongong_podcast_studio/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/144199047/" },
  { name: "TikTok", url: "https://www.tiktok.com/@wollongongpodcaststudio" },
  { name: "YouTube", url: "https://www.youtube.com/@WollongongsPodcastMedia" },
  { name: "Pinterest", url: "https://www.pinterest.com/Wollongong_Podcast_Studio/" },
  { name: "X (Twitter)", url: "https://x.com/podcaststudio95" },
] as const;