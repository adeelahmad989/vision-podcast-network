import { divisions } from "@/data/divisions";
import { studioDetails, studioLocation, studioBrand } from "@/lib/studio-details";

export const SITE_URL = "https://wollongongpodcaststudio.com.au";
export const publicPaths = [
  "/", "/divisions/architecture", "/divisions/surveying", "/divisions/concreting",
  "/divisions/electrical", "/divisions/roofing", "/divisions/traffic-control",
  "/divisions/residential-development", "/divisions/commercial-development",
  "/divisions/strata-remedial", "/divisions/advisory-legal", "/divisions/civils",
  "/divisions/plumbing", "/privacy-policy", "/studio-hire", "/book",
] as const;

export function publicPage(pathname: string) {
  if (!publicPaths.some((path) => path === pathname)) return undefined;
  if (pathname === "/") return {
    title: "Vision Podcast Network | Australia's Premier Infrastructure Podcast",
    description: "Expert conversations across every discipline of the built environment — architecture, civils, legal, and beyond.",
  };
  if (pathname === "/privacy-policy") return {
    title: "Privacy Policy | Vision Podcast Network",
    description: "When you subscribe to the Vision Podcast Network newsletter, we collect your email address. This is the only personal information we collect through our subscription form.",
  };
  if (pathname === "/studio-hire") return {
    title: `Podcast Studio Hire Wollongong | ${studioBrand.name} – ${studioBrand.attribution}`,
    description: `Podcast studio hire in ${studioLocation}, serving the Illawarra. Explore two-person recording with a Sony ZV-E10 II camera. Available by appointment.`,
  };
  if (pathname === "/book") return {
    title: `Book a Podcast Room | ${studioBrand.name} – ${studioBrand.attribution}`,
    description: "Book your podcast recording studio in Bellambi, Wollongong. Choose a two-hour self-record, assisted or done-for-you session and view available dates.",
  };
  const division = divisions.find((item) => pathname === `/divisions/${item.slug}`);
  if (!division) return undefined;
  return { title: `${division.name} | Vision Podcast Network`, description: division.longDescription };
}

export const networkSchema = [
  { "@context": "https://schema.org", "@type": "WebSite", name: "Vision Podcast Network", url: SITE_URL },
  {
    "@context": "https://schema.org", "@type": "Organization", name: "Vision Podcast Network", url: SITE_URL,
    parentOrganization: { "@type": "Organization", url: "https://www.vigs.com.au" },
  },
];
export function pageSchema(pathname: string, name: string) {
  return {
    "@context": "https://schema.org", "@type": "WebPage", name, url: `${SITE_URL}${pathname}`,
    ...((pathname === "/book" || pathname === "/studio-hire") ? { about: { "@type": "Place", "@id": `${SITE_URL}/studio-hire#studio`, name: studioBrand.name, description: studioBrand.attribution, address: { "@type": "PostalAddress", ...studioDetails.address } } } : {}),
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${pathname}` },
    ] },
  };
}
