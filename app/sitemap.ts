import type { MetadataRoute } from "next";

const siteUrl = "https://flyamor-travel-solutions.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/visa",
    "/destinations",
    "/holiday-packages",
    "/travel-hub",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions"
  ];

  return routes.map((route) => ({
    url: siteUrl + route,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/visa" || route === "/services" || route === "/destinations" ? 0.8 : 0.6
  }));
}
