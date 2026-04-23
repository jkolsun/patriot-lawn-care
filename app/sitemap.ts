import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://patriotlawncarewi.com";
  const lastModified = new Date();

  const routes = [
    "",
    "/about",
    "/services",
    "/services/lawn-care",
    "/services/debris-removal",
    "/services/tree-trimming",
    "/services/seasonal-cleanups",
    "/services/snow-removal",
    "/services/general-yard-care",
    "/service-areas",
    "/contact",
    "/quote",
  ];

  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: r === "" ? 1.0 : r.startsWith("/services/") ? 0.9 : 0.7,
  }));
}
