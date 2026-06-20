import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://its.aldozeno.my.id", lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
  ]
}
