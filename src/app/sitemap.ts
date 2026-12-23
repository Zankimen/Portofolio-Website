import type { MetadataRoute } from "next";
import { caseStudy } from "@/content/internal-audit-case-study";
import { siteUrl } from "@/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified },
    { url: siteUrl + caseStudy.path, lastModified },
  ];
}
