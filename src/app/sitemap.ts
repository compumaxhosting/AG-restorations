import type { MetadataRoute } from "next";

const baseUrl = "https://www.agrestorations.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/aboutus",
    "/services",
    "/roofing-services-linden-nj",
    "/siding-installation-linden-nj",
    "/gutter-installation-linden-nj",
    "/projects",
    "/blog",
    "/contact-us",
    "/book-appointment",
  ];

  const blogRoutes = [
    "/blog/best-gutter-installation-company-linden-nj",
    "/blog/best-roofing-contractor-linden-nj",
    "/blog/best-roofing-services-linden-nj",
    "/blog/best-siding-installation-linden-nj",
    "/blog/choose-roofing-contractor-union-county-nj",
    "/blog/durable-rain-gutter-systems-linden-nj-2026",
    "/blog/emergency-roof-leak-repair-nj-heavy-rain",
    "/blog/gutter-installation-linden-nj",
    "/blog/gutter-installation-union-county-guide",
    "/blog/how-to-find-reliable-roofing-contractor-linden-nj",
    "/blog/roofing-services-linden-nj-guide-2026",
    "/blog/top-signs-you-need-new-siding-in-linden-nj-homes",
    "/blog/urgent-roofing-contractor-linden-nj-emergency-roof-repair-guide",
    "/blog/vinyl-vs-fiber-cement-siding-linden-nj",
  ];

  return [...routes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/blog") ? 0.8 : 0.9,
  }));
}
