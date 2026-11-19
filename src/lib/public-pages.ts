import { divisions } from "@/data/divisions";
import { studioDetails, studioLocation, studioHours } from "@/lib/studio-details";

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
    title: "Podcast Studio Hire Wollongong | Wollongong Podcast Studio",
    description: `Podcast studio hire in ${studioLocation}. ${studioHours}. Contact us to enquire about a session; availability is confirmed individually.`,
  };
  if (pathname === "/book") return {
    title: "Book a Podcast Studio in Wollongong | Studio Hire",
    description: "Book a podcast recording studio in Bellambi, Wollongong. Explore self-record, assisted and done-for-you packages with flexible booking availability.",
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
    ...(pathname === "/book" ? { about: { "@type": "Place", name: "Wollongong Podcast Studio", address: { "@type": "PostalAddress", ...studioDetails.address } } } : {}),
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${pathname}` },
    ] },
  };
}
