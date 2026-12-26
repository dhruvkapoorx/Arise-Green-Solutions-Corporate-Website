import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/services/e-waste-collection",
    "/services/metal-recovery",
    "/services/electronics-refurbishment",
    "/process",
    "/industries",
    "/materials",
    "/sustainability",
    "/certifications",
    "/projects",
    "/partnerships",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${COMPANY.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/services" || route === "/contact" ? 0.9 : 0.7,
  }));
}
