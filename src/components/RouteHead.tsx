import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { networkSchema, pageSchema, studioHomeSchema, publicPage, SITE_URL } from "@/lib/public-pages";
import { studioShareImage } from "@/lib/studio-details";
import { studioTour as heroStudio } from "@/lib/studio-details";

export default function RouteHead() {
  const { pathname } = useLocation();
  const page = publicPage(pathname);
  if (!page) {
    const internal = pathname === "/admin" || pathname === "/admin/login" || pathname === "/sop/episodes";
    return <Helmet>
      <title>{internal ? "Internal | Vision Podcast Network" : "Page not found | Vision Podcast Network"}</title>
      <meta name="robots" content={internal ? "noindex, nofollow" : "noindex"} />
    </Helmet>;
  }
  const canonical = `${SITE_URL}${pathname}`;
  const isStudio = pathname === "/" || pathname === "/studio-hire" || pathname === "/book";
  const shareUrl = `${SITE_URL}${studioShareImage.url}`;
  return <Helmet>
    <title>{page.title}</title>
    <meta name="description" content={page.description} />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href={canonical} />
    {pathname === "/" && <link rel="preload" as="image" href={heroStudio.poster} type="image/webp" fetchPriority="high" />}
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={pathname === "/" || pathname === "/studio-hire" || pathname === "/book" ? "Wollongong Podcast Studio" : "Vision Podcast Network"} />
    {isStudio && <meta property="og:image" content={shareUrl} />}
    {isStudio && <meta property="og:image:width" content={String(studioShareImage.width)} />}
    {isStudio && <meta property="og:image:height" content={String(studioShareImage.height)} />}
    {isStudio && <meta property="og:image:alt" content={studioShareImage.alt} />}
    <meta name="twitter:card" content={isStudio ? "summary_large_image" : "summary"} />
    <meta name="twitter:title" content={page.title} />
    <meta name="twitter:description" content={page.description} />
    {isStudio && <meta name="twitter:image" content={shareUrl} />}
    {isStudio && <meta name="twitter:image:alt" content={studioShareImage.alt} />}
    <script type="application/ld+json">{JSON.stringify(networkSchema)}</script>
    {pathname === "/" && <script type="application/ld+json">{JSON.stringify(studioHomeSchema)}</script>}
    {(pathname === "/studio-hire" || pathname === "/book") && <script type="application/ld+json">{JSON.stringify(pageSchema(pathname, pathname === "/book" ? "Book the Studio" : "Studio Hire"))}</script>}
  </Helmet>;
}