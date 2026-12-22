import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/company", "/privacy", "/terms", "/refunds", "/guides/make-an-educational-short"].map((path) => ({
    url: "https://www.vidlash.si" + path,
  }));
}
