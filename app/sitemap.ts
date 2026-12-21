import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/company", "/privacy", "/terms", "/refunds"].map((path) => ({
    url: "https://www.vidlash.si" + path,
  }));
}
