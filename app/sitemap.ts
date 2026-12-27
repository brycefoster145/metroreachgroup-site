import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/blog/` },
    ...guides.map((guide) => ({
      url: `${site.url}/blog/${guide.slug}/`,
    })),
  ];
}
