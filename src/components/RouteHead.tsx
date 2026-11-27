import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { networkSchema, pageSchema, studioHomeSchema, publicPage, SITE_URL } from "@/lib/public-pages";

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
  return <Helmet>
    <title>{page.title}</title>
    <meta name="description" content={page.description} />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href={canonical} />
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={pathname === "/" || pathname === "/studio-hire" || pathname === "/book" ? "Wollongong Podcast Studio" : "Vision Podcast Network"} />
    {pathname === "/" && <meta property="og:image" content={`${SITE_URL}/network-share.jpg`} />}
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={page.title} />
    <meta name="twitter:description" content={page.description} />
    {pathname === "/" && <meta name="twitter:image" content={`${SITE_URL}/network-share.jpg`} />}
    <script type="application/ld+json">{JSON.stringify(networkSchema)}</script>
    {pathname === "/" && <script type="application/ld+json">{JSON.stringify(studioHomeSchema)}</script>}
    {(pathname === "/studio-hire" || pathname === "/book") && <script type="application/ld+json">{JSON.stringify(pageSchema(pathname, pathname === "/book" ? "Book the Studio" : "Studio Hire"))}</script>}
  </Helmet>;
}